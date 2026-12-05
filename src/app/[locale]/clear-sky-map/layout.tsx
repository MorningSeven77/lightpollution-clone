import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import ClientMessages from "@/i18n/ClientMessages";
import { pageMetadata } from "@/lib/pageMetadata";
import { toolPageCopy } from "@/content/toolPageCopy";
import { breadcrumb, localizedUrl, webPage } from "@/lib/structuredData";

const PATH = "/clear-sky-map";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = toolPageCopy("clear-sky-map", locale);
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  return pageMetadata(locale, PATH, {
    title: copy.title,
    description: copy.description,
    siteName: tHeader("title"),
  });
}

export default async function ClearSkyMapLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = toolPageCopy("clear-sky-map", locale);
  const t = await getTranslations({ locale, namespace: "clearSkyMap" });
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  const url = localizedUrl(locale, PATH);

  return (
    <>
      <JsonLd data={webPage({ locale, url, name: t("pageTitle"), description: copy.description })} />
      <JsonLd
        data={breadcrumb({ locale, url, homeName: tHeader("title"), pageName: t("pageTitle") })}
      />
      <ClientMessages spec="clearSkyMap">{children}</ClientMessages>
    </>
  );
}
