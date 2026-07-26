import { getCategories, getPages, getPostCount, getTags } from "@/lib/api";
import { chunkCount, sitemapChunkUrl, sitemapIndexXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET() {
  const [pages, postCount, categories, tags] = await Promise.all([
    getPages().catch(() => []),
    getPostCount().catch(() => 0),
    getCategories().catch(() => []),
    getTags().catch(() => [])
  ]);
  const locations = [
    sitemapChunkUrl("global", 1),
    ...Array.from({ length: chunkCount(pages.length) }, (_, index) => sitemapChunkUrl("page", index + 1)),
    ...Array.from({ length: chunkCount(categories.length) }, (_, index) => sitemapChunkUrl("category", index + 1)),
    ...Array.from({ length: chunkCount(tags.length) }, (_, index) => sitemapChunkUrl("tag", index + 1)),
    ...Array.from({ length: chunkCount(postCount) }, (_, index) => sitemapChunkUrl("post", index + 1))
  ];

  return sitemapIndexXml(locations);
}
