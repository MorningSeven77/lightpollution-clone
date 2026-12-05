import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { JsonLd } from "@/components/JsonLd";
import { isPreviewDeployment } from "@/lib/indexing";
import { siteGraph } from "@/lib/structuredData";
import { toolPageCopy } from "@/content/toolPageCopy";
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

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = toolPageCopy("home", locale);
  // "as-needed" localePrefix: the default locale (en) lives at the bare
  // path, every other locale gets a /<locale> prefix.
  return {
    metadataBase: new URL(SITE_URL),
    title: copy.title,
    description: copy.description,
    // Canonical and og:url are set per page. Setting them here made every
    // inner page inherit the homepage address.
    // Preview deployments should not be indexed. Production builds leave
    // robots unset so they stay indexable.
    ...(isPreviewDeployment() ? { robots: { index: false, follow: false } } : {}),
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
      dir={locale === "ar" ? "rtl" : "ltr"}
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
