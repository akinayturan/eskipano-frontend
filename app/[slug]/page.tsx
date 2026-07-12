import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageArticle } from "@/components/PageArticle";
import { buildPostMetadata, PostArticle } from "@/components/PostArticle";
import { getCategories, getPage, getPost, getPosts, plainText, primaryTitle, type Page, type Post } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);

  if (page) {
    return buildPageMetadata(page);
  }

  const post = await getPost(slug).catch(() => null);
  return post ? buildPostMetadata(post) : {};
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);

  if (page) {
    return <PageArticle page={page} fallbackTitle={primaryTitle(page)} />;
  }

  const [post, posts, archivePosts, categories] = await Promise.all([
    getPost(slug).catch(() => null),
    getPosts({ take: 12 }).catch(() => []),
    getPosts().catch(() => []),
    getCategories().catch(() => [])
  ]);

  if (!post) {
    notFound();
  }

  return <PostArticle post={post} posts={posts} categories={categories} archivePosts={archivePosts} />;
}

function buildPageMetadata(page: Page): Metadata {
  const title = page.seoTitle || primaryTitle(page);
  const description = page.seoDescription || page.excerpt || plainText(page.content, 155);

  return {
    title,
    description,
    alternates: page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined,
    robots: page.noIndex ? { index: false, follow: false } : undefined
  };
}
