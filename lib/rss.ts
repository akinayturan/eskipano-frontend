import { categoryName, contentParts, mediaUrl, plainText, primaryTitle, seoMetadataFor, type Post } from "@/lib/api";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

const FEED_LIMIT = 10;

export function rssXml(posts: Post[]) {
  const items = posts.slice(0, FEED_LIMIT).map(rssItem).join("");
  const lastBuildDate = posts
    .map((post) => post.publishedAt)
    .filter(Boolean)
    .sort()
    .at(-1);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <atom:link href="${escapeXml(absoluteUrl("/rss.xml"))}" rel="self" type="application/rss+xml" />
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml("Retro, history and vintage stories in English, Turkish and Portuguese.")}</description>
    <language>en</language>
    ${lastBuildDate ? `<lastBuildDate>${formatRssDate(lastBuildDate)}</lastBuildDate>` : ""}
    <ttl>60</ttl>
    ${items}
  </channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=900"
      }
    }
  );
}

function rssItem(post: Post) {
  const title = primaryTitle(post);
  const url = absoluteUrl(`/${post.slug}`);
  const content = contentParts(post);
  const html = [
    content.en,
    content.tr ? `<h2>Türkçe</h2>${content.tr}` : "",
    content.pt ? `<h2>Português</h2>${content.pt}` : ""
  ].filter(Boolean).join("");
  const description = seoMetadataFor(post, "en")?.description || plainText(content.en || content.tr || content.pt, 220);
  const image = post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : null;
  const categories = post.categories.map((category) => `<category>${escapeXml(categoryName(category))}</category>`).join("");

  return `
    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${cdata(description)}</description>
      ${post.publishedAt ? `<pubDate>${formatRssDate(post.publishedAt)}</pubDate>` : ""}
      ${categories}
      ${image ? `<enclosure url="${escapeXml(image)}" type="image/jpeg" length="0" />` : ""}
      ${image ? `<media:content url="${escapeXml(image)}" medium="image" />` : ""}
      <content:encoded>${cdata(html)}</content:encoded>
    </item>`;
}

function formatRssDate(value: string) {
  return new Date(value).toUTCString();
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string) {
  return `<![CDATA[${value.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
}
