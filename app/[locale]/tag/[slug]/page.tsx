import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { getCategories, getPostArchives, getPosts, getRecentPosts, getTags } from "@/lib/api";
import { isLocale, languageAlternates, localizedPath, text } from "@/lib/locale";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/seo";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams?: Promise<{ page?: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale, slug } = await params; if (!isLocale(locale)) return {}; const tag = (await getTags().catch(() => [])).find((item) => item.slug === slug); return { title: tag?.name ?? text(locale, "tags"), description: tag?.description ?? undefined, robots: { index: false, follow: true }, alternates: languageAlternates(`/tag/${slug}`, locale) }; }
export default async function LocalizedTagPage({ params, searchParams }: Props) { const { locale, slug } = await params; if (!isLocale(locale)) notFound(); const requestedPage = pageFromParam((await searchParams)?.page); const [posts, recentPosts, archives, categories, tags] = await Promise.all([getPosts({ tag: slug, includeContent: true }).catch(() => []), getRecentPosts(5).catch(() => []), getPostArchives(12).catch(() => []), getCategories().catch(() => []), getTags().catch(() => [])]); const tag = tags.find((item) => item.slug === slug); const title = tag?.name ?? text(locale, "tags"); const pagination = paginateItems(posts, requestedPage); const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: localizedPath(locale, `/tag/${slug}`) }]; return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, description: tag?.description, path: localizedPath(locale, `/tag/${slug}`) })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{tag?.description ? <p>{tag.description}</p> : null}</section><div className="content-with-sidebar"><div><Link className="pill" href={localizedPath(locale)}>{text(locale, "allPosts")}</Link><PostGrid posts={pagination.items} compact locale={locale} /><Pagination data={pagination} locale={locale} pathname={localizedPath(locale, `/tag/${slug}`)} /></div><SiteSidebar posts={recentPosts} categories={categories} archives={archives} locale={locale} /></div></>; }
