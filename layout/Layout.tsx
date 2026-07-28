import { Footer } from "@/layout/Footer/Footer";
import { Header } from "@/layout/Header/Header";
import type { Locale } from "@/lib/locale";

export function Layout({ children, logoSrc, locale }: { children: React.ReactNode; logoSrc: string; locale: Locale }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header logoSrc={logoSrc} />
      <main className="shell" id="main-content">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
