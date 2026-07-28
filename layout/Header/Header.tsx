import Link from "next/link";
import { Suspense } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PrimaryNavigation } from "@/components/PrimaryNavigation";

export function Header({ logoSrc }: { logoSrc: string }) {
  return (
    <header className="site-header">
      <div className="shell">
        <Link className="brand" href="/">
          <img alt="" className="brand-mark" src={logoSrc} />
          Eski Pano
        </Link>
        <PrimaryNavigation />
        <Suspense fallback={null}>
          <LanguageSwitcher />
        </Suspense>
        <ThemeToggle />
      </div>
    </header>
  );
}
