import { Suspense } from "react";
import { BrandLink } from "@/components/BrandLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PrimaryNavigation } from "@/components/PrimaryNavigation";

export function Header({ logoSrc }: { logoSrc: string }) {
  return (
    <header className="site-header">
      <div className="shell">
        <BrandLink logoSrc={logoSrc}/>
        <PrimaryNavigation />
        <Suspense fallback={null}>
          <LanguageSwitcher />
        </Suspense>
        <ThemeToggle />
      </div>
    </header>
  );
}
