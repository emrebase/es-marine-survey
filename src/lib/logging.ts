const piiKeys = new Set([
  "email",
  "phone",
  "fullName",
  "name",
  "vesselOrImo",
  "message",
  "projectDetails",
]);

export function redactPii<T>(value: T): T {
  if (typeof value === "string") {
    return value
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]")
      .replace(/(\+?\d[\d\s().-]{6,}\d)/g, "[REDACTED_PHONE]") as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactPii(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [
        key,
        piiKeys.has(key) ? "[REDACTED]" : redactPii(nested),
      ]),
    ) as T;
  }

  return value;
}

export function logInfo(event: string, details: Record<string, unknown> = {}) {
  console.info(JSON.stringify({ level: "info", event, ...redactPii(details) }));
}

export function logWarning(event: string, details: Record<string, unknown> = {}) {
  console.warn(JSON.stringify({ level: "warn", event, ...redactPii(details) }));
}

export function logError(event: string, details: Record<string, unknown> = {}) {
  console.error(JSON.stringify({ level: "error", event, ...redactPii(details) }));
}
