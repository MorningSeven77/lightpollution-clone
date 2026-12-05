import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { isPreviewDeployment } from "@/lib/indexing";
import { localizedUrl } from "@/lib/structuredData";

// One entry per page concept. `alternates.languages` pairs every translated
// URL, including x-default on the unprefixed English page.
const PAGES = [
  "",
  "/golden-hour",
  "/clear-sky-map",
  "/rankings",
  "/about-data",
  "/bortle-scale-map",
  "/dark-sky-map",
  "/best-places-to-stargaze",
  "/star-map",
  "/us-light-pollution-map",
  "/light-pollution-map/texas",
  "/light-pollution-map/california",
  "/light-pollution-map/colorado",
  "/light-pollution-map/florida",
  "/light-pollution-map/utah",
  "/light-pollution-map/oregon",
  "/light-pollution-map/michigan",
  "/light-pollution-map/arizona",
  "/light-pollution-map/minnesota",
  "/light-pollution-map/wisconsin",
  "/light-pollution-map/ohio",
  "/light-pollution-map/washington",
  "/dark-sky-parks",
  "/where-to-see-the-milky-way",
  "/night-sky-without-light-pollution",
  "/what-is-light-pollution",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Preview hosts must not advertise URLs. Production keeps the full list.
  if (isPreviewDeployment()) return [];

  return PAGES.map((path) => {
    const languages: Record<string, string> = {
      "x-default": localizedUrl(routing.defaultLocale, path),
    };
    for (const locale of routing.locales) {
      languages[locale] = localizedUrl(locale, path);
    }
    return {
      url: localizedUrl(routing.defaultLocale, path),
      lastModified: new Date(),
      alternates: { languages },
    };
  });
}
