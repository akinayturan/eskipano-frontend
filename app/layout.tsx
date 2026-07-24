import type { Metadata } from "next";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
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
  openGraph: {
    type: "website",
    siteName: "Eski Pano",
    title: "Eski Pano",
    description: "Retro, History & Vintage Stories.",
    images: [{ url: siteOgImage, alt: "Eski Pano" }]
  },
  icons: {
    icon: siteLogo,
    apple: siteLogo
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <header className="site-header">
          <div className="shell">
            <Link className="brand" href="/">
              <img alt="" className="brand-mark" src={siteLogo} />
              Eski Pano
            </Link>
            <nav className="nav" aria-label="Ana menü">
              <Link href="/">Writings | Yazılar | Escritos</Link>
              <Link href="/about-us">About Us | Hakkımızda | Sobre nós</Link>
              <Link href="/contact">Contact | İletişim | Contato</Link>
            </nav>
          </div>
        </header>
        <main className="shell">{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <p>Eski Pano © Copyright 2026 All rights reserved.</p>
            <nav aria-label="Alt menü">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-use">Terms of Use</Link>
            </nav>
          </div>
        </footer>
      </body>
      {googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
    </html>
  );
}
