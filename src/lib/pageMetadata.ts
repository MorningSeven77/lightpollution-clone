import type { Metadata } from "next";
import { localizedUrl } from "@/lib/structuredData";

/** One official share image for the whole site. metadataBase in the locale
 * layout turns this path into an absolute og:image URL. */
export const SOCIAL_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Light Pollution Map",
  type: "image/png",
} as const;

export function socialMetadata(copy: { title: string; description: string }): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title: copy.title,
      description: copy.description,
      siteName: "Light Pollution Map",
      type: "website",
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}

/** Per-page title, description, canonical, hreflang, and Open Graph URL.
 * The locale layout must not set canonical or og:url, or inner pages inherit
 * the homepage address. x-default matches the HTTP Link header from
 * next-intl: English, unprefixed, is the default. */
export function pageMetadata(
  locale: string,
  path: string,
  copy: { title: string; description: string },
): Metadata {
  const url = localizedUrl(locale, path);
  const social = socialMetadata(copy);
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: url,
      languages: {
        en: localizedUrl("en", path),
        zh: localizedUrl("zh", path),
        "x-default": localizedUrl("en", path),
      },
    },
    openGraph: {
      ...social.openGraph,
      url,
    },
    twitter: social.twitter,
  };
}
