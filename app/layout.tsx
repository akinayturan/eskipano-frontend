import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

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
    description: "Retro, History & Vintage Stories."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="site-header">
          <div className="shell">
            <Link className="brand" href="/">
              Eski Pano
            </Link>
            <nav className="nav" aria-label="Ana menü">
              <Link href="/">Yazılar</Link>
              <Link href="/about-us">Hakkımızda</Link>
              <Link href="/contact">İletişim</Link>
            </nav>
          </div>
        </header>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}
