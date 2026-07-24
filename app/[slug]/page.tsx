import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPostModuleMetadata, PostModule } from "@/modules/Post/PostModule";
import { getCategories, getPage, getPost, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);

  if (page) {
    return getPageModuleMetadata(page);
  }

  const post = await getPost(slug).catch(() => null);
  return post ? getPostModuleMetadata(post) : {};
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);

  if (page) {
    return <PageModule page={page} />;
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

  return <PostModule post={post} posts={posts} categories={categories} archivePosts={archivePosts} />;
}
