import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { getCategories, getPostArchives, getPostPage, getRecentPosts, getTags } from "@/lib/api";
import { isLocale, languageAlternates, localeTag, localizedPath, text } from "@/lib/locale";
import { pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/seo";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams?: Promise<{ page?: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale, slug } = await params; if (!isLocale(locale)) return {}; const tag = (await getTags().catch(() => [])).find((item) => item.slug === slug); return { title: tag?.name ?? text(locale, "tags"), description: tag?.description ?? undefined, robots: { index: false, follow: true }, alternates: languageAlternates(`/tag/${slug}`, locale) }; }
export default async function LocalizedTagPage({ params, searchParams }: Props) { const { locale, slug } = await params; if (!isLocale(locale)) notFound(); const requestedPage = pageFromParam((await searchParams)?.page); const [postPage, recentPosts, archives, categories, tags] = await Promise.all([getPostPage({ tag: slug, page: requestedPage, itemPerPage: 15, languageCode: locale }).catch(() => ({ currentPage: requestedPage, pageCount: 0, itemCount: 0, data: [] })), getRecentPosts(5).catch(() => []), getPostArchives(12).catch(() => []), getCategories().catch(() => []), getTags().catch(() => [])]); const tag = tags.find((item) => item.slug === slug); const title = tag?.name ?? text(locale, "tags"); const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: localizedPath(locale, `/tag/${slug}`) }]; return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, description: tag?.description, path: localizedPath(locale, `/tag/${slug}`), language: localeTag(locale) })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{tag?.description ? <p>{tag.description}</p> : null}</section><div className="content-with-sidebar"><div><Link className="pill" href={localizedPath(locale)}>{text(locale, "allPosts")}</Link><PostGrid posts={postPage.data} compact locale={locale} /><Pagination data={postPage} itemPerPage={15} locale={locale} pathname={localizedPath(locale, `/tag/${slug}`)} /></div><SiteSidebar posts={recentPosts} categories={categories} archives={archives} locale={locale} /></div></>; }
