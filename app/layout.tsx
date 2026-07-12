import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5088/api";
const apiOrigin = apiUrl.replace(/\/api\/?$/, "");
const siteLogo = `${apiOrigin}/uploads/2026/02/cropped-Screenshot-2026-02-24-at-18.18.30.png`;
const siteOgImage = `${apiOrigin}/uploads/2026/02/Screenshot-2026-02-24-at-18.19.01.png`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://eskipano.com"),
  title: {
    default: "Eski Pano",
    template: "%s | Eski Pano"
  },
  description: "Retro, tarih ve nostaljik hikayeleri Türkçe, İngilizce ve Brezilya Portekizcesiyle sunan üç dilli yayın.",
  openGraph: {
    type: "website",
    siteName: "Eski Pano",
    title: "Eski Pano",
    description: "Retro, History & Vintage Stories.",
    images: [{ url: siteOgImage, alt: "Eski Pano" }]
  },
  icons: {
    icon: siteLogo,
    apple: `${apiOrigin}/uploads/2026/02/cropped-Screenshot-2026-02-24-at-18.18.30-180x180.png`
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="shell">
            <Link className="brand" href="/">
              <img alt="" className="brand-mark" src={siteLogo} />
              Eski Pano
            </Link>
            <nav className="nav" aria-label="Ana menü">
              <Link href="/">Yazılar | Writings | Escritos</Link>
              <Link href="/about-us">Hakkımızda | About Us | Sobre nós</Link>
              <Link href="/contact">İletişim | Contact | Contato</Link>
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
    </html>
  );
}
