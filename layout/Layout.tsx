import { Footer } from "@/layout/Footer/Footer";
import { Header } from "@/layout/Header/Header";

export function Layout({ children, logoSrc }: { children: React.ReactNode; logoSrc: string }) {
  return (
    <>
      <Header logoSrc={logoSrc} />
      <main className="shell">{children}</main>
      <Footer />
    </>
  );
}
