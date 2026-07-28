import type { Metadata } from "next";
import { headers } from "next/headers";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Layout } from "@/layout/Layout";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { localeTag, type Locale } from "@/lib/locale";
import "./globals.css";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5088/api";
const apiOrigin = apiUrl.replace(/\/api\/?$/, "");
const siteLogo = "/logo.png";
const siteOgImage = `${apiOrigin}/uploads/2026/02/Screenshot-2026-02-24-at-18.19.01.png`;
const googleAnalyticsId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://eskipano.com"),
  title: {
    default: "Eski Pano",
    template: "%s | Eski Pano"
  },
  description: "Retro, history and vintage stories in English, Turkish and Brazilian Portuguese.",
  robots: {
    index: true,
    follow: true
  },
  verification: {
    yandex: "9030296350423655"
  },
  openGraph: {
    type: "website",
    siteName: "Eski Pano",
    title: "Eski Pano",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://eskipano.com",
    description: "Retro, History & Vintage Stories.",
    images: [{ url: siteOgImage, alt: "Eski Pano" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Eski Pano",
    description: "Retro, History & Vintage Stories.",
    images: [{ url: siteOgImage, alt: "Eski Pano" }]
  },
  icons: {
    icon: siteLogo,
    apple: siteLogo
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml"
    }
  }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const localeHeader = (await headers()).get("x-site-locale");
  const locale: Locale = localeHeader === "tr" || localeHeader === "pt" ? localeHeader : "en";

  return (
    <html lang={localeTag(locale)}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("eskipano-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}`
          }}
        />
      </head>
      <body>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Layout logoSrc={siteLogo} locale={locale}>{children}</Layout>
        {googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
      </body>
    </html>
  );
}
