import type { AppLocale } from "@/i18n/locales";
import { en, zh } from "@/content/toolCopy/en-zh";
import { ja, ko, zhHant } from "@/content/toolCopy/cjk";
import { es, fr, it, ptBR } from "@/content/toolCopy/romance";
import { de, nl, sv } from "@/content/toolCopy/germanic";
import { pl, ru, uk } from "@/content/toolCopy/slavic";
import { ar, hi, id, th, tr, vi } from "@/content/toolCopy/other";
import type { ToolCopy, ToolLocaleCopy, ToolPageId } from "@/content/toolCopy/types";

export type { ToolCopy, ToolPageId };

const BY_LOCALE: Record<AppLocale, ToolLocaleCopy> = {
  en,
  zh,
  "zh-Hant": zhHant,
  es,
  "pt-BR": ptBR,
  fr,
  de,
  ja,
  ko,
  it,
  nl,
  ru,
  ar,
  hi,
  tr,
  pl,
  vi,
  th,
  id,
  sv,
  uk,
};

/** Message key that renders the visible H1 for each tool page. */
export const TOOL_H1_KEY: Record<ToolPageId, readonly [string, string]> = {
  home: ["siteHeader", "title"],
  "golden-hour": ["goldenHour", "pageTitle"],
  "clear-sky-map": ["clearSkyMap", "pageTitle"],
  rankings: ["rankings", "pageTitle"],
  "about-data": ["aboutData", "pageTitle"],
  "bortle-scale-map": ["bortleScaleMap", "title"],
  "dark-sky-map": ["darkSkyMap", "title"],
  "best-places-to-stargaze": ["bestPlacesToStargaze", "title"],
  "star-map": ["starMap", "pageTitle"],
};

export function toolPageCopy(id: ToolPageId, locale: string): ToolCopy {
  const table = BY_LOCALE[locale as AppLocale];
  const copy = table?.[id];
  if (!copy) throw new Error(`Missing ${locale} copy for ${id}`);
  return copy;
}
