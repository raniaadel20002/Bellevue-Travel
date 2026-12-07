import enDict from "@/translations/en.json";
import deDict from "@/translations/de.json";
import frDict from "@/translations/fr.json";
import nlDict from "@/translations/nl.json";

export type SupportedLocale = "en" | "de" | "fr" | "nl";

export const DEFAULT_LOCALE: SupportedLocale = "en";
export const SUPPORTED_LOCALES: SupportedLocale[] = [
  "en",
  "de",
  "fr",
  "nl",
];

export type Dictionary = typeof enDict;

const DICTIONARIES: Record<SupportedLocale, Dictionary> = {
  en: enDict,
  de: deDict,
  fr: frDict,
  nl: nlDict,
};

export function isValidLocale(locale: string): locale is SupportedLocale {
  return SUPPORTED_LOCALES.includes(locale as SupportedLocale);
}

export function getDictionary(locale: SupportedLocale): Dictionary {
  return DICTIONARIES[locale] || DICTIONARIES[DEFAULT_LOCALE];
}

export function getLocaleDirection(_locale: SupportedLocale): "ltr" | "rtl" {
  return "ltr";
}
