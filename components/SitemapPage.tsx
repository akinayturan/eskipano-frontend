import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getCategories, getPage, getPages, getPosts } from "@/lib/api";
import { localizedCategoryName, localizedContent, localizedPath, localizedTitle, text, type Locale } from "@/lib/locale";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/seo";

const fallbackTitle: Record<Locale, string> = {
  en: "Sitemap",
  tr: "Site Haritası",
  pt: "Mapa do Site"
};

export async function SitemapPage({ locale }: { locale: Locale }) {
  const [page, pages, categories, posts] = await Promise.all([
    getPage("sitemap").catch(() => null),
    getPages().catch(() => []),
    getCategories().catch(() => []),
    getPosts({ take: 200 }).catch(() => [])
  ]);
  const title = page ? localizedTitle(page, locale) || fallbackTitle[locale] : fallbackTitle[locale];
  const description = page ? localizedContent(page, locale) : "";
  const path = localizedPath(locale, "/sitemap");
  const breadcrumbs = [
    { name: text(locale, "home"), href: localizedPath(locale) },
    { name: title, href: path }
  ];

  return (
    <article className="article page-article">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), webPageJsonLd({ title, description, path })]} />
      <Breadcrumbs items={breadcrumbs} />
      <h1>{title}</h1>
      {description ? <div className="article-content wp-page-content page-article-content" dangerouslySetInnerHTML={{ __html: description }} /> : null}
      <div className="sitemap-sections">
        <section>
          <h2>{text(locale, "pages")}</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {pages.map((item) => (
              <Link href={localizedPath(locale, `/${item.slug}`)} key={item.id}>
                {localizedTitle(item, locale)}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>{text(locale, "categories")}</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {categories.map((item) => (
              <Link href={localizedPath(locale, `/category/${item.slug}`)} key={item.id}>
                {localizedCategoryName(item, locale)}
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2>{text(locale, "posts")}</h2>
          <p className="muted-text">
            {text(locale, "sitemapLatestPosts")} <Link href="/sitemap.xml">sitemap.xml</Link>.
          </p>
          <div className="sidebar-link-list">
            {posts.map((item) => (
              <Link href={localizedPath(locale, `/${item.slug}`)} key={item.id}>
                {localizedTitle(item, locale)}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
