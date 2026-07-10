import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://eskipano.com"),
  title: {
    default: "Eski Pano",
    template: "%s | Eski Pano"
  },
  description: "Nostalji, eski yaşam kültürü, objeler, teknoloji mirası ve damak hafızası yazıları."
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
              <Link href="/category/taste-of-memory">Damak Hafızası</Link>
              <Link href="/category/object-stories">Obje Hikayeleri</Link>
              <Link href="/category/tech-heritage">Teknoloji Mirası</Link>
            </nav>
          </div>
        </header>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}
