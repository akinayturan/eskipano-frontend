import { Breadcrumbs } from "@/components/Breadcrumbs";
import { type Page } from "@/lib/api";
import { localizedContent, localizedPath, localizedTitle, text, type Locale } from "@/lib/locale";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/seo";

type Props = {
  page: Page;
  fallbackTitle: string;
  locale?: Locale;
};

export function PageArticle({ page, fallbackTitle, locale = "en" }: Props) {
  const title = localizedTitle(page, locale) || fallbackTitle;
  const content = localizedContent(page, locale);
  const rawContent = normalizePageContent(page.content);
  const breadcrumbs = [
    { name: text(locale, "home"), href: localizedPath(locale) },
    { name: title, href: localizedPath(locale, `/${page.slug}`) }
  ];

  return (
    <article className="article page-article">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), webPageJsonLd({ title, description: page.seoDescription || page.excerpt, path: localizedPath(locale, `/${page.slug}`) })]} />
      <Breadcrumbs items={breadcrumbs} />
      <h1>{title}</h1>

      {content ? (
        <div className="article-languages">
          <section className="language-section" lang={locale === "pt" ? "pt-BR" : locale}>
            <div className="article-content wp-page-content page-article-content" dangerouslySetInnerHTML={{ __html: normalizePageContent(content) }} />
          </section>
        </div>
      ) : (
        <div className="article-content wp-page-content page-article-content" dangerouslySetInnerHTML={{ __html: rawContent }} />
      )}
    </article>
  );
}

export function normalizeInternalLinks(html: string) {
  return html
    .replaceAll("https://eskipano.com/", "/")
    .replaceAll("http://eskipano.com/", "/");
}

function normalizePageContent(html: string) {
  return normalizeInternalLinks(html)
    .replace(/\sstyle=(["']).*?\1/gi, "")
    .replace(/\sbgcolor=(["']).*?\1/gi, "")
    .replace(/\scolor=(["']).*?\1/gi, "");
}
