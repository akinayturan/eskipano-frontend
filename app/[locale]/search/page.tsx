import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { searchPosts } from "@/lib/api";
import { isLocale, languageAlternates, localeTag, localizedPath, text } from "@/lib/locale";
import { pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, JsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ q?: string; page?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: text(locale, "search"), robots: { index: false, follow: true }, alternates: languageAlternates("/search", locale) } : {};
}

export default async function LocalizedSearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { q = "", page } = await searchParams;
  const query = q.trim();
  const requestedPage = pageFromParam(page);
  const resultPage = await searchPosts({ query, languageCode: locale, page: requestedPage, itemPerPage: 15 }).catch(() => ({ currentPage: requestedPage, pageCount: 0, itemCount: 0, data: [] }));
  const title = text(locale, "search");
  const path = localizedPath(locale, "/search");
  const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: q ? `${path}?q=${encodeURIComponent(q)}` : path }];
  return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, path, language: localeTag(locale) })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{query ? <p>{resultPage.itemCount} {locale === "tr" ? "sonuç" : locale === "pt" ? "resultados" : "results"}</p> : null}</section><form className="search-form search-form-wide" action={path}><input aria-label={title} defaultValue={q} name="q" placeholder={text(locale, "searchPlaceholder")} type="search" /><button type="submit">{title}</button></form><PostGrid posts={resultPage.data} locale={locale} emptyMessage={query ? text(locale, "noPosts") : text(locale, "searchPlaceholder")} /><Pagination data={resultPage} itemPerPage={15} locale={locale} pathname={path} searchParams={{ q }} /></>;
}
