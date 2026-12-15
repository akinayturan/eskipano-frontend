import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SiteSidebar } from "@/components/SiteSidebar";
import { contentParts, mediaUrl, plainText, primaryTitle, seoMetadataFor, type AdjacentPosts, type Category, type Post, type PostArchive } from "@/lib/api";
import { openGraphLocales, languageAlternates, localeTag, localizedCategoryName, localizedContent, localizedPath, localizedSubtitle, localizedTitle, text, type Locale } from "@/lib/locale";
import { blogPostingJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo";

export function buildPostMetadata(post: Post, locale: Locale = "en"): Metadata {
  const seo = seoMetadataFor(post, locale);
  const title = seo?.title || localizedTitle(post, locale);
  const content = localizedContent(post, locale);
  const description = seo?.description || plainText(content, 155);
  const seoImage = seo?.imageMediaFile?.publicUrl;
  const image = seoImage ? mediaUrl(seoImage) : post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : undefined;
  const path = localizedPath(locale, `/${post.slug}`);
  const alternates = languageAlternates(`/${post.slug}`, locale);

  return {
    title,
    description,
    alternates: {
      ...alternates,
      canonical: seo?.canonicalPath || alternates.canonical
    },
    robots: robotsMetadata(seo?.robots),
    openGraph: {
      locale: openGraphLocales[locale],
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== openGraphLocales[locale]),
      title,
      description,
      url: seo?.canonicalPath || path,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      images: image ? [{ url: image, alt: post.featuredImage?.altText ?? primaryTitle(post) }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: post.featuredImage?.altText ?? primaryTitle(post) }] : undefined
    }
  };
}

export function PostArticle({ post, posts, categories, adjacent, archives, locale = "en" }: { post: Post; posts: Post[]; categories: Category[]; adjacent?: AdjacentPosts | null; archives?: PostArchive[]; locale?: Locale }) {
  const content = localizedContent(post, locale);
  const subtitle = localizedSubtitle(post, locale);
  const title = localizedTitle(post, locale);
  const category = post.categories[0];
  const breadcrumbs = [
    { name: text(locale, "home"), href: localizedPath(locale) },
    ...(category ? [{ name: localizedCategoryName(category, locale), href: localizedPath(locale, `/category/${category.slug}`) }] : []),
    { name: title, href: localizedPath(locale, `/${post.slug}`) }
  ];
  const description = seoMetadataFor(post, locale)?.description || plainText(content, 180);
  const image = post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : null;

  return (
    <div className="content-with-sidebar">
      <article className="article">
        <JsonLd
          data={[
            breadcrumbJsonLd(breadcrumbs),
            blogPostingJsonLd({
              title,
              description,
              path: localizedPath(locale, `/${post.slug}`),
              image,
              datePublished: post.publishedAt,
              keywords: post.tags.map((tag) => tag.name),
              articleBody: plainText(content, 5000),
              language: localeTag(locale)
            })
          ]}
        />
        <Breadcrumbs items={breadcrumbs} />
        <h1>{title}</h1>
        {post.featuredImage?.publicUrl ? (
          <Image
            className="article-cover"
            src={mediaUrl(post.featuredImage.publicUrl)}
            alt={post.featuredImage.altText ?? primaryTitle(post)}
            width={1200}
            height={750}
            sizes="(max-width: 980px) calc(100vw - 32px), 860px"
            quality={82}
            priority
          />
        ) : null}
        {post.publishedAt ? <p className="article-meta">{formatPostedDate(post.publishedAt)}</p> : null}
        <LanguageContent content={content} subtitle={subtitle} locale={locale} />
        <ArticleTags tags={post.tags} locale={locale} />
        <AdjacentPosts adjacent={adjacent} locale={locale} />
      </article>
      <SiteSidebar posts={posts} categories={categories} archives={archives} locale={locale} />
    </div>
  );
}

function robotsMetadata(robots?: string | null): Metadata["robots"] {
  if (!robots) {
    return undefined;
  }

  return {
    index: !robots.startsWith("noindex"),
    follow: !robots.endsWith("nofollow")
  };
}

function formatPostedDate(value: string) {
  const date = new Date(value);
  const datePart = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC"
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC"
  }).format(date);

  return `${datePart} | ${timePart} UTC`;
}

function LanguageContent({ content, subtitle, locale }: { content: string; subtitle: string; locale: Locale }) {
  const flags: Record<Locale, string> = { en: "🇬🇧", tr: "🇹🇷", pt: "🇵🇹" };
  return (
    <div className="article-languages">
      <section className="language-section" lang={locale === "pt" ? "pt-PT" : locale}>
        {subtitle ? <h2 className="language-heading"><span>{flags[locale]}</span> {subtitle}</h2> : null}
        <div className="article-content post-article-content" dangerouslySetInnerHTML={{ __html: normalizeArticleHeadings(content) }} />
      </section>
    </div>
  );
}

function AdjacentPosts({ adjacent, locale }: { adjacent?: AdjacentPosts | null; locale: Locale }) {
  const previous = adjacent?.previous;
  const next = adjacent?.next;

  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="adjacent-posts" aria-label={`${text(locale, "previous")} / ${text(locale, "next")}`}>
      {previous ? (
        <Link className="adjacent-post adjacent-post-previous" href={localizedPath(locale, `/${previous.slug}`)}>
          <span>{text(locale, "previous")}</span>
          <strong>{localizedTitle(previous, locale)}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link className="adjacent-post adjacent-post-next" href={localizedPath(locale, `/${next.slug}`)}>
          <span>{text(locale, "next")}</span>
          <strong>{localizedTitle(next, locale)}</strong>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

function ArticleTags({ tags, locale }: { tags: Post["tags"]; locale: Locale }) {
  if (!tags.length) {
    return null;
  }

  return (
    <section className="article-tags" aria-labelledby="article-tags-title">
      <h2 id="article-tags-title">{text(locale, "tags")}</h2>
      <div className="tag-list">
        {tags.map((tag) => (
          <Link href={localizedPath(locale, `/tag/${tag.slug}`)} key={tag.id}>
            {tag.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

function normalizeArticleHeadings(html: string) {
  return html
    .replace(/<h2(\s[^>]*)?>/gi, "<h3$1>")
    .replace(/<\/h2>/gi, "</h3>");
}
