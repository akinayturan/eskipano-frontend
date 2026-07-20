import { Breadcrumbs } from "@/components/Breadcrumbs";
import { contentParts, primaryTitle, titleParts, type Page } from "@/lib/api";
import { breadcrumbJsonLd, JsonLd, webPageJsonLd } from "@/lib/seo";

type Props = {
  page: Page;
  fallbackTitle: string;
};

export function PageArticle({ page, fallbackTitle }: Props) {
  const titles = titleParts(page);
  const contents = contentParts(page);
  const title = primaryTitle(page) || fallbackTitle;
  const hasSplitContent = Boolean(contents.tr || contents.en || contents.pt);
  const rawContent = normalizeInternalLinks(page.content);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: `/${page.slug}` }
  ];

  return (
    <article className="article page-article">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), webPageJsonLd({ title, description: page.seoDescription || page.excerpt, path: `/${page.slug}` })]} />
      <Breadcrumbs items={breadcrumbs} />
      <p className="page-kicker">EN / TR / PT</p>
      <h1>{title}</h1>
      <div className="article-title-translations" aria-label="Diğer dillerde sayfa başlıkları">
        {titles.tr ? <p>🇹🇷 {titles.tr}</p> : null}
        {titles.pt ? <p>🇵🇹 {titles.pt}</p> : null}
      </div>

      {hasSplitContent ? (
        <div className="article-languages">
          {contents.en ? (
            <section className="language-section" lang="en">
              <div className="language-heading">
                <h2>🇬🇧 English</h2>
              </div>
              <div className="article-content wp-page-content" dangerouslySetInnerHTML={{ __html: normalizeInternalLinks(contents.en) }} />
            </section>
          ) : null}
          {contents.tr ? (
            <section className="language-section" lang="tr">
              <div className="language-heading">
                <h2>🇹🇷 Türkçe</h2>
              </div>
              <div className="article-content wp-page-content" dangerouslySetInnerHTML={{ __html: normalizeInternalLinks(contents.tr) }} />
            </section>
          ) : null}
          {contents.pt ? (
            <section className="language-section" lang="pt-BR">
              <div className="language-heading">
                <h2>🇵🇹 Português (Brasil)</h2>
              </div>
              <div className="article-content wp-page-content" dangerouslySetInnerHTML={{ __html: normalizeInternalLinks(contents.pt) }} />
            </section>
          ) : null}
        </div>
      ) : (
        <div className="article-content wp-page-content" dangerouslySetInnerHTML={{ __html: rawContent }} />
      )}
    </article>
  );
}

export function normalizeInternalLinks(html: string) {
  return html
    .replaceAll("https://eskipano.com/", "/")
    .replaceAll("http://eskipano.com/", "/");
}
