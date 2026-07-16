import { createHash } from "node:crypto";

import type {
  EnquiryRepository,
  NotificationAttemptInput,
  StoredEnquiry,
} from "@/lib/enquiries/types";
import { generateEnquiryReference } from "@/lib/enquiries/reference";
import type { ServerEnv } from "@/lib/env";
import { logError, logWarning } from "@/lib/logging";
import type { NotificationProvider, NotificationResult } from "@/lib/notifications/types";
import {
  consumeRateLimit,
  hasRecentDuplicateSubmission,
  rememberDuplicateSubmission,
} from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/security";
import { parseEnquirySubmission, type FieldErrors } from "@/lib/validation/enquiry";

export type SubmissionContext = {
  ip: string;
  userAgent?: string;
};

export type EnquirySubmissionResult =
  | {
      ok: true;
      status: 201 | 202;
      reference?: string;
      redirectTo?: string;
      spam?: boolean;
      notifications?: NotificationAttemptInput[];
    }
  | {
      ok: false;
      status: 400 | 403 | 409 | 413 | 422 | 429 | 500;
      message: string;
      fieldErrors?: FieldErrors;
      retryAfter?: number;
    };

export type EnquiryHandlerDeps = {
  env: ServerEnv;
  repository: EnquiryRepository;
  emailProvider: NotificationProvider;
  whatsappProvider: NotificationProvider;
  verifyTurnstile?: typeof verifyTurnstileToken;
  generateReference?: typeof generateEnquiryReference;
  now?: () => Date;
  maxBodyBytes?: number;
};

function duplicateKey(ip: string, values: { email: string; vesselOrImo: string; surveyDate: string }) {
  return createHash("sha256")
    .update([ip, values.email.toLowerCase(), values.vesselOrImo.toLowerCase(), values.surveyDate].join("|"))
    .digest("hex");
}

function toAttempt(result: NotificationResult, attemptedAt: Date): NotificationAttemptInput {
  return {
    channel: result.channel,
    provider: result.provider,
    status: result.status,
    externalId: result.externalId,
    errorCode: result.errorCode,
    errorMessage: result.errorMessage?.slice(0, 500),
    attemptedAt,
  };
}

async function notifyAndRecord(
  enquiry: StoredEnquiry,
  provider: NotificationProvider,
  repository: EnquiryRepository,
  now: () => Date,
): Promise<NotificationAttemptInput> {
  const attemptedAt = now();

  try {
    const result = await provider.send(enquiry);
    const attempt = toAttempt(result, attemptedAt);
    await repository.recordNotificationAttempt(enquiry.id, attempt);
    return attempt;
  } catch (error) {
    const attempt: NotificationAttemptInput = {
      channel: "EMAIL",
      provider: "SMTP",
      status: "FAILED",
      errorCode: "NOTIFICATION_ERROR",
      errorMessage: error instanceof Error ? error.message.slice(0, 500) : "Notification failed.",
      attemptedAt,
    };

    await repository.recordNotificationAttempt(enquiry.id, attempt);
    return attempt;
  }
}

export async function handleEnquirySubmission(
  rawInput: Record<string, unknown>,
  context: SubmissionContext,
  deps: EnquiryHandlerDeps,
): Promise<EnquirySubmissionResult> {
  const env = deps.env;
  const now = deps.now ?? (() => new Date());
  const generateReference = deps.generateReference ?? generateEnquiryReference;
  const verifyTurnstile = deps.verifyTurnstile ?? verifyTurnstileToken;

  const rateLimit = consumeRateLimit(`enquiry:${context.ip}`, {
    windowSeconds: env.RATE_LIMIT_WINDOW_SECONDS,
    maxRequests: env.RATE_LIMIT_MAX_REQUESTS,
  });

  if (!rateLimit.allowed) {
    return {
      ok: false,
      status: 429,
      message: "Too many enquiry attempts. Please wait before trying again.",
      retryAfter: rateLimit.retryAfter,
    };
  }

  const parsed = parseEnquirySubmission(rawInput);

  if (!parsed.success) {
    return {
      ok: false,
      status: 422,
      message: "Please review the highlighted fields.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  if (parsed.data.website) {
    logWarning("honeypot_submission_discarded", { ip: context.ip, userAgent: context.userAgent });
    return {
      ok: true,
      status: 202,
      spam: true,
      redirectTo: "/thank-you",
    };
  }

  const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, context.ip, env);
  if (!turnstileOk) {
    return {
      ok: false,
      status: 403,
      message: "The anti-spam check could not be verified. Please try again.",
      fieldErrors: {
        turnstileToken: ["Complete the anti-spam check."],
      },
    };
  }

  const key = duplicateKey(context.ip, parsed.data);
  if (hasRecentDuplicateSubmission(key, { windowSeconds: 180 })) {
    return {
      ok: false,
      status: 409,
      message: "This enquiry was already submitted recently. Please wait before sending it again.",
    };
  }

  const reference = generateReference(now());
  const consentAt = now();

  let enquiry: StoredEnquiry;
  try {
    enquiry = await deps.repository.create({
      reference,
      fullName: parsed.data.fullName,
      company: parsed.data.company,
      email: parsed.data.email,
      phone: parsed.data.phone,
      vesselOrImo: parsed.data.vesselOrImo,
      portLocation: parsed.data.portLocation,
      surveyDate: parsed.data.surveyDate,
      surveyType: parsed.data.surveyType,
      projectDetails: parsed.data.projectDetails,
      message: parsed.data.message,
      sourcePath: parsed.data.sourcePath ?? "/",
      consentAccepted: true,
      consentAt,
    });
  } catch (error) {
    logError("enquiry_database_failure", {
      error: error instanceof Error ? error.message : "Unknown database error",
    });

    return {
      ok: false,
      status: 500,
      message: "We could not save the enquiry right now. Please try again shortly.",
    };
  }

  const notifications: NotificationAttemptInput[] = [];
  rememberDuplicateSubmission(key);

  const emailAttempt = await notifyAndRecord(enquiry, deps.emailProvider, deps.repository, now);
  notifications.push(emailAttempt);

  const whatsappAttemptedAt = now();
  try {
    const whatsappResult = await deps.whatsappProvider.send(enquiry);
    const whatsappAttempt = toAttempt(whatsappResult, whatsappAttemptedAt);
    await deps.repository.recordNotificationAttempt(enquiry.id, whatsappAttempt);
    notifications.push(whatsappAttempt);
  } catch (error) {
    const whatsappAttempt: NotificationAttemptInput = {
      channel: "WHATSAPP",
      provider: "META_WHATSAPP_CLOUD",
      status: "FAILED",
      errorCode: "WHATSAPP_NOTIFICATION_ERROR",
      errorMessage: error instanceof Error ? error.message.slice(0, 500) : "WhatsApp notification failed.",
      attemptedAt: whatsappAttemptedAt,
    };
    await deps.repository.recordNotificationAttempt(enquiry.id, whatsappAttempt);
    notifications.push(whatsappAttempt);
  }

  if (emailAttempt.status === "FAILED") {
    logError("email_notification_failed_after_persistence", { reference: enquiry.reference });
  }

  return {
    ok: true,
    status: 201,
    reference: enquiry.reference,
    redirectTo: `/thank-you?reference=${encodeURIComponent(enquiry.reference)}`,
    notifications,
  };
}
