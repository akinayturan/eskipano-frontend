import { getPages, getPosts } from "@/lib/api";
import { chunkCount, sitemapChunkUrl, sitemapIndexXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET() {
  const [pages, posts] = await Promise.all([
    getPages().catch(() => []),
    getPosts().catch(() => [])
  ]);
  const locations = [
    sitemapChunkUrl("global", 1),
    ...Array.from({ length: chunkCount(pages.length) }, (_, index) => sitemapChunkUrl("page", index + 1)),
    ...Array.from({ length: chunkCount(posts.length) }, (_, index) => sitemapChunkUrl("post", index + 1))
  ];

  return sitemapIndexXml(locations);
}
