import type { Metadata } from "next";
import { buildPostMetadata, PostArticle } from "@/components/PostArticle";
import type { AdjacentPosts, Category, Post, PostArchive } from "@/lib/api";
import type { Locale } from "@/lib/locale";

export function getPostModuleMetadata(post: Post, locale: Locale = "en"): Metadata {
  return buildPostMetadata(post, locale);
}

export function PostModule({
  post,
  posts,
  categories,
  adjacent,
  archives,
  locale = "en"
}: {
  post: Post;
  posts: Post[];
  categories: Category[];
  adjacent?: AdjacentPosts | null;
  archives?: PostArchive[];
  locale?: Locale;
}) {
  return <PostArticle post={post} posts={posts} categories={categories} adjacent={adjacent} archives={archives} locale={locale} />;
}
