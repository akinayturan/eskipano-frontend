import { getPostPage, type Category, type Page, type Post, type Tag } from "@/lib/api";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { DEFAULT_PAGE_SIZE } from "@/lib/pagination";
import { locales, localizedPath } from "@/lib/locale";

// Every source record produces EN, TR and PT URLs. Keep each URL set below 500 entries.
export const SITEMAP_CHUNK_SIZE = 166;

export type SitemapEntry = {
  url: string;
  lastModified?: Date | string | null;
  changeFrequency?: string;
  priority?: number;
};

export function chunkCount(total: number) {
  return Math.max(1, Math.ceil(total / SITEMAP_CHUNK_SIZE));
}

export function chunkItems<T>(items: T[], page: number) {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const start = (safePage - 1) * SITEMAP_CHUNK_SIZE;
  return items.slice(start, start + SITEMAP_CHUNK_SIZE);
}

type DatedContent = Pick<Post, "publishedAt" | "updatedAt">;

export function latestChange(records: DatedContent[]) {
  let latest = -Infinity;
  const now = Date.now();
  for (const record of records) {
    for (const value of [record.updatedAt, record.publishedAt]) {
      if (!value) continue;
      const time = Date.parse(value);
      if (time > latest && time <= now) latest = time;
    }
  }
  return Number.isFinite(latest) ? new Date(latest) : undefined;
}

// Only the posts visible on the first listing page affect its sitemap URL.
async function listingChange(category?: string, home?: Page) {
  const result = await getPostPage({ category, page: 1, itemPerPage: DEFAULT_PAGE_SIZE });
  return latestChange(home ? [home, ...result.data] : result.data);
}

export async function fixedRouteEntries(home?: Page): Promise<SitemapEntry[]> {
  const lastModified = await listingChange(undefined, home);
  return locales.map((locale) => ({ url: absoluteUrl(localizedPath(locale)), lastModified, changeFrequency: "daily", priority: locale === "en" ? 1 : 0.9 }));
}

export function pageEntries(pages: Page[]): SitemapEntry[] {
  return pages.filter((page) => page.slug !== "home").flatMap((page) => locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, `/${page.slug}`)),
    lastModified: latestChange([page]),
    changeFrequency: "monthly",
    priority: page.slug === "sitemap" ? 0.4 : locale === "en" ? 0.7 : 0.6
  })));
}

export function postEntries(posts: Post[]): SitemapEntry[] {
  return posts.flatMap((post) => locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, `/${post.slug}`)),
    lastModified: latestChange([post]),
    changeFrequency: "weekly",
    priority: locale === "en" ? 0.8 : 0.7
  })));
}

export async function categoryEntries(categories: Category[]): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = [];
  // Bound concurrent API reads even if the taxonomy grows.
  for (let i = 0; i < categories.length; i += 5) {
    const batch = categories.slice(i, i + 5);
    const dates = await Promise.all(batch.map(category => listingChange(category.slug)));
    batch.forEach((category, index) => {
      for (const locale of locales) {
        entries.push({
          url: absoluteUrl(localizedPath(locale, `/category/${category.slug}`)),
          lastModified: dates[index],
          changeFrequency: "weekly",
          priority: locale === "en" ? 0.6 : 0.5
        });
      }
    });
  }
  return entries;
}

export function tagEntries(tags: Tag[]): SitemapEntry[] {
  return tags.flatMap((tag) => locales.map((locale) => ({
    url: absoluteUrl(localizedPath(locale, `/tag/${tag.slug}`)),
    changeFrequency: "weekly",
    priority: locale === "en" ? 0.5 : 0.4
  })));
}

export function sitemapIndexXml(locations: string[]) {
  return xmlResponse(`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locations.map((location) => `  <sitemap><loc>${escapeXml(location)}</loc></sitemap>`).join("\n")}
</sitemapindex>`);
}

export function urlSetXml(entries: SitemapEntry[]) {
  return xmlResponse(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(sitemapUrlXml).join("\n")}
</urlset>`);
}

export function sitemapChunkUrl(type: string, page: number) {
  return `${SITE_URL}/sitemap-${type}-${page}.xml`;
}

function sitemapUrlXml(entry: SitemapEntry) {
  const lastModified = entry.lastModified ? new Date(entry.lastModified).toISOString() : null;

  return [
    "  <url>",
    `    <loc>${escapeXml(entry.url)}</loc>`,
    lastModified ? `    <lastmod>${escapeXml(lastModified)}</lastmod>` : null,
    entry.changeFrequency ? `    <changefreq>${escapeXml(entry.changeFrequency)}</changefreq>` : null,
    typeof entry.priority === "number" ? `    <priority>${entry.priority}</priority>` : null,
    "  </url>"
  ].filter(Boolean).join("\n");
}

function xmlResponse(xml: string) {
  const body = new TextEncoder().encode(xml);

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "content-length": String(body.byteLength),
      "cache-control": "public, max-age=300, s-maxage=300"
    }
  });
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
