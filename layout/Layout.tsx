import { Footer } from "@/layout/Footer/Footer";
import { Header } from "@/layout/Header/Header";

export function Layout({ children, logoSrc }: { children: React.ReactNode; logoSrc: string }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header logoSrc={logoSrc} />
      <main className="shell" id="main-content">{children}</main>
      <Footer />
    </>
  );
}
