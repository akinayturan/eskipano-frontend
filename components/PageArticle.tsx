import { contentParts, primaryTitle, titleParts, type Page } from "@/lib/api";

type Props = {
  page: Page;
  fallbackTitle: string;
};

export function PageArticle({ page, fallbackTitle }: Props) {
  const titles = titleParts(page);
  const contents = contentParts(page);
  const hasSplitContent = Boolean(contents.tr || contents.en || contents.pt);
  const rawContent = normalizeInternalLinks(page.content);

  return (
    <article className="article page-article">
      <p className="page-kicker">TR / EN / PT</p>
      <h1>{primaryTitle(page) || fallbackTitle}</h1>
      <div className="article-title-translations" aria-label="Diğer dillerde sayfa başlıkları">
        {titles.en ? <p>🇬🇧 {titles.en}</p> : null}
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
