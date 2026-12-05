import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/JsonLd";
import ClientMessages from "@/i18n/ClientMessages";
import { pageMetadata } from "@/lib/pageMetadata";
import { toolPageCopy } from "@/content/toolPageCopy";
import { breadcrumb, faqPage, localizedUrl, webPage, type QAItem } from "@/lib/structuredData";

const PATH = "/bortle-scale-map";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = toolPageCopy("bortle-scale-map", locale);
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  return pageMetadata(locale, PATH, {
    title: copy.title,
    description: copy.description,
    siteName: tHeader("title"),
  });
}

export default async function BortleScaleMapLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = toolPageCopy("bortle-scale-map", locale);
  const t = await getTranslations({ locale, namespace: "bortleScaleMap" });
  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });
  const url = localizedUrl(locale, PATH);

  // This page's FAQ copy is grouped into modules — flatten every module's
  // Q&A into one list for the FAQPage node.
  const modules = t.raw("infoPanel.modules") as { qa: QAItem[] }[];
  const qa = modules.flatMap((m) => m.qa);

  return (
    <>
      <JsonLd data={webPage({ locale, url, name: t("title"), description: copy.description })} />
      <JsonLd
        data={breadcrumb({ locale, url, homeName: tHeader("title"), pageName: t("navLabel") })}
      />
      <JsonLd data={faqPage({ locale, url, qa })} />
      <ClientMessages spec="bortleScaleMap">{children}</ClientMessages>
    </>
  );
}
