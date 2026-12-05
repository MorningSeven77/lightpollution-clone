// Single locale list shared by next-intl routing, rewrites, hreflang, and
// the language switcher. English stays the default and is unprefixed.
export const locales = [
  "en",
  "zh",
  "zh-Hant",
  "es",
  "pt-BR",
  "fr",
  "de",
  "ja",
  "ko",
  "it",
  "nl",
  "ru",
  "ar",
  "hi",
  "tr",
  "pl",
  "vi",
  "th",
  "id",
  "sv",
  "uk",
] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "en";

export function isAppLocale(value: string): value is AppLocale {
  return (locales as readonly string[]).includes(value);
}
