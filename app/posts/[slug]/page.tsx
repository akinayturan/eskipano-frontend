import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteSidebar } from "@/components/SiteSidebar";
import { contentParts, getPost, mediaUrl, plainText, primaryTitle, subtitleParts, titleParts, type Post } from "@/lib/api";
import { getCategories, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPost(slug);
    const title = post.seoTitle || primaryTitle(post);
    const content = contentParts(post);
    const description = post.seoDescription || post.excerpt || (content.en ? plainText(content.en, 155) : content.tr ? plainText(content.tr, 155) : undefined);
    const image = post.featuredImage?.publicUrl ? mediaUrl(post.featuredImage.publicUrl) : undefined;

    return {
      title,
      description,
      alternates: post.canonicalUrl ? { canonical: post.canonicalUrl } : undefined,
      robots: post.noIndex ? { index: false, follow: false } : undefined,
      openGraph: {
        title,
        description,
        type: "article",
        publishedTime: post.publishedAt ?? undefined,
        images: image ? [{ url: image, alt: post.featuredImage?.altText ?? primaryTitle(post) }] : undefined
      }
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  let post;
  const [posts, categories] = await Promise.all([
    getPosts({ take: 12 }).catch(() => []),
    getCategories().catch(() => [])
  ]);

  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  const titles = titleParts(post);
  const contents = contentParts(post);
  const subtitles = subtitleParts(post);

  return (
    <div className="content-with-sidebar">
      <article className="article">
        <h1>{primaryTitle(post)}</h1>
        <div className="article-title-translations" aria-label="Diğer dillerde başlıklar">
          {titles.tr ? <p>🇹🇷 {titles.tr}</p> : null}
          {titles.pt ? <p>🇵🇹 {titles.pt}</p> : null}
        </div>
        {post.excerpt ? <p className="article-excerpt">{post.excerpt}</p> : null}
        {post.featuredImage?.publicUrl ? (
          <Image
            className="article-cover"
            src={mediaUrl(post.featuredImage.publicUrl)}
            alt={post.featuredImage.altText ?? primaryTitle(post)}
            width={1200}
            height={750}
            priority
            unoptimized
          />
        ) : null}
        {post.publishedAt ? <p className="article-meta">{formatPostedDate(post.publishedAt)}</p> : null}
        <LanguageContent post={post} contents={contents} subtitles={subtitles} />
      </article>
      <SiteSidebar posts={posts} categories={categories} />
    </div>
  );
}

function formatPostedDate(value: string) {
  const date = new Date(value);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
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

  if (sections.length === 0) {
    return <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content }} />;
  }

  return (
    <div className="article-languages">
      {sections.map((section) => (
        <section className="language-section" id={section.key} key={section.key} lang={section.key === "pt" ? "pt-BR" : section.key}>
          <div className="language-heading">
            <h2>{section.label}</h2>
            {section.subtitle ? <h3>{section.subtitle}</h3> : null}
          </div>
          <div className="article-content" dangerouslySetInnerHTML={{ __html: section.html }} />
        </section>
      ))}
    </div>
  );
}
