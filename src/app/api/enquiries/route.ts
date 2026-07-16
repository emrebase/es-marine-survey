import { NextResponse, type NextRequest } from "next/server";

import { createPrismaEnquiryRepository } from "@/lib/enquiries/prisma-repository";
import { handleEnquirySubmission } from "@/lib/enquiries/handler";
import { getPrismaClient } from "@/lib/db";
import { getServerEnv } from "@/lib/env";
import { logError } from "@/lib/logging";
import { createEmailNotificationProvider } from "@/lib/notifications/email";
import { createWhatsAppNotificationProvider } from "@/lib/notifications/whatsapp";
import { getClientIp, isAllowedPostOrigin } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxBodyBytes = 20_000;

function wantsJson(request: NextRequest): boolean {
  const accept = request.headers.get("accept") ?? "";
  const contentType = request.headers.get("content-type") ?? "";
  return accept.includes("application/json") || contentType.includes("application/json");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function readRequestBody(request: NextRequest): Promise<Record<string, unknown> | null> {
  const contentType = request.headers.get("content-type") ?? "";
  const text = await request.text();

  if (new TextEncoder().encode(text).byteLength > maxBodyBytes) {
    return null;
  }

  if (contentType.includes("application/json")) {
    const parsed = JSON.parse(text) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  }

  const params = new URLSearchParams(text);
  const entries = Object.fromEntries(params.entries());
  if (!entries.turnstileToken && entries["cf-turnstile-response"]) {
    entries.turnstileToken = entries["cf-turnstile-response"];
  }

  return entries;
}

function htmlError(message: string, fieldErrors?: Record<string, string[]>, status = 422) {
  const items = fieldErrors
    ? Object.entries(fieldErrors)
        .flatMap(([field, errors]) =>
          errors.map(
            (error) => `<li><strong>${escapeHtml(field)}</strong>: ${escapeHtml(error)}</li>`,
          ),
        )
        .join("")
    : "";
  const safeMessage = escapeHtml(message);

  return new NextResponse(
    `<!doctype html><html lang="en"><head><title>Enquiry error</title></head><body><main><h1>Enquiry could not be sent</h1><p>${safeMessage}</p><ul>${items}</ul><p><a href="/contact">Return to the enquiry form</a></p></main></body></html>`,
    {
      status,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    },
  );
}

export async function POST(request: NextRequest) {
  const env = getServerEnv();
  const json = wantsJson(request);

  if (!isAllowedPostOrigin(request, env)) {
    const body = { ok: false, message: "This enquiry could not be accepted." };
    return json ? NextResponse.json(body, { status: 403 }) : htmlError(body.message, undefined, 403);
  }

  let rawInput: Record<string, unknown> | null;
  try {
    rawInput = await readRequestBody(request);
  } catch {
    const body = { ok: false, message: "The enquiry payload could not be read." };
    return json ? NextResponse.json(body, { status: 400 }) : htmlError(body.message, undefined, 400);
  }

  if (!rawInput) {
    const body = { ok: false, message: "The enquiry payload is too large." };
    return json ? NextResponse.json(body, { status: 413 }) : htmlError(body.message, undefined, 413);
  }

  let repository;
  try {
    repository = createPrismaEnquiryRepository(getPrismaClient());
  } catch (error) {
    logError("prisma_client_initialization_failed", {
      error: error instanceof Error ? error.message : "Unknown Prisma initialization error",
    });

    const body = { ok: false, message: "We could not save the enquiry right now. Please try again shortly." };
    return json ? NextResponse.json(body, { status: 500 }) : htmlError(body.message, undefined, 500);
  }

  const result = await handleEnquirySubmission(
    rawInput,
    {
      ip: getClientIp(request),
      userAgent: request.headers.get("user-agent") ?? undefined,
    },
    {
      env,
      repository,
      emailProvider: createEmailNotificationProvider(env),
      whatsappProvider: createWhatsAppNotificationProvider(env),
    },
  );

  if (result.ok) {
    if (json) {
      return NextResponse.json(
        {
          ok: true,
          reference: result.reference,
          redirectTo: result.redirectTo,
        },
        { status: result.status },
      );
    }

    return NextResponse.redirect(new URL(result.redirectTo ?? "/thank-you", request.url), 303);
  }

  if (json) {
    return NextResponse.json(
      {
        ok: false,
        message: result.message,
        fieldErrors: result.fieldErrors,
      },
      {
        status: result.status,
        headers: result.retryAfter ? { "Retry-After": String(result.retryAfter) } : undefined,
      },
    );
  }

  return htmlError(result.message, result.fieldErrors, result.status);
}
