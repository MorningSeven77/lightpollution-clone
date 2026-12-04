import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { STATE_SLUGS } from "@/content/guides/regions";
import type { StateSlug } from "@/content/guides/placeIndex";

const CONTACT_EMAIL = "morning.seven.77.77.77@gmail.com";

const linkClass = "text-zinc-300 transition-colors hover:text-white";

// The footer sits in the locale layout, outside the per-page client
// provider. next-intl's Link calls useLocale() and cannot render here, so
// the locale prefix is applied on the server (English stays unprefixed).
function localizedHref(locale: string, href: string) {
  if (locale === "en") return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

// Every concept page in src/app/sitemap.ts, except the 12 state maps, which
// sit in a compact list under the US page. Do not add routes that are not
// already shipped.
const MAP_LINKS = [
  { href: "/", labelKey: "homeLabel" },
  { href: "/bortle-scale-map", labelKey: "bortleLabel" },
  { href: "/dark-sky-map", labelKey: "darkSkyLabel" },
  { href: "/best-places-to-stargaze", labelKey: "bestPlacesLabel" },
  { href: "/star-map", labelKey: "starMapLabel" },
] as const;

const GUIDE_LINKS = [
  { href: "/golden-hour", labelKey: "goldenHourLabel" },
  { href: "/clear-sky-map", labelKey: "clearSkyLabel" },
  { href: "/where-to-see-the-milky-way", labelKey: "milkyWayLabel" },
  { href: "/night-sky-without-light-pollution", labelKey: "nightSkyLabel" },
  { href: "/what-is-light-pollution", labelKey: "whatLabel" },
  { href: "/dark-sky-parks", labelKey: "parksLabel" },
  { href: "/rankings", labelKey: "rankingsLabel" },
] as const;

export default async function SiteFooter({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "siteFooter" });
  const stateNames = (await getTranslations({ locale, namespace: "guides" })).raw("stateNames") as Record<StateSlug, string>;
  const href = (path: string) => localizedHref(locale, path);

  return (
    <footer className="site-footer border-t border-white/10 bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label={t("mapsAria")}>
          <h2 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">{t("mapsHeading")}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {MAP_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} prefetch={false} className={linkClass}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("guidesAria")}>
          <h2 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">{t("guidesHeading")}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {GUIDE_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} prefetch={false} className={linkClass}>
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("statesAria")}>
          <h2 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">{t("statesHeading")}</h2>
          <Link href={href("/us-light-pollution-map")} prefetch={false} className={`mt-3 block text-sm ${linkClass}`}>
            {t("usLabel")}
          </Link>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
            {STATE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link href={href(`/light-pollution-map/${slug}`)} prefetch={false} className={linkClass}>
                  {stateNames[slug]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">{t("aboutHeading")}</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{t("tagline")}</p>
          <Link href={href("/about-data")} prefetch={false} className={`mt-3 block text-sm ${linkClass}`}>
            {t("aboutLabel")}
          </Link>
          <h2 className="mt-6 text-xs font-semibold tracking-wide text-zinc-500 uppercase">{t("contactHeading")}</h2>
          <address className="mt-3 text-sm not-italic">
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              {t("emailLabel")}: {CONTACT_EMAIL}
            </a>
          </address>
        </div>
      </div>
    </footer>
  );
}
