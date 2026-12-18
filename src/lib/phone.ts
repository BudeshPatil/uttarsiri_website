/** Reduce to 10-digit Indian mobile local number. */
export function normalizeIndianPhone(input: string): string {
  let digits = String(input || "").replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("91")) {
    digits = digits.slice(-10);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

/** Valid Indian mobile: 10 digits starting with 6–9. */
export function isValidIndianMobile(input: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianPhone(input));
}

export function looksLikeEmail(input: string): boolean {
  return input.includes("@");
}

export function looksLikePhoneInput(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || looksLikeEmail(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length > 0 && /^[\d+\s-]+$/.test(trimmed);
}
