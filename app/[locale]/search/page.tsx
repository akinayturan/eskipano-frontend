import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { getPosts, plainText } from "@/lib/api";
import { isLocale, languageAlternates, localizedContent, localizedPath, localizedTitle, text } from "@/lib/locale";
import { paginateItems, pageFromParam } from "@/lib/pagination";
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
  const query = q.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : locale === "pt" ? "pt-BR" : "en-US");
  const posts = await getPosts({ includeContent: true }).catch(() => []);
  const results = query ? posts.filter((post) => `${localizedTitle(post, locale)} ${plainText(localizedContent(post, locale), 800)}`.toLocaleLowerCase(locale === "tr" ? "tr-TR" : locale === "pt" ? "pt-BR" : "en-US").includes(query)) : [];
  const pagination = paginateItems(results, pageFromParam(page));
  const title = text(locale, "search");
  const path = localizedPath(locale, "/search");
  const breadcrumbs = [{ name: text(locale, "home"), href: localizedPath(locale) }, { name: title, href: q ? `${path}?q=${encodeURIComponent(q)}` : path }];
  return <><JsonLd data={[breadcrumbJsonLd(breadcrumbs), collectionPageJsonLd({ title, path })]} /><Breadcrumbs items={breadcrumbs} /><section className="section-heading"><h1>{title}</h1>{query ? <p>{results.length} {locale === "tr" ? "sonuç" : locale === "pt" ? "resultados" : "results"}</p> : null}</section><form className="search-form search-form-wide" action={path}><input aria-label={title} defaultValue={q} name="q" placeholder={text(locale, "searchPlaceholder")} type="search" /><button type="submit">{title}</button></form><PostGrid posts={pagination.items} locale={locale} emptyMessage={query ? text(locale, "noPosts") : text(locale, "searchPlaceholder")} /><Pagination data={pagination} locale={locale} pathname={path} searchParams={{ q }} /></>;
}
