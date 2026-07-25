import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SiteSidebar } from "@/components/SiteSidebar";
import { categoryName, contentParts, mediaUrl, plainText, primaryTitle, subtitleParts, titleParts, type Category, type Post } from "@/lib/api";
import { blogPostingJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/seo";

export function buildPostMetadata(post: Post): Metadata {
  const title = post.seoTitle || primaryTitle(post);
  const content = contentParts(post);
  const description = post.seoDescription || (content.en ? plainText(content.en, 155) : content.tr ? plainText(content.tr, 155) : undefined);
  const image = post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/${post.slug}`
    },
    openGraph: {
      title,
      description,
      url: `/${post.slug}`,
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

export function PostArticle({ post, posts, categories, archivePosts }: { post: Post; posts: Post[]; categories: Category[]; archivePosts?: Post[] }) {
  const titles = titleParts(post);
  const contents = contentParts(post);
  const subtitles = subtitleParts(post);
  const title = primaryTitle(post);
  const category = post.categories[0];
  const breadcrumbs = [
    { name: "Home", href: "/" },
    ...(category ? [{ name: categoryName(category), href: `/category/${category.slug}` }] : []),
    { name: title, href: `/${post.slug}` }
  ];
  const description = post.seoDescription || plainText(contents.en || contents.tr || contents.pt || "", 180);
  const image = post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : null;
  const navigationPosts = archivePosts?.length ? archivePosts : posts;

  return (
    <div className="content-with-sidebar">
      <article className="article">
        <JsonLd
          data={[
            breadcrumbJsonLd(breadcrumbs),
            blogPostingJsonLd({
              title,
              description,
              path: `/${post.slug}`,
              image,
              datePublished: post.publishedAt,
              keywords: post.tags.map((tag) => tag.name),
              articleBody: plainText([contents.en, contents.tr, contents.pt].filter(Boolean).join(" "), 5000)
            })
          ]}
        />
        <Breadcrumbs items={breadcrumbs} />
        <h1>{title}</h1>
        <div className="article-title-translations" aria-label="Diğer dillerde başlıklar">
          {titles.tr ? <p>🇹🇷 | {titles.tr}</p> : null}
          {titles.pt ? <p>🇵🇹 | {titles.pt}</p> : null}
        </div>
        {post.featuredImage?.publicUrl ? (
          <Image
            className="article-cover"
            src={mediaUrl(post.featuredImage.publicUrl)}
            alt={post.featuredImage.altText ?? primaryTitle(post)}
            width={1200}
            height={750}
            sizes="(max-width: 980px) calc(100vw - 32px), 860px"
            priority
          />
        ) : null}
        {post.publishedAt ? <p className="article-meta">{formatPostedDate(post.publishedAt)}</p> : null}
        <LanguageContent post={post} contents={contents} subtitles={subtitles} />
        <ArticleTags tags={post.tags} />
        <AdjacentPosts currentPost={post} posts={navigationPosts} />
      </article>
      <SiteSidebar posts={posts} categories={categories} archivePosts={archivePosts} />
    </div>
  );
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

function LanguageContent({
  post,
  contents,
  subtitles
}: {
  post: Post;
  contents: ReturnType<typeof contentParts>;
  subtitles: ReturnType<typeof subtitleParts>;
}) {
  const sections = [
    { key: "en", label: "🇬🇧", subtitle: subtitles.en, html: contents.en },
    { key: "tr", label: "🇹🇷", subtitle: subtitles.tr, html: contents.tr },
    { key: "pt", label: "🇵🇹", subtitle: subtitles.pt, html: contents.pt }
  ].filter((section) => section.html);
  return (
    <div className="article-languages">
      {sections.map((section) => (
        <section className="language-section" id={section.key} key={section.key} lang={section.key === "pt" ? "pt-BR" : section.key}>
          {section.subtitle ? (
            <h2 className="language-heading">
              <span>{section.label}</span> {section.subtitle}
            </h2>
          ) : (
            <h2 className="language-heading language-heading-label-only">{section.label}</h2>
          )}
          <div className="article-content post-article-content" dangerouslySetInnerHTML={{ __html: normalizeArticleHeadings(section.html) }} />
        </section>
      ))}
    </div>
  );
}

function AdjacentPosts({ currentPost, posts }: { currentPost: Post; posts: Post[] }) {
  const ordered = posts
    .filter((item) => item.id !== currentPost.id)
    .sort((a, b) => a.id - b.id);
  const previous = [...ordered].reverse().find((item) => item.id < currentPost.id);
  const next = ordered.find((item) => item.id > currentPost.id);

  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="adjacent-posts" aria-label="Önceki ve sonraki yazılar">
      {previous ? (
        <Link className="adjacent-post adjacent-post-previous" href={`/${previous.slug}`}>
          <span>Previous | Önceki | Anterior</span>
          <strong>{primaryTitle(previous)}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link className="adjacent-post adjacent-post-next" href={`/${next.slug}`}>
          <span>Next | Sonraki | Próximo</span>
          <strong>{primaryTitle(next)}</strong>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

function ArticleTags({ tags }: { tags: Post["tags"] }) {
  if (!tags.length) {
    return null;
  }

  return (
    <section className="article-tags" aria-labelledby="article-tags-title">
      <h2 id="article-tags-title">Tags | Etiketler | Tags</h2>
      <div className="tag-list">
        {tags.map((tag) => (
          <Link href={`/search?q=${encodeURIComponent(tag.name)}`} key={tag.id}>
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
