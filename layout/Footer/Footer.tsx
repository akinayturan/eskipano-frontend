import Link from "next/link";
import { localizedPath, text, type Locale } from "@/lib/locale";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>Eski Pano © Copyright 2026 All rights reserved.</p>
        <nav aria-label="Alt menü">
          <Link href={localizedPath(locale, "/privacy-policy")}>{text(locale, "privacyPolicy")}</Link>
          <Link href={localizedPath(locale, "/terms-of-use")}>{text(locale, "termsOfUse")}</Link>
        </nav>
      </div>
    </footer>
  );
}
