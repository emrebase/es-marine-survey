import { beforeEach, describe, expect, it, vi } from "vitest";

import type { EnquiryRepository, EnquiryCreateData, NotificationAttemptInput, StoredEnquiry } from "@/lib/enquiries/types";
import { handleEnquirySubmission } from "@/lib/enquiries/handler";
import { parseServerEnv, type ServerEnv } from "@/lib/env";
import type { NotificationResult } from "@/lib/notifications/types";
import type { NotificationProvider } from "@/lib/notifications/types";
import { resetRateLimitForTests } from "@/lib/rate-limit";

function futureDate() {
  const date = new Date();
  date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString().slice(0, 10);
}

const validPayload = {
  fullName: "Alex Surveyor",
  company: "Example Shipping",
  email: "alex@example.com",
  phone: "+44 20 7123 4567",
  vesselOrImo: "IMO 9074729",
  portLocation: "Istanbul",
  surveyDate: futureDate(),
  surveyType: "Damage & Casualty Survey",
  projectDetails: "Visible damage to review.",
  message: "Please confirm availability.",
  privacyConsent: "on",
  sourcePath: "/contact",
  website: "",
};

function env(overrides: Partial<NodeJS.ProcessEnv> = {}): ServerEnv {
  return parseServerEnv({
    NODE_ENV: "test",
    NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    RATE_LIMIT_WINDOW_SECONDS: "900",
    RATE_LIMIT_MAX_REQUESTS: "5",
    ...overrides,
  });
}

function storedFrom(data: EnquiryCreateData): StoredEnquiry {
  return {
    id: "enq_1",
    reference: data.reference,
    fullName: data.fullName,
    company: data.company,
    email: data.email,
    phone: data.phone ?? null,
    vesselOrImo: data.vesselOrImo,
    portLocation: data.portLocation ?? null,
    surveyDate: data.surveyDate,
    surveyType: data.surveyType,
    projectDetails: data.projectDetails,
    message: data.message,
    sourcePath: data.sourcePath,
    consentAccepted: true,
    consentAt: data.consentAt,
    createdAt: new Date("2026-07-10T12:00:00Z"),
  };
}

function setup(options: { dbFailure?: boolean; emailThrows?: boolean; whatsappFails?: boolean } = {}) {
  const attempts: NotificationAttemptInput[] = [];
  const create = vi.fn(async (data: EnquiryCreateData) => {
    if (options.dbFailure) {
      throw new Error("database offline");
    }

    return storedFrom(data);
  });

  const repository: EnquiryRepository = {
    create,
    recordNotificationAttempt: vi.fn(async (_id, attempt) => {
      attempts.push(attempt);
    }),
  };

  const emailProvider: NotificationProvider = {
    send: vi.fn(async () => {
      if (options.emailThrows) {
        throw new Error("smtp down");
      }

      return {
        channel: "EMAIL",
        provider: "SMTP",
        status: "SUCCESS",
        externalId: "email-1",
      } satisfies NotificationResult;
    }),
  };

  const whatsappProvider: NotificationProvider = {
    send: vi.fn(async () => {
      if (options.whatsappFails) {
        return {
          channel: "WHATSAPP",
          provider: "META_WHATSAPP_CLOUD",
          status: "FAILED",
          errorCode: "HTTP_400",
          errorMessage: "Template missing",
        } satisfies NotificationResult;
      }

      return {
        channel: "WHATSAPP",
        provider: "DISABLED",
        status: "SKIPPED",
        errorCode: "WHATSAPP_NOT_CONFIGURED",
      } satisfies NotificationResult;
    }),
  };

  return { repository, emailProvider, whatsappProvider, attempts, create };
}

async function submit(
  payload: Record<string, unknown>,
  setupResult = setup(),
  environment = env(),
) {
  return handleEnquirySubmission(
    payload,
    { ip: "127.0.0.1", userAgent: "vitest" },
    {
      env: environment,
      repository: setupResult.repository,
      emailProvider: setupResult.emailProvider,
      whatsappProvider: setupResult.whatsappProvider,
      verifyTurnstile: async () => true,
      generateReference: () => "ESM-20260710-A1B2C3D4",
      now: () => new Date("2026-07-10T12:00:00Z"),
    },
  );
}

beforeEach(() => {
  resetRateLimitForTests();
});

describe("enquiry handler", () => {
  it("persists a successful enquiry and records email and WhatsApp outcomes", async () => {
    const deps = setup();
    const result = await submit(validPayload, deps);

    expect(result.ok).toBe(true);
    expect(deps.create).toHaveBeenCalledOnce();
    expect(deps.attempts).toHaveLength(2);
    expect(deps.attempts.map((attempt) => attempt.channel)).toEqual(["EMAIL", "WHATSAPP"]);
  });

  it("persists a successful enquiry without optional phone and port/location", async () => {
    const deps = setup();
    const result = await submit({ ...validPayload, phone: "", portLocation: "" }, deps);

    expect(result.ok).toBe(true);
    expect(deps.create).toHaveBeenCalledWith(
      expect.objectContaining({
        phone: undefined,
        portLocation: undefined,
      }),
    );
  });

  it("rejects invalid payloads before persistence", async () => {
    const deps = setup();
    const result = await submit({ ...validPayload, email: "bad" }, deps);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(422);
    expect(deps.create).not.toHaveBeenCalled();
  });

  it("discards honeypot submissions without persistence", async () => {
    const deps = setup();
    const result = await submit({ ...validPayload, website: "https://spam.example" }, deps);

    expect(result.ok).toBe(true);
    expect(result.status).toBe(202);
    expect(deps.create).not.toHaveBeenCalled();
  });

  it("rate limits repeated attempts by IP", async () => {
    const deps = setup();
    const limitedEnv = env({ RATE_LIMIT_MAX_REQUESTS: "1" });

    await submit({ ...validPayload, email: "one@example.com" }, deps, limitedEnv);
    const result = await submit({ ...validPayload, email: "two@example.com" }, deps, limitedEnv);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(429);
  });

  it("returns a safe error when persistence fails", async () => {
    const deps = setup({ dbFailure: true });
    const result = await submit(validPayload, deps);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(500);
  });

  it("keeps a saved enquiry when email notification fails", async () => {
    const deps = setup({ emailThrows: true });
    const result = await submit(validPayload, deps);

    expect(result.ok).toBe(true);
    expect(deps.create).toHaveBeenCalledOnce();
    expect(deps.attempts[0]).toMatchObject({ channel: "EMAIL", status: "FAILED" });
  });

  it("keeps a saved enquiry when WhatsApp notification fails after persistence", async () => {
    const deps = setup({ whatsappFails: true });
    const result = await submit(validPayload, deps);

    expect(result.ok).toBe(true);
    expect(deps.create).toHaveBeenCalledOnce();
    expect(deps.attempts[1]).toMatchObject({ channel: "WHATSAPP", status: "FAILED" });
  });

  it("blocks duplicate rapid submissions after the first saved enquiry", async () => {
    const deps = setup();

    await submit(validPayload, deps);
    const result = await submit(validPayload, deps);

    expect(result.ok).toBe(false);
    expect(result.status).toBe(409);
    expect(deps.create).toHaveBeenCalledOnce();
  });
});
