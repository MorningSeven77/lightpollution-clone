import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import ClientMessages from "@/i18n/ClientMessages";
import { pageMetadata } from "@/lib/pageMetadata";
import { toolPageCopy } from "@/content/toolPageCopy";
import { breadcrumb, localizedUrl, webPage } from "@/lib/structuredData";

const PATH = "/rankings";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = toolPageCopy("rankings", locale);
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  return pageMetadata(locale, PATH, {
    title: copy.title,
    description: copy.description,
    siteName: tHeader("title"),
  });
}

export default async function RankingsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = toolPageCopy("rankings", locale);
  const t = await getTranslations({ locale, namespace: "rankings" });
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  const url = localizedUrl(locale, PATH);

  return (
    <>
      <JsonLd
        data={webPage({
          locale,
          url,
          name: t("pageTitle"),
          description: copy.description,
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={breadcrumb({ locale, url, homeName: tHeader("title"), pageName: t("navLabel") })}
      />
      <ClientMessages spec="rankings">{children}</ClientMessages>
    </>
  );
}
