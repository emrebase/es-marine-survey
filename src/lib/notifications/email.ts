import nodemailer from "nodemailer";

import type { StoredEnquiry } from "@/lib/enquiries/types";
import type { ServerEnv } from "@/lib/env";
import { logWarning } from "@/lib/logging";
import { formatEnquiryEmail } from "@/lib/notifications/format";
import type { NotificationProvider, NotificationResult } from "@/lib/notifications/types";

function isEmailConfigured(env: ServerEnv): boolean {
  return Boolean(
    env.SMTP_HOST &&
      env.SMTP_USER &&
      env.SMTP_PASSWORD &&
      env.SMTP_FROM_EMAIL &&
      env.ENQUIRY_NOTIFICATION_EMAIL,
  );
}

export function createEmailNotificationProvider(env: ServerEnv): NotificationProvider {
  return {
    async send(enquiry: StoredEnquiry): Promise<NotificationResult> {
      if (!isEmailConfigured(env)) {
        logWarning("email_notification_skipped_missing_config", {
          reference: enquiry.reference,
          production: env.NODE_ENV === "production",
        });

        return {
          channel: "EMAIL",
          provider: "DISABLED",
          status: "SKIPPED",
          errorCode: "EMAIL_NOT_CONFIGURED",
          errorMessage: "SMTP notification settings are not configured.",
        };
      }

      const transporter = nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: {
          user: env.SMTP_USER,
          pass: env.SMTP_PASSWORD,
        },
      });

      const email = formatEnquiryEmail(enquiry, env);
      const info = await transporter.sendMail({
        from: {
          name: env.SMTP_FROM_NAME,
          address: env.SMTP_FROM_EMAIL!,
        },
        to: env.ENQUIRY_NOTIFICATION_EMAIL,
        replyTo: enquiry.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      });

      return {
        channel: "EMAIL",
        provider: "SMTP",
        status: "SUCCESS",
        externalId: info.messageId,
      };
    },
  };
}
