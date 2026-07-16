import type { PrismaClient } from "@/generated/prisma/client";

import type {
  EnquiryCreateData,
  EnquiryRepository,
  NotificationAttemptInput,
  StoredEnquiry,
} from "@/lib/enquiries/types";

function toDateOnly(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

function mapStoredEnquiry(enquiry: {
  id: string;
  reference: string;
  fullName: string;
  company: string | null;
  email: string;
  phone: string | null;
  vesselOrImo: string;
  portLocation: string | null;
  surveyDate: Date;
  surveyType: string;
  projectDetails: string | null;
  message: string | null;
  sourcePath: string;
  consentAccepted: boolean;
  consentAt: Date;
  createdAt: Date;
}): StoredEnquiry {
  return {
    ...enquiry,
    surveyDate: enquiry.surveyDate.toISOString().slice(0, 10),
  };
}

export function createPrismaEnquiryRepository(client: PrismaClient): EnquiryRepository {
  return {
    async create(data: EnquiryCreateData) {
      const enquiry = await client.enquiry.create({
        data: {
          reference: data.reference,
          fullName: data.fullName,
          company: data.company ?? null,
          email: data.email,
          phone: data.phone ?? null,
          vesselOrImo: data.vesselOrImo,
          portLocation: data.portLocation ?? null,
          surveyDate: toDateOnly(data.surveyDate),
          surveyType: data.surveyType,
          projectDetails: data.projectDetails ?? null,
          message: data.message ?? null,
          sourcePath: data.sourcePath ?? "/",
          consentAccepted: data.consentAccepted,
          consentAt: data.consentAt,
        },
      });

      return mapStoredEnquiry(enquiry);
    },

    async recordNotificationAttempt(enquiryId: string, attempt: NotificationAttemptInput) {
      await client.notificationAttempt.create({
        data: {
          enquiryId,
          channel: attempt.channel,
          provider: attempt.provider,
          status: attempt.status,
          externalId: attempt.externalId,
          errorCode: attempt.errorCode,
          errorMessage: attempt.errorMessage,
          attemptedAt: attempt.attemptedAt,
        },
      });
    },
  };
}
