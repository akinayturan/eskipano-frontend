import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { getCategories, getPostArchives, getPosts, getRecentPosts, seoMetadataFor } from "@/lib/api";
import { isLocale, languageAlternates, localizedCategoryContent, localizedCategoryName, localizedPath, text } from "@/lib/locale";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams?: Promise<{ page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params; if (!isLocale(locale)) return {};
  const category = (await getCategories().catch(() => [])).find((item) => item.slug === slug);
  const seo = category ? seoMetadataFor(category, locale) : undefined;
  const title = seo?.title || (category ? localizedCategoryName(category, locale) : text(locale, "categories"));
  const description = seo?.description || (category ? localizedCategoryContent(category, locale) : undefined);
  const alternates = languageAlternates(`/category/${slug}`, locale);
  return {
    title,
    description,
    alternates: {...alternates, canonical: seo?.canonicalPath || alternates.canonical},
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined
  };
}
export default async function LocalizedCategoryPage({ params, searchParams }: Props) {
  const { locale, slug } = await params; if (!isLocale(locale)) notFound();
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [posts, recentPosts, archives, categories] = await Promise.all([getPosts({ category: slug, includeContent: true }).catch(() => []), getRecentPosts(5).catch(() => []), getPostArchives(12).catch(() => []), getCategories().catch(() => [])]);
  const category = categories.find((item) => item.slug === slug); const title = category ? localizedCategoryName(category, locale) : text(locale, "categories"); const pagination = paginateItems(posts, requestedPage);
  const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: localizedPath(locale, `/category/${slug}`) }];
  const content = category ? localizedCategoryContent(category, locale) : "";
  return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, description: content, path: localizedPath(locale, `/category/${slug}`) })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{content ? <p>{content}</p> : null}</section><div className="content-with-sidebar"><div><Link className="pill" href={localizedPath(locale)}>{text(locale, "allPosts")}</Link><PostGrid posts={pagination.items} compact locale={locale} /><Pagination data={pagination} locale={locale} pathname={localizedPath(locale, `/category/${slug}`)} /></div><SiteSidebar posts={recentPosts} categories={categories} archives={archives} locale={locale} /></div></>;
}
