import { describe, expect, it } from "vitest";

import type { StoredEnquiry } from "@/lib/enquiries/types";
import { parseServerEnv } from "@/lib/env";
import { redactPii } from "@/lib/logging";
import { formatEnquiryEmail, formatWhatsAppNotification } from "@/lib/notifications/format";

const enquiry: StoredEnquiry = {
  id: "enq_1",
  reference: "ESM-20260710-A1B2C3D4",
  fullName: "Alex Surveyor",
  company: "Example Shipping",
  email: "alex@example.com",
  phone: "+44 20 7123 4567",
  vesselOrImo: "IMO 9074729",
  portLocation: "Istanbul",
  surveyDate: "2026-08-20",
  surveyType: "Damage & Casualty Survey",
  projectDetails: "Visible damage to review.",
  message: "Please confirm availability.",
  sourcePath: "/contact",
  consentAccepted: true,
  consentAt: new Date("2026-07-10T12:00:00Z"),
  createdAt: new Date("2026-07-10T12:00:00Z"),
};

describe("notification formatting", () => {
  it("formats email subject, html, and plain-text notification content", () => {
    const env = parseServerEnv({
      NODE_ENV: "test",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
      BUSINESS_TIMEZONE: "Europe/Istanbul",
    });

    const email = formatEnquiryEmail(enquiry, env);

    expect(email.subject).toBe("New Marine Survey Enquiry — IMO 9074729 — 2026-08-20");
    expect(email.text).toContain("Reference: ESM-20260710-A1B2C3D4");
    expect(email.html).toContain("New marine survey enquiry");
  });

  it("formats concise WhatsApp notification content", () => {
    const message = formatWhatsAppNotification(enquiry);

    expect(message).toContain("New marine survey enquiry");
    expect(message).toContain("Reference: ESM-20260710-A1B2C3D4");
    expect(message).toContain("Phone: +44 20 7123 4567");
  });

  it("formats missing optional phone and location values safely", () => {
    const env = parseServerEnv({
      NODE_ENV: "test",
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
      BUSINESS_TIMEZONE: "Europe/Istanbul",
    });
    const optionalEnquiry = {
      ...enquiry,
      phone: null,
      portLocation: null,
    };

    const email = formatEnquiryEmail(optionalEnquiry, env);
    const whatsApp = formatWhatsAppNotification(optionalEnquiry);

    expect(email.text).toContain("Phone / WhatsApp: Not provided");
    expect(email.text).toContain("Port or location: Not provided");
    expect(whatsApp).not.toContain("Phone:");
    expect(whatsApp).not.toContain("Location:");
  });
});

describe("PII redaction", () => {
  it("redacts known PII fields and values", () => {
    expect(
      redactPii({
        event: "test",
        email: "alex@example.com",
        nested: "Call +44 20 7123 4567",
      }),
    ).toEqual({
      event: "test",
      email: "[REDACTED]",
      nested: "Call [REDACTED_PHONE]",
    });
  });
});

describe("environment parsing", () => {
  it("requires production database and email settings", () => {
    expect(() => parseServerEnv({ NODE_ENV: "production", NEXT_PUBLIC_SITE_URL: "https://example.com" })).toThrow();
  });

  it("requires WhatsApp settings only when enabled", () => {
    expect(() =>
      parseServerEnv({
        NODE_ENV: "test",
        NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
        WHATSAPP_ENABLED: "true",
      }),
    ).toThrow(/WHATSAPP/);
  });
});
