import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import { socialMetadata } from "@/lib/pageMetadata";
import { siteGraph } from "@/lib/structuredData";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.lightpollutionmap.io";

const SITE_COPY = {
  en: {
    title: "Light Pollution Map – World Night Lights, Bortle and SQM",
    description:
      "See artificial night lights worldwide. Click any place for an approximate Bortle class and a sky-brightness estimate from satellite night lights.",
  },
  zh: {
    title: "光污染地图 – 世界夜间灯光、波特尔等级与 SQM",
    description: "查看全球人工夜间灯光。点击任意地点，得到由卫星夜间灯光换算的近似波特尔等级和天空亮度估计。",
  },
} as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = locale === "zh" ? SITE_COPY.zh : SITE_COPY.en;
  const social = socialMetadata(copy);
  // "as-needed" localePrefix: the default locale (en) lives at the bare
  // path, every other locale gets a /<locale> prefix.
  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    openGraph: social.openGraph,
    twitter: social.twitter,
    // Canonical and og:url are set per page. Setting them here made every
    // inner page inherit the homepage address.
    // Preview deployments should not be indexed. Production builds leave
    // robots unset so they stay indexable.
    ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
    // Not using the app/icon.svg file convention here on purpose — this
    // layout lives under the [locale] dynamic segment, and that convention
    // generates a per-segment icon route that needs its own
    // generateStaticParams; pointing straight at the existing public/
    // asset avoids that entirely and works identically across locales.
    icons: {
      icon: "/logo.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Enables static rendering for this locale — see next-intl's docs on
  // setRequestLocale for why this matters even though most of our own
  // translation consumption happens in Client Components.
  setRequestLocale(locale);

  const tHeader = await getTranslations({ locale, namespace: "siteHeader" });

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Site-wide structured data (WebSite + Organization). Page-specific
            nodes (WebApplication, FAQPage, BreadcrumbList, …) are rendered
            from the individual page/layout components. */}
        <JsonLd
          data={siteGraph({
            locale,
            name: tHeader("title"),
            description: tHeader("subtitle"),
          })}
        />
        {/* Per-route ClientMessages picks the namespaces that page's client
            tree uses. A provider here would serialize the full catalog. */}
        {children}
        {/* On full-screen map pages this stays in the HTML but is clipped
            out of the layout (see globals.css) so the map still fills the
            viewport. Content pages show it in normal flow. */}
        <SiteFooter locale={locale} />
        {/* Privacy-friendly analytics by Plausible */}
        <Script src="https://plausible.lumenfeng.com/js/pa-fLteL5i6UPhNafhIpnWqJ.js" strategy="afterInteractive" />
        <Script id="plausible-init" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init()`}
        </Script>
      </body>
    </html>
  );
}
