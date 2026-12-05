import { locales, type AppLocale } from "@/i18n/locales";

export type Language = AppLocale;

// Endonyms. Simplified and Traditional are both labeled in their own script
// so the switcher can tell them apart.
export const LANGUAGE_META: Record<Language, { flag: string; label: string }> = {
  en: { flag: "🇺🇸", label: "English" },
  zh: { flag: "🇨🇳", label: "简体中文" },
  "zh-Hant": { flag: "🇹🇼", label: "繁體中文" },
  es: { flag: "🇪🇸", label: "Español" },
  "pt-BR": { flag: "🇧🇷", label: "Português (Brasil)" },
  fr: { flag: "🇫🇷", label: "Français" },
  de: { flag: "🇩🇪", label: "Deutsch" },
  ja: { flag: "🇯🇵", label: "日本語" },
  ko: { flag: "🇰🇷", label: "한국어" },
  it: { flag: "🇮🇹", label: "Italiano" },
  nl: { flag: "🇳🇱", label: "Nederlands" },
  ru: { flag: "🇷🇺", label: "Русский" },
  ar: { flag: "🇸🇦", label: "العربية" },
  hi: { flag: "🇮🇳", label: "हिन्दी" },
  tr: { flag: "🇹🇷", label: "Türkçe" },
  pl: { flag: "🇵🇱", label: "Polski" },
  vi: { flag: "🇻🇳", label: "Tiếng Việt" },
  th: { flag: "🇹🇭", label: "ไทย" },
  id: { flag: "🇮🇩", label: "Bahasa Indonesia" },
  sv: { flag: "🇸🇪", label: "Svenska" },
  uk: { flag: "🇺🇦", label: "Українська" },
};

export const LANGUAGE_ORDER: Language[] = [...locales];
