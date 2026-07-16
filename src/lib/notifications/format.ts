import type { StoredEnquiry } from "@/lib/enquiries/types";
import type { ServerEnv } from "@/lib/env";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(date);
}

export function formatEnquiryEmail(enquiry: StoredEnquiry, env: ServerEnv) {
  const subject = ["New Marine Survey Enquiry", enquiry.vesselOrImo, enquiry.surveyDate].join(" \u2014 ");
  const submittedUtc = enquiry.createdAt.toISOString();
  const submittedBusinessTime = formatDateTime(enquiry.createdAt, env.BUSINESS_TIMEZONE);
  const consentUtc = enquiry.consentAt.toISOString();

  const rows: Array<[string, string]> = [
    ["Reference", enquiry.reference],
    ["Submitted UTC", submittedUtc],
    [`Submitted ${env.BUSINESS_TIMEZONE}`, submittedBusinessTime],
    ["Full name", enquiry.fullName],
    ["Company", enquiry.company ?? "Not provided"],
    ["Email", enquiry.email],
    ["Phone / WhatsApp", enquiry.phone ?? "Not provided"],
    ["Vessel or IMO", enquiry.vesselOrImo],
    ["Port or location", enquiry.portLocation ?? "Not provided"],
    ["Requested date", enquiry.surveyDate],
    ["Survey type", enquiry.surveyType],
    ["Project details", enquiry.projectDetails ?? "Not provided"],
    ["Message", enquiry.message ?? "Not provided"],
    ["Source page", enquiry.sourcePath],
    ["Privacy consent UTC", consentUtc],
  ];

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px;border-bottom:1px solid #D9E0E7;color:#0B1F33;">${escapeHtml(
          label,
        )}</th><td style="padding:8px;border-bottom:1px solid #D9E0E7;color:#344054;">${escapeHtml(
          value,
        ).replace(/\n/g, "<br />")}</td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <body style="font-family:Arial,sans-serif;line-height:1.5;color:#0B1F33;">
    <h1 style="font-size:20px;margin:0 0 16px;">New marine survey enquiry</h1>
    <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:760px;">
      ${htmlRows}
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

export function formatWhatsAppNotification(enquiry: StoredEnquiry): string {
  const lines = [
    "New marine survey enquiry",
    `Reference: ${enquiry.reference}`,
    `Vessel / IMO: ${enquiry.vesselOrImo}`,
    `Survey type: ${enquiry.surveyType}`,
    `Date: ${enquiry.surveyDate}`,
    `Contact: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
  ];

  if (enquiry.portLocation) {
    lines.splice(5, 0, `Location: ${enquiry.portLocation}`);
  }

  if (enquiry.phone) {
    lines.splice(lines.length - 1, 0, `Phone: ${enquiry.phone}`);
  }

  return lines.join("\n");
}
