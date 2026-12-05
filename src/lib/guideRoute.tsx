import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import GuideArticle from "@/components/GuideArticle";
import { getGuide, pathForGuide } from "@/content/guides/catalog";
import { isStateSlug, regionView } from "@/content/guides/regions";
import { STATE_PLACE_IDS, US_PLACE_IDS } from "@/content/guides/placeIndex";
import { routing } from "@/i18n/routing";
import ClientMessages from "@/i18n/ClientMessages";
import { pageMetadata } from "@/lib/pageMetadata";
import { localizedUrl } from "@/lib/structuredData";

type GuideParams = { locale: string; state?: string };

export function guideMetadata(slug: string) {
  return async function generateMetadata({ params }: { params: Promise<GuideParams> }) {
    const { locale, state } = await params;
    const resolved = slug === "state" ? state : slug;
    if (!resolved || !hasLocale(routing.locales, locale)) return {};
    if (slug === "state" && !isStateSlug(resolved)) return {};
    const copy = getGuide(locale, resolved);
    return pageMetadata(locale, pathForGuide(resolved), {
      title: copy.metaTitle,
      description: copy.metaDescription,
    });
  };
}

export async function GuideRoute({
  slug,
  params,
}: {
  slug: string;
  params: Promise<GuideParams>;
}) {
  const { locale, state } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const resolved = slug === "state" ? state : slug;
  if (!resolved || (slug === "state" && !isStateSlug(resolved))) notFound();
  setRequestLocale(locale);

  const copy = getGuide(locale, resolved);
  const t = await getTranslations({ locale, namespace: "guides" });
  const placeIds =
    resolved === "us" ? US_PLACE_IDS : isStateSlug(resolved) ? STATE_PLACE_IDS[resolved] : undefined;
  const map = viewFor(resolved);

  return (
    <ClientMessages spec={map ? "guideMap" : "guideText"}>
      <GuideArticle
        locale={locale}
        path={pathForGuide(resolved)}
        copy={copy}
        map={map}
        placeIds={placeIds}
        directory={resolved === "parks" || resolved === "darkest-places" ? "all" : placeIds ? "listed" : "none"}
        satelliteSource={resolved === "darkest-places" ? "plain" : "catalog"}
        includeItemList={resolved !== "darkest-places"}
        parent={
          isStateSlug(resolved)
            ? { name: t("navUs"), url: localizedUrl(locale, "/us-light-pollution-map") }
            : undefined
        }
        stats={resolved === "us" ? <UsStats locale={locale} /> : undefined}
      />
    </ClientMessages>
  );
}

function viewFor(slug: string) {
  // Same world framing as the parks directory: designated-place dots on the light map.
  if (slug === "darkest-places") return regionView("parks");
  if (slug === "us" || slug === "parks" || isStateSlug(slug)) return regionView(slug);
  return undefined;
}

function UsStats({ locale }: { locale: string }) {
  return <UsStatsText locale={locale} />;
}

async function UsStatsText({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "guides" });
  return (
    <section className="mt-8 rounded-lg border border-white/10 bg-zinc-900/50 p-4" id="national-average">
      <h2 className="text-sm font-medium text-zinc-100">{t("usStatsTitle")}</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{t("usStatsBody")}</p>
    </section>
  );
}
