import type { MetadataRoute } from "next";
import { getPages, getPosts } from "@/lib/api";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([
    getPages().catch(() => []),
    getPosts().catch(() => [])
  ]);

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1
    },
    ...pages.map((page) => ({
      url: absoluteUrl(`/${page.slug}`),
      lastModified: page.publishedAt ? new Date(page.publishedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: page.slug === "sitemap" ? 0.4 : 0.7
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/${post.slug}`),
      lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ];
}
