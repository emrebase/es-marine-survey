import type { EnquirySubmission } from "@/lib/validation/enquiry";

export type StoredEnquiry = {
  id: string;
  reference: string;
  fullName: string;
  company?: string | null;
  email: string;
  phone?: string | null;
  vesselOrImo: string;
  portLocation?: string | null;
  surveyDate: string;
  surveyType: string;
  projectDetails?: string | null;
  message?: string | null;
  sourcePath: string;
  consentAccepted: boolean;
  consentAt: Date;
  createdAt: Date;
};

export type EnquiryCreateData = Omit<
  EnquirySubmission,
  "website" | "turnstileToken" | "normalizedPhone" | "privacyConsent"
> & {
  reference: string;
  consentAccepted: true;
  consentAt: Date;
};

export type NotificationAttemptInput = {
  channel: "EMAIL" | "WHATSAPP";
  provider: "SMTP" | "META_WHATSAPP_CLOUD" | "DISABLED";
  status: "SUCCESS" | "FAILED" | "SKIPPED";
  externalId?: string;
  errorCode?: string;
  errorMessage?: string;
  attemptedAt: Date;
};

export type EnquiryRepository = {
  create(data: EnquiryCreateData): Promise<StoredEnquiry>;
  recordNotificationAttempt(enquiryId: string, attempt: NotificationAttemptInput): Promise<void>;
};
