import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { categoryName, getCategories, getPage, getPages, getPosts, getTags, primaryTitle, titleParts } from "@/lib/api";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sitemap | Site Haritası | Mapa do site",
  description: "Eski Pano page and post links. | Eski Pano sayfa ve yazı bağlantıları. | Links de páginas e postagens do Eski Pano."
};

export default async function SitemapPage() {
  const [page, pages, categories, tags, posts] = await Promise.all([
    getPage("sitemap").catch(() => null),
    getPages().catch(() => []),
    getCategories().catch(() => []),
    getTags().catch(() => []),
    getPosts({ take: 200 }).catch(() => [])
  ]);
  const titles = page ? titleParts(page) : null;
  const title = titles?.en || titles?.tr || "Sitemap";
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: "/sitemap" }
  ];

  return (
    <article className="article page-article">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), webPageJsonLd({ title, description: metadata.description as string, path: "/sitemap" })]} />
      <Breadcrumbs items={breadcrumbs} />
      <p className="page-kicker">EN / TR / PT</p>
      <h1>{title}</h1>
      {titles ? (
        <div className="article-title-translations" aria-label="Diğer dillerde sayfa başlıkları">
          {titles.tr ? <p>🇹🇷 {titles.tr}</p> : null}
          {titles.pt ? <p>🇵🇹 {titles.pt}</p> : null}
        </div>
      ) : null}
      <div className="sitemap-sections">
        <section>
          <h2>Pages | Sayfalar | Páginas</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {pages.map((item) => (
              <Link href={`/${item.slug}`} key={item.id}>
                {primaryTitle(item)}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>Categories | Kategoriler | Categorias</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {categories.map((item) => (
              <Link href={`/category/${item.slug}`} key={item.id}>
                {categoryName(item)}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>Tags | Etiketler | Tags</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {tags.map((item) => (
              <Link href={`/tag/${item.slug}`} key={item.id}>
                {item.name}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>Posts | Yazılar | Postagens</h2>
          <p className="muted-text">
            Latest 200 published posts are listed here. Full index is available at <Link href="/sitemap.xml">sitemap.xml</Link>.
          </p>
          <div className="sidebar-link-list">
            {posts.map((item) => (
              <Link href={`/${item.slug}`} key={item.id}>
                {primaryTitle(item)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
