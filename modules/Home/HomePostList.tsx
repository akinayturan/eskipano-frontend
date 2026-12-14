import Image from "next/image";
import Link from "next/link";
import { mediaUrl, plainText, seoMetadataFor, type Post } from "@/lib/api";
import { localeTag, localizedCategoryName, localizedContent, localizedPath, localizedSubtitle, localizedTitle, text, type Locale } from "@/lib/locale";

const readArticle: Record<Locale, string> = {
  en: "Read article",
  tr: "Yazıyı oku",
  pt: "Ler artigo"
};

export function HomePostList({ posts, locale }: { posts: Post[]; locale: Locale }) {
  if (!posts.length) {
    return <p className="empty-state">{text(locale, "noPosts")}</p>;
  }

  const formatDate = new Intl.DateTimeFormat(localeTag(locale), { dateStyle: "medium", timeZone: "UTC" });

  return (
    <ul className="home-post-list" role="list" aria-label={text(locale, "posts")}>
      {posts.map((post) => {
        const title = localizedTitle(post, locale) || post.slug;
        const category = post.categories?.[0];
        const published = post.publishedAt ? new Date(post.publishedAt) : null;
        const date = published && Number.isFinite(published.getTime()) ? published : null;
        const summary = seoMetadataFor(post, locale)?.description || localizedSubtitle(post, locale) || localizedContent(post, locale);

        return (
          <li key={post.id}>
            <article>
              <Link className="home-post-row" href={localizedPath(locale, `/${post.slug}`)} aria-label={title}>
                <div className="home-post-heading">
                  <h2>{title}</h2>
                  {category || date ? (
                    <div className="home-post-meta">
                      {category ? <span>{localizedCategoryName(category, locale)}</span> : null}
                      {category && date ? <span aria-hidden="true">·</span> : null}
                      {date ? <time dateTime={date.toISOString()}>{formatDate.format(date)}</time> : null}
                    </div>
                  ) : null}
                </div>
                <div className="home-post-description">
                  {summary ? <p>{plainText(summary, 180)}</p> : null}
                  <span className="home-post-read">{readArticle[locale]} <span aria-hidden="true">→</span></span>
                </div>
                {post.featuredImage?.publicUrl ? (
                  <Image
                    className="home-post-image"
                    src={mediaUrl(post.featuredImage.publicUrl)}
                    alt={post.featuredImage.altText ?? ""}
                    width={480}
                    height={300}
                    sizes="(max-width: 520px) 100px, (max-width: 720px) 150px, 220px"
                    quality={78}
                  />
                ) : null}
              </Link>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
