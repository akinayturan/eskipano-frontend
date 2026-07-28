"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PrimaryNavigation() {
  const pathname = usePathname() || "/";
  const prefix = pathname === "/tr" || pathname.startsWith("/tr/") ? "/tr" : pathname === "/pt" || pathname.startsWith("/pt/") ? "/pt" : "";

  return <nav className="nav" aria-label="Primary navigation">
    <Link href={prefix || "/"}>{prefix === "/tr" ? "Yazılar" : prefix === "/pt" ? "Postagens" : "Writings"}</Link>
    <Link href={`${prefix}/about-us`}>{prefix === "/tr" ? "Hakkımızda" : prefix === "/pt" ? "Sobre nós" : "About us"}</Link>
    <Link href={`${prefix}/contact`}>{prefix === "/tr" ? "İletişim" : prefix === "/pt" ? "Contato" : "Contact"}</Link>
  </nav>;
}
