"use client";

import { useParams } from "next/navigation";
import { isLocale, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./dictionaries";

export function useLocaleDict(): { locale: Locale; dict: Dictionary } {
  const params = useParams();
  const raw = String(params?.locale || "en");
  const locale: Locale = isLocale(raw) ? raw : "en";
  return { locale, dict: getDictionary(locale) };
}
