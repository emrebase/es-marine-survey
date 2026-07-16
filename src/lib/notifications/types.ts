import type { StoredEnquiry } from "@/lib/enquiries/types";

export type NotificationResult = {
  channel: "EMAIL" | "WHATSAPP";
  provider: "SMTP" | "META_WHATSAPP_CLOUD" | "DISABLED";
  status: "SUCCESS" | "FAILED" | "SKIPPED";
  externalId?: string;
  errorCode?: string;
  errorMessage?: string;
};

export type NotificationProvider = {
  send(enquiry: StoredEnquiry): Promise<NotificationResult>;
};
