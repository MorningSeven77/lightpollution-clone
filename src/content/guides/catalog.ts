import { enGuides } from "@/content/guides/en";
import { zhGuides } from "@/content/guides/zh";
import { bindGuides, type GuideJson } from "@/content/guides/bind";
import { STATE_SLUGS, type StateSlug } from "@/content/guides/regions";
import type { GuideCopy } from "@/content/guides/types";
import { isAppLocale, type AppLocale } from "@/i18n/locales";
import zhHantJson from "@/content/guides/data/zh-Hant.json";
import esJson from "@/content/guides/data/es.json";
import ptBRJson from "@/content/guides/data/pt-BR.json";
import frJson from "@/content/guides/data/fr.json";
import deJson from "@/content/guides/data/de.json";
import jaJson from "@/content/guides/data/ja.json";
import koJson from "@/content/guides/data/ko.json";
import itJson from "@/content/guides/data/it.json";
import nlJson from "@/content/guides/data/nl.json";
import ruJson from "@/content/guides/data/ru.json";
import arJson from "@/content/guides/data/ar.json";
import hiJson from "@/content/guides/data/hi.json";
import trJson from "@/content/guides/data/tr.json";
import plJson from "@/content/guides/data/pl.json";
import viJson from "@/content/guides/data/vi.json";
import thJson from "@/content/guides/data/th.json";
import idJson from "@/content/guides/data/id.json";
import svJson from "@/content/guides/data/sv.json";
import ukJson from "@/content/guides/data/uk.json";

const PATHS: Record<string, string> = {
  us: "/us-light-pollution-map",
  parks: "/dark-sky-parks",
  "milky-way": "/where-to-see-the-milky-way",
  "night-sky": "/night-sky-without-light-pollution",
  "what-is": "/what-is-light-pollution",
};

for (const slug of STATE_SLUGS) {
  PATHS[slug] = `/light-pollution-map/${slug}`;
}

function fromJson(locale: string, table: unknown): Record<string, GuideCopy> {
  return bindGuides(locale, table as Record<string, GuideJson>);
}

const TABLES: Record<AppLocale, Record<string, GuideCopy>> = {
  en: enGuides,
  zh: zhGuides,
  "zh-Hant": fromJson("zh-Hant", zhHantJson),
  es: fromJson("es", esJson),
  "pt-BR": fromJson("pt-BR", ptBRJson),
  fr: fromJson("fr", frJson),
  de: fromJson("de", deJson),
  ja: fromJson("ja", jaJson),
  ko: fromJson("ko", koJson),
  it: fromJson("it", itJson),
  nl: fromJson("nl", nlJson),
  ru: fromJson("ru", ruJson),
  ar: fromJson("ar", arJson),
  hi: fromJson("hi", hiJson),
  tr: fromJson("tr", trJson),
  pl: fromJson("pl", plJson),
  vi: fromJson("vi", viJson),
  th: fromJson("th", thJson),
  id: fromJson("id", idJson),
  sv: fromJson("sv", svJson),
  uk: fromJson("uk", ukJson),
};

export function isGuideSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(enGuides, slug);
}

export function pathForGuide(slug: string): string {
  const path = PATHS[slug];
  if (!path) throw new Error(`No path for guide ${slug}`);
  return path;
}

export function getGuide(locale: string, slug: string): GuideCopy {
  if (!isAppLocale(locale)) {
    throw new Error(`Unsupported locale: ${locale}`);
  }
  const copy = TABLES[locale][slug];
  if (!copy) throw new Error(`Missing ${locale} guide: ${slug}`);
  return copy;
}

export function statePath(slug: StateSlug): string {
  return pathForGuide(slug);
}

export const GUIDE_PATHS = Object.values(PATHS);
