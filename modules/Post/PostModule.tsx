import type { Metadata } from "next";
import { buildPostMetadata, PostArticle } from "@/components/PostArticle";
import type { Category, Post } from "@/lib/api";

export function getPostModuleMetadata(post: Post): Metadata {
  return buildPostMetadata(post);
}

export function PostModule({
  post,
  posts,
  categories,
  archivePosts
}: {
  post: Post;
  posts: Post[];
  categories: Category[];
  archivePosts?: Post[];
}) {
  return <PostArticle post={post} posts={posts} categories={categories} archivePosts={archivePosts} />;
}
