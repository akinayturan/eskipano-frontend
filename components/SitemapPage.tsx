import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Content, hasShortcode } from "@/components/Content";
import { getCategories, getPage, getPages, getPosts } from "@/lib/api";
import { localeTag, localizedCategoryName, localizedContent, localizedPath, localizedTitle, text, type Locale } from "@/lib/locale";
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
  const description = page ? normalizeSitemapShortcode(localizedContent(page, locale)) : "";
  const path = localizedPath(locale, "/sitemap");
  const breadcrumbs = [
    { name: text(locale, "home"), href: localizedPath(locale) },
    { name: title, href: path }
  ];
  const sitemapSections = <SitemapSections locale={locale} pages={pages} categories={categories} posts={posts} />;
  const hasSitemapShortcode = hasShortcode(description, "Sitemap");
  const schemaDescription = hasSitemapShortcode ? "" : description;

  return (
    <article className="article page-article">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), webPageJsonLd({ title, description: schemaDescription, path, language: localeTag(locale) })]} />
      <Breadcrumbs items={breadcrumbs} />
      <h1>{title}</h1>
      {description ? <Content className="article-content wp-page-content page-article-content" html={description} shortcodes={{ Sitemap: sitemapSections }} /> : sitemapSections}
      {!hasSitemapShortcode && description ? sitemapSections : null}
    </article>
  );
}

type SitemapSectionsProps = {
  locale: Locale;
  pages: Awaited<ReturnType<typeof getPages>>;
  categories: Awaited<ReturnType<typeof getCategories>>;
  posts: Awaited<ReturnType<typeof getPosts>>;
};

function SitemapSections({ locale, pages, categories, posts }: SitemapSectionsProps) {
  return <div className="sitemap-sections">
        <section>
          <h2>{text(locale, "pages")}</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {pages.map((item) => (
              <Link href={localizedPath(locale, item.slug === "home" ? "/" : `/${item.slug}`)} key={item.id}>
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
  </div>;
}

function normalizeSitemapShortcode(content: string) {
  if (content.trim() === "-") {
    return "{{Sitemap}}";
  }

  return content.replace(/\[rank_math_html_sitemap\]/gi, "{{Sitemap}}");
}
