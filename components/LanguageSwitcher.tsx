"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const prefixes = ["/tr", "/pt"];

export function LanguageSwitcher() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const suffix = prefixes.find((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ? pathname.slice(3) || "/" : pathname;
  const query = searchParams.toString();
  const href = (prefix: string) => `${prefix}${suffix === "/" ? "" : suffix}${query ? `?${query}` : ""}` || "/";
  const current = pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : pathname === "/pt" || pathname.startsWith("/pt/") ? "pt" : "en";

  return <nav className="language-switcher" aria-label="Language selector">
    <Link aria-current={current === "en" ? "page" : undefined} href={href("")}>EN</Link>
    <Link aria-current={current === "tr" ? "page" : undefined} href={href("/tr")}>TR</Link>
    <Link aria-current={current === "pt" ? "page" : undefined} href={href("/pt")}>PT</Link>
  </nav>;
}
