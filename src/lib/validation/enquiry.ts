import { z } from "zod";

import { siteConfig } from "@/config/site";
import { isReasonableSurveyDate } from "@/lib/validation/date";
import { extractImoCandidate, isValidImoNumber } from "@/lib/validation/imo";
import { isPlausiblePhone, normalizePhoneInput } from "@/lib/validation/phone";

const maxPayloadText = 5_000;

const trimmedString = (label: string, maxLength: number) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z
      .string({ error: `${label} is required.` })
      .min(1, `${label} is required.`)
      .max(maxLength, `${label} must be ${maxLength} characters or fewer.`),
  );

const optionalTrimmedString = (label: string, maxLength: number) =>
  z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z
      .string()
      .max(maxLength, `${label} must be ${maxLength} characters or fewer.`)
      .optional()
      .transform((value) => (value && value.length > 0 ? value : undefined)),
  );

const consentSchema = z.preprocess((value) => {
  if (value === "on" || value === "true" || value === true) {
    return true;
  }

  return false;
}, z.literal(true, { error: "Privacy consent is required." }));

export const enquirySubmissionSchema = z
  .object({
    fullName: trimmedString("Full name", 160),
    company: optionalTrimmedString("Company", 160),
    email: trimmedString("Email", 320).pipe(z.email("Enter a valid email address.")),
    phone: optionalTrimmedString("Phone / WhatsApp", 80).refine(
      (value) => !value || isPlausiblePhone(value),
      {
        message: "Enter a valid phone or WhatsApp number with country or area code.",
      },
    ),
    vesselOrImo: trimmedString("Vessel name or IMO number", 160).refine(
      (value) => {
        const candidate = extractImoCandidate(value);
        return !candidate || isValidImoNumber(candidate);
      },
      {
        message: "If entering an IMO number, provide seven digits with a valid check digit.",
      },
    ),
    portLocation: optionalTrimmedString("Port or location", 160),
    surveyDate: trimmedString("Preferred date of survey", 20).refine(isReasonableSurveyDate, {
      message: "Enter a real survey date in YYYY-MM-DD format.",
    }),
    surveyType: z.enum(siteConfig.surveyTypes, {
      error: "Select the type of survey.",
    }),
    projectDetails: optionalTrimmedString("Vessel / project details", maxPayloadText),
    message: optionalTrimmedString("Additional message", maxPayloadText),
    privacyConsent: consentSchema,
    sourcePath: optionalTrimmedString("Source page", 200).default("/"),
    website: optionalTrimmedString("Website", 200),
    turnstileToken: optionalTrimmedString("Turnstile token", 2_000),
  })
  .transform((value) => ({
    ...value,
    normalizedPhone: value.phone ? normalizePhoneInput(value.phone) : undefined,
  }));

export type EnquirySubmission = z.infer<typeof enquirySubmissionSchema>;

export type FieldErrors = Record<string, string[]>;

export function parseEnquirySubmission(input: Record<string, unknown>) {
  const result = enquirySubmissionSchema.safeParse(input);

  if (result.success) {
    return { success: true as const, data: result.data };
  }

  return {
    success: false as const,
    fieldErrors: result.error.flatten().fieldErrors as FieldErrors,
  };
}
