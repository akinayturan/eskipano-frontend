import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPost(slug);
    const title = post.seoTitle || post.title;
    const description = post.seoDescription || post.excerpt || undefined;
    const image = post.featuredImage?.publicUrl;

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
        images: image ? [{ url: image, alt: post.featuredImage?.altText ?? post.title }] : undefined
      }
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  let post;

  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  return (
    <article className="article">
      <p className="article-meta">
        {post.publishedAt ? new Intl.DateTimeFormat("tr-TR", { dateStyle: "long" }).format(new Date(post.publishedAt)) : null}
      </p>
      <h1>{post.title}</h1>
      {post.excerpt ? <p className="article-excerpt">{post.excerpt}</p> : null}
      {post.featuredImage?.publicUrl ? (
        <Image
          className="article-cover"
          src={post.featuredImage.publicUrl}
          alt={post.featuredImage.altText ?? post.title}
          width={1200}
          height={750}
          priority
        />
      ) : null}
      <div className="article-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
