import { randomBytes } from "node:crypto";

export function generateEnquiryReference(now = new Date(), entropy = randomBytes(4)): string {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  const suffix = Buffer.from(entropy).toString("hex").slice(0, 8).toUpperCase();

  return `ESM-${year}${month}${day}-${suffix}`;
}
