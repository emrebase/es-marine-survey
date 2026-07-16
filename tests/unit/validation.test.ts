import { describe, expect, it } from "vitest";

import { generateEnquiryReference } from "@/lib/enquiries/reference";
import { isReasonableSurveyDate, isRealIsoDate } from "@/lib/validation/date";
import { extractImoCandidate, isValidImoNumber } from "@/lib/validation/imo";
import { normalizePhoneInput } from "@/lib/validation/phone";
import { parseEnquirySubmission } from "@/lib/validation/enquiry";

function futureDate() {
  const date = new Date();
  date.setUTCMonth(date.getUTCMonth() + 1);
  return date.toISOString().slice(0, 10);
}

const validPayload = {
  fullName: "  Alex Surveyor  ",
  company: "",
  email: "alex@example.com",
  phone: "+44 20 7123 4567",
  vesselOrImo: "IMO 9074729",
  portLocation: "Istanbul",
  surveyDate: futureDate(),
  surveyType: "Damage & Casualty Survey",
  projectDetails: "Visible damage to review.",
  message: "",
  privacyConsent: "on",
  sourcePath: "/contact",
  website: "",
};

describe("IMO validation", () => {
  it("extracts and validates conventional IMO numbers", () => {
    expect(extractImoCandidate("IMO 9074729")).toBe("9074729");
    expect(isValidImoNumber("9074729")).toBe(true);
    expect(isValidImoNumber("9074728")).toBe(false);
  });
});

describe("date validation", () => {
  it("rejects impossible and unreasonable ISO dates", () => {
    expect(isRealIsoDate("2026-02-29")).toBe(false);
    expect(isRealIsoDate("2028-02-29")).toBe(true);
    expect(isReasonableSurveyDate("1999-01-01")).toBe(false);
  });
});

describe("enquiry schema", () => {
  it("trims and validates a complete enquiry", () => {
    const parsed = parseEnquirySubmission(validPayload);

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("Alex Surveyor");
      expect(parsed.data.company).toBeUndefined();
      expect(parsed.data.normalizedPhone).toBe("+442071234567");
    }
  });

  it("accepts an enquiry without optional phone and port/location", () => {
    const parsed = parseEnquirySubmission({
      ...validPayload,
      phone: "",
      portLocation: "",
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.phone).toBeUndefined();
      expect(parsed.data.portLocation).toBeUndefined();
      expect(parsed.data.normalizedPhone).toBeUndefined();
    }
  });

  it("rejects a malformed supplied phone and overly long supplied location", () => {
    const parsed = parseEnquirySubmission({
      ...validPayload,
      phone: "abc",
      portLocation: "x".repeat(161),
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.fieldErrors.phone?.[0]).toContain("valid phone");
      expect(parsed.fieldErrors.portLocation?.[0]).toContain("160 characters or fewer");
    }
  });

  it("returns field-specific errors for invalid data", () => {
    const parsed = parseEnquirySubmission({
      ...validPayload,
      email: "",
      vesselOrImo: "",
      surveyDate: "",
      privacyConsent: false,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.fieldErrors.email?.[0]).toContain("required");
      expect(parsed.fieldErrors.vesselOrImo?.[0]).toContain("required");
      expect(parsed.fieldErrors.surveyDate?.[0]).toContain("required");
      expect(parsed.fieldErrors.privacyConsent?.[0]).toContain("required");
    }
  });

  it("returns field-specific errors for invalid formats", () => {
    const parsed = parseEnquirySubmission({
      ...validPayload,
      email: "not-an-email",
      vesselOrImo: "IMO 9074728",
      privacyConsent: false,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.fieldErrors.email?.[0]).toContain("valid email");
      expect(parsed.fieldErrors.vesselOrImo?.[0]).toContain("valid check digit");
      expect(parsed.fieldErrors.privacyConsent?.[0]).toContain("required");
    }
  });
});

describe("phone normalization", () => {
  it("normalizes phone input without changing the original form value", () => {
    expect(normalizePhoneInput("+90 (555) 123-4567")).toBe("+905551234567");
  });
});

describe("reference generation", () => {
  it("creates a readable date-based enquiry reference", () => {
    expect(generateEnquiryReference(new Date("2026-07-10T12:00:00Z"), Buffer.from("a1b2c3d4", "hex"))).toBe(
      "ESM-20260710-A1B2C3D4",
    );
  });
});
