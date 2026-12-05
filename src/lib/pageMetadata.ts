import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { isPreviewDeployment } from "@/lib/indexing";
import { localizedUrl } from "@/lib/structuredData";

/** Per-page title, description, canonical, hreflang, and Open Graph URL.
 * The locale layout must not set canonical or og:url, or inner pages inherit
 * the homepage address. */
export function pageMetadata(
  locale: string,
  path: string,
  copy: { title: string; description: string; siteName?: string },
): Metadata {
  const url = localizedUrl(locale, path);
  const languages: Record<string, string> = {
    "x-default": localizedUrl(routing.defaultLocale, path),
  };
  for (const loc of routing.locales) {
    languages[loc] = localizedUrl(loc, path);
  }

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      type: "website",
      siteName: copy.siteName ?? "Light Pollution Map",
      locale: openGraphLocale(locale),
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
    },
    // Preview deployments should not be indexed. Repeated here so a page-level
    // metadata object cannot drop the layout's robots tag during the merge.
    ...(isPreviewDeployment() ? { robots: { index: false, follow: false } } : {}),
  };
}

function openGraphLocale(locale: string): string {
  if (locale === "en") return "en_US";
  if (locale === "zh") return "zh_CN";
  if (locale === "zh-Hant") return "zh_TW";
  if (locale === "pt-BR") return "pt_BR";
  return locale.replace("-", "_");
}
