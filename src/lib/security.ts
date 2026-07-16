import type { NextRequest } from "next/server";

import type { ServerEnv } from "@/lib/env";

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

export function isAllowedPostOrigin(request: NextRequest, env: ServerEnv): boolean {
  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  const expected = new URL(env.NEXT_PUBLIC_SITE_URL).origin;
  const host = request.headers.get("host");
  const requestOrigin = host ? `${request.nextUrl.protocol}//${host}` : expected;

  return origin === expected || origin === requestOrigin;
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
  env: ServerEnv,
): Promise<boolean> {
  if (!env.TURNSTILE_ENABLED) {
    return true;
  }

  if (!token || !env.TURNSTILE_SECRET_KEY) {
    return false;
  }

  const body = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
    remoteip: remoteIp,
  });

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });

  if (!response.ok) {
    return false;
  }

  const payload = (await response.json()) as { success?: boolean };
  return payload.success === true;
}
