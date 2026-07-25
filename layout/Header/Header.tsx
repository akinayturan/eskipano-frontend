import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header({ logoSrc }: { logoSrc: string }) {
  return (
    <header className="site-header">
      <div className="shell">
        <Link className="brand" href="/">
          <img alt="" className="brand-mark" src={logoSrc} />
          Eski Pano
        </Link>
        <nav className="nav" aria-label="Ana menü">
          <Link href="/">Writings | Yazılar | Escritos</Link>
          <Link href="/about-us">About Us | Hakkımızda | Sobre nós</Link>
          <Link href="/contact">Contact | İletişim | Contato</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
