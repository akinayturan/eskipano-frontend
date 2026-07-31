import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { getCategories, getDefaultWebsite, getPostArchives, getPostPage, getRecentPosts, mediaUrl, seoMetadataFor } from "@/lib/api";
import { isLocale, languageAlternates, localeTag, localizedCategoryContent, localizedCategoryName, localizedPath, text } from "@/lib/locale";
import { pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams?: Promise<{ page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params; if (!isLocale(locale)) return {};
  const [categories, website] = await Promise.all([getCategories().catch(() => []), getDefaultWebsite().catch(() => null)]);
  const category = categories.find((item) => item.slug === slug);
  const seo = category ? seoMetadataFor(category, locale) : undefined;
  const title = seo?.title || (category ? localizedCategoryName(category, locale) : text(locale, "categories"));
  const description = seo?.description || (category ? localizedCategoryContent(category, locale) : undefined);
  const alternates = languageAlternates(`/category/${slug}`, locale);
  const socialImage = category?.featuredImage?.publicUrl
    || website?.defaultSocialImageMediaFile?.publicUrl
    || "/uploads/2026/02/Screenshot-2026-02-24-at-18.19.01.png";
  const socialImageUrl = mediaUrl(socialImage);
  return {
    title,
    description,
    alternates: {...alternates, canonical: seo?.canonicalPath || alternates.canonical},
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined,
    openGraph: { title, description, type: "website", url: localizedPath(locale, `/category/${slug}`), images: [{ url: socialImageUrl, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: socialImageUrl, alt: title }] }
  };
}
export default async function LocalizedCategoryPage({ params, searchParams }: Props) {
  const { locale, slug } = await params; if (!isLocale(locale)) notFound();
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [postPage, recentPosts, archives, categories] = await Promise.all([getPostPage({ category: slug, page: requestedPage, itemPerPage: 15, languageCode: locale }).catch(() => ({ currentPage: requestedPage, pageCount: 0, itemCount: 0, data: [] })), getRecentPosts(5).catch(() => []), getPostArchives(12).catch(() => []), getCategories().catch(() => [])]);
  const category = categories.find((item) => item.slug === slug); const title = category ? localizedCategoryName(category, locale) : text(locale, "categories");
  const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: localizedPath(locale, `/category/${slug}`) }];
  const content = category ? localizedCategoryContent(category, locale) : "";
  return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, description: content, path: localizedPath(locale, `/category/${slug}`), language: localeTag(locale) })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{content ? <p>{content}</p> : null}</section><div className="content-with-sidebar"><div><Link className="pill" href={localizedPath(locale)}>{text(locale, "allPosts")}</Link><PostGrid posts={postPage.data} compact locale={locale} /><Pagination data={postPage} itemPerPage={15} locale={locale} pathname={localizedPath(locale, `/category/${slug}`)} /></div><SiteSidebar posts={recentPosts} categories={categories} archives={archives} locale={locale} /></div></>;
}
