export function extractImoCandidate(value: string): string | null {
  const trimmed = value.trim().toUpperCase();
  const explicit = trimmed.match(/\bIMO\s*[:#-]?\s*(\d{7})\b/);

  if (explicit) {
    return explicit[1];
  }

  if (/^\d{7}$/.test(trimmed)) {
    return trimmed;
  }

  const sevenDigits = trimmed.match(/\b(\d{7})\b/);
  return sevenDigits?.[1] ?? null;
}

export function isValidImoNumber(value: string): boolean {
  if (!/^\d{7}$/.test(value)) {
    return false;
  }

  const digits = value.split("").map(Number);
  const weights = [7, 6, 5, 4, 3, 2];
  const sum = weights.reduce((total, weight, index) => total + digits[index] * weight, 0);

  return sum % 10 === digits[6];
}
