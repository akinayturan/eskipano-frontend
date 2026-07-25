import { getPages, getPostCount } from "@/lib/api";
import { chunkCount, sitemapChunkUrl, sitemapIndexXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET() {
  const [pages, postCount] = await Promise.all([
    getPages().catch(() => []),
    getPostCount().catch(() => 0)
  ]);
  const locations = [
    sitemapChunkUrl("global", 1),
    ...Array.from({ length: chunkCount(pages.length) }, (_, index) => sitemapChunkUrl("page", index + 1)),
    ...Array.from({ length: chunkCount(postCount) }, (_, index) => sitemapChunkUrl("post", index + 1))
  ];

  return sitemapIndexXml(locations);
}
