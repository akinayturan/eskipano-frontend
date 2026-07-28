import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPosts } from "@/lib/api";
import { localizedCategoryName, localizedPath, text, type Locale } from "@/lib/locale";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";

export async function LocalizedHomePage({ locale, archive, page }: { locale: Exclude<Locale, "en">; archive?: string; page?: string }) {
  const [posts, categories] = await Promise.all([getPosts({includeContent: true}).catch(() => []), getCategories().catch(() => [])]);
  const visible = archive ? posts.filter((post) => post.publishedAt?.startsWith(archive)) : posts;
  const pagination = paginateItems(visible, pageFromParam(page));
  const title = archive ? archiveLabel(archive, locale) : locale === "tr" ? "Yeni Seçkiler" : "Novas Seleções";

  return <>
    <JsonLd
      data={[
        collectionPageJsonLd({ title, path: `${localizedPath(locale)}${archive ? `?archive=${archive}` : ""}` }),
        itemListJsonLd(pagination.items.map((post) => ({ name: post.titleEn || post.slug, href: localizedPath(locale, `/${post.slug}`) })))
      ]}
    />
    <Breadcrumbs items={[]} />
    <section className="masthead" aria-labelledby="home-title"><div className="masthead-copy"><div className="site-lines"><span>{locale === "tr" ? "🇹🇷 Retro, Tarih ve Nostaljik Hikayeler" : "🇵🇹 Histórias Retro, Históricas e Vintage"}</span></div><p className="tagline">{locale === "tr" ? "Geçmişin güzelliğini keşfedin" : "Explorando a beleza do passado"}</p></div></section>
    {categories.length ? <nav className="category-strip" aria-label={text(locale, "categories")}>{categories.map((category) => <Link className="pill" href={localizedPath(locale, `/category/${category.slug}`)} key={category.id}>{localizedCategoryName(category, locale)}</Link>)}</nav> : null}
    <section className="section-heading"><h1>{title}</h1></section>
    <PostGrid posts={pagination.items} locale={locale} />
    <Pagination data={pagination} locale={locale} pathname={localizedPath(locale)} searchParams={{ archive }} />
  </>;
}

function archiveLabel(archive: string, locale: "tr" | "pt") {
  const [year, month] = archive.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}
