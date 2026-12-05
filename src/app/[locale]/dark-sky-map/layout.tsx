import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import ClientMessages from "@/i18n/ClientMessages";
import { pageMetadata } from "@/lib/pageMetadata";
import { toolPageCopy } from "@/content/toolPageCopy";
import { breadcrumb, faqPage, localizedUrl, webPage, type QAItem } from "@/lib/structuredData";

const PATH = "/dark-sky-map";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = toolPageCopy("dark-sky-map", locale);
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  return pageMetadata(locale, PATH, {
    title: copy.title,
    description: copy.description,
    siteName: tHeader("title"),
  });
}

export default async function DarkSkyMapLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = toolPageCopy("dark-sky-map", locale);
  const t = await getTranslations({ locale, namespace: "darkSkyMap" });
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  const url = localizedUrl(locale, PATH);
  const qa = t.raw("infoPanel.qa") as QAItem[];

  return (
    <>
      <JsonLd data={webPage({ locale, url, name: t("title"), description: copy.description })} />
      <JsonLd
        data={breadcrumb({ locale, url, homeName: tHeader("title"), pageName: t("navLabel") })}
      />
      <JsonLd data={faqPage({ locale, url, qa })} />
      <ClientMessages spec="darkSkyMap">{children}</ClientMessages>
    </>
  );
}
