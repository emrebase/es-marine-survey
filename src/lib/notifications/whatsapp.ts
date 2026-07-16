import type { StoredEnquiry } from "@/lib/enquiries/types";
import type { ServerEnv } from "@/lib/env";
import { logWarning } from "@/lib/logging";
import { formatWhatsAppNotification } from "@/lib/notifications/format";
import type { NotificationProvider, NotificationResult } from "@/lib/notifications/types";

function isWhatsAppConfigured(env: ServerEnv): boolean {
  return Boolean(
    env.WHATSAPP_ENABLED &&
      env.WHATSAPP_GRAPH_API_VERSION &&
      env.WHATSAPP_ACCESS_TOKEN &&
      env.WHATSAPP_PHONE_NUMBER_ID &&
      env.WHATSAPP_NOTIFICATION_TO &&
      env.WHATSAPP_TEMPLATE_NAME,
  );
}

export function createWhatsAppNotificationProvider(env: ServerEnv): NotificationProvider {
  return {
    async send(enquiry: StoredEnquiry): Promise<NotificationResult> {
      if (!isWhatsAppConfigured(env)) {
        if (env.WHATSAPP_ENABLED) {
          logWarning("whatsapp_notification_disabled_missing_config", {
            reference: enquiry.reference,
          });
        }

        return {
          channel: "WHATSAPP",
          provider: "DISABLED",
          status: "SKIPPED",
          errorCode: "WHATSAPP_NOT_CONFIGURED",
          errorMessage: "Meta WhatsApp Cloud API settings are not configured.",
        };
      }

      const message = formatWhatsAppNotification(enquiry);
      const response = await fetch(
        `https://graph.facebook.com/${env.WHATSAPP_GRAPH_API_VERSION}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: env.WHATSAPP_NOTIFICATION_TO,
            type: "template",
            template: {
              name: env.WHATSAPP_TEMPLATE_NAME,
              language: {
                code: env.WHATSAPP_TEMPLATE_LANGUAGE,
              },
              components: [
                {
                  type: "body",
                  parameters: [
                    {
                      type: "text",
                      text: message,
                    },
                  ],
                },
              ],
            },
          }),
        },
      );

      const payload = (await response.json().catch(() => ({}))) as {
        messages?: Array<{ id?: string }>;
        error?: { code?: string | number; message?: string };
      };

      if (!response.ok) {
        return {
          channel: "WHATSAPP",
          provider: "META_WHATSAPP_CLOUD",
          status: "FAILED",
          errorCode: payload.error?.code ? String(payload.error.code) : `HTTP_${response.status}`,
          errorMessage: payload.error?.message ?? "WhatsApp notification request failed.",
        };
      }

      return {
        channel: "WHATSAPP",
        provider: "META_WHATSAPP_CLOUD",
        status: "SUCCESS",
        externalId: payload.messages?.[0]?.id,
      };
    },
  };
}
