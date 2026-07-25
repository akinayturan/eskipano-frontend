import type { Metadata } from "next";
import { buildPostMetadata, PostArticle } from "@/components/PostArticle";
import type { AdjacentPosts, Category, Post, PostArchive } from "@/lib/api";

export function getPostModuleMetadata(post: Post): Metadata {
  return buildPostMetadata(post);
}

export function PostModule({
  post,
  posts,
  categories,
  adjacent,
  archives
}: {
  post: Post;
  posts: Post[];
  categories: Category[];
  adjacent?: AdjacentPosts | null;
  archives?: PostArchive[];
}) {
  return <PostArticle post={post} posts={posts} categories={categories} adjacent={adjacent} archives={archives} />;
}
