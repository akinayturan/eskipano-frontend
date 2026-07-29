import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPostModuleMetadata, PostModule } from "@/modules/Post/PostModule";
import { getAdjacentPosts, getCategories, getPage, getPost, getPostArchives, getRecentPosts } from "@/lib/api";
import { isLocale } from "@/lib/locale";
import { SitemapPage } from "@/components/SitemapPage";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  if (!isLocale(requestedLocale)) {
    return {};
  }

  const page = await getPage(slug).catch(() => null);
  if (page) {
    return getPageModuleMetadata(page, requestedLocale);
  }

  const post = await getPost(slug).catch(() => null);
  return post ? getPostModuleMetadata(post, requestedLocale) : {};
}

export default async function LocalizedSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  if (slug === "home") {
    redirect(locale === "en" ? "/" : `/${locale}`);
  }

  if (slug === "sitemap") {
    return <SitemapPage locale={locale} />;
  }

  const page = await getPage(slug).catch(() => null);
  if (page) {
    return <PageModule page={page} locale={locale} />;
  }

  const [post, posts, adjacent, archives, categories] = await Promise.all([
    getPost(slug).catch(() => null),
    getRecentPosts(12).catch(() => []),
    getAdjacentPosts(slug).catch(() => null),
    getPostArchives(12).catch(() => []),
    getCategories().catch(() => [])
  ]);

  if (!post) {
    notFound();
  }

  return <PostModule post={post} posts={posts} categories={categories} adjacent={adjacent} archives={archives} locale={locale} />;
}
