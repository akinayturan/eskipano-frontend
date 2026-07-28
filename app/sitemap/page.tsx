import type { Metadata } from "next";
import { SitemapPage } from "@/components/SitemapPage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Eski Pano page, category and post links."
};

export default function SitemapRoute() {
  return <SitemapPage locale="en" />;
}
