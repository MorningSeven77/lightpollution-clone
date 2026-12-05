import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "./locales";

// "as-needed" keeps the default locale (English) unprefixed at the root —
// / serves English, /zh serves Simplified Chinese — matching the SEO goal of
// giving each language its own crawlable URL.
export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  localePrefix: "as-needed",
});
