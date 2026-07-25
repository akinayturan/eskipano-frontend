import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>Eski Pano © Copyright 2026 All rights reserved.</p>
        <nav aria-label="Alt menü">
          <Link href="/privacy-policy">Privacy Policy | Gizlilik Politikası | Política de Privacidade</Link>
          <Link href="/terms-of-use">Terms of Use | Kullanım Şartları | Termos de Uso</Link>
        </nav>
      </div>
    </footer>
  );
}
