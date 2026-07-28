"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function BrandLink({ logoSrc }: { logoSrc: string }) {
  const pathname = usePathname() || "/";
  const href = pathname === "/tr" || pathname.startsWith("/tr/") ? "/tr" : pathname === "/pt" || pathname.startsWith("/pt/") ? "/pt" : "/";

  return <Link className="brand" href={href}>
    <img alt="Eski Pano" className="brand-mark" src={logoSrc}/>
    Eski Pano
  </Link>;
}
