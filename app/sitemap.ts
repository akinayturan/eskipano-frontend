import type { MetadataRoute } from "next";
import { getPages, getPosts } from "@/lib/api";
import { fixedRouteEntries, pageEntries, postEntries } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([
    getPages().catch(() => []),
    getPosts().catch(() => [])
  ]);

  return [
    ...fixedRouteEntries(),
    ...pageEntries(pages),
    ...postEntries(posts)
  ].map((entry) => ({
    url: entry.url,
    lastModified: entry.lastModified ? new Date(entry.lastModified) : undefined,
    changeFrequency: entry.changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: entry.priority
  }));
}
