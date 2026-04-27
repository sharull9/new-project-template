export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

export const COOKIE_NAME = "project-template";
export const LOCALE_COOKIE_NAME = "locale";
export const DEFAULT_LOCALE = "en";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const LOCALES = [
  {
    code: "en",
    name: "English",
    dir: "ltr",
  },
  {
    code: "ar",
    name: "العربية",
    dir: "rtl",
  },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

export function isLocale(value: string): value is LocaleCode {
  return LOCALES.some((locale) => locale.code === value);
}

export function getLocaleDirection(locale: LocaleCode): "ltr" | "rtl" {
  return LOCALES.find((entry) => entry.code === locale)?.dir ?? "ltr";
}
