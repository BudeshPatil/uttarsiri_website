export const locales = ["en", "kn", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "uttarsiri_locale";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function normalizeLocale(value?: string | null): Locale {
  if (!value) return defaultLocale;
  const short = value.toLowerCase().split("-")[0];
  return isLocale(short) ? short : defaultLocale;
}
