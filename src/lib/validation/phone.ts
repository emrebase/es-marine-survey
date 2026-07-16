export function normalizePhoneInput(value: string): string {
  const trimmed = value.trim();
  const hasLeadingPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/[^\d]/g, "");

  return `${hasLeadingPlus ? "+" : ""}${digits}`;
}

export function isPlausiblePhone(value: string): boolean {
  const normalized = normalizePhoneInput(value);
  const digits = normalized.replace(/[^\d]/g, "");

  return digits.length >= 7 && digits.length <= 20 && /^\+?\d+$/.test(normalized);
}
