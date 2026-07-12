import type { Metadata } from "next";
import Link from "next/link";
import { getPage, getPages, getPosts, primaryTitle, titleParts } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sitemap | Site Haritası",
  description: "Eski Pano page and post links."
};

export default async function SitemapPage() {
  const [page, pages, posts] = await Promise.all([
    getPage("sitemap").catch(() => null),
    getPages().catch(() => []),
    getPosts().catch(() => [])
  ]);
  const titles = page ? titleParts(page) : null;

  return (
    <article className="article page-article">
      <p className="page-kicker">EN / TR / PT</p>
      <h1>{titles?.en || titles?.tr || "Sitemap"}</h1>
      {titles ? (
        <div className="article-title-translations" aria-label="Diğer dillerde sayfa başlıkları">
          {titles.tr ? <p>🇹🇷 {titles.tr}</p> : null}
          {titles.pt ? <p>🇵🇹 {titles.pt}</p> : null}
        </div>
      ) : null}
      <div className="sitemap-columns">
        <section>
          <h2>Pages | Sayfalar</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {pages.map((item) => (
              <Link href={`/${item.slug}`} key={item.id}>
                {primaryTitle(item)}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>Posts | Yazılar</h2>
          <div className="sidebar-link-list">
            {posts.map((item) => (
              <Link href={`/posts/${item.slug}`} key={item.id}>
                {primaryTitle(item)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
