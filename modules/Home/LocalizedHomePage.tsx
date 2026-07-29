import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Content, hasShortcode } from "@/components/Content";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPage, getPosts, plainText, seoMetadataFor } from "@/lib/api";
import { languageAlternates, localizedCategoryName, localizedContent, localizedPath, localizedTitle, text, type Locale } from "@/lib/locale";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";

const fallbackMetadata: Record<Locale, {title: string; description: string}> = {
  en: {title: "Retro, History & Vintage Stories", description: "Eski Pano publishes retro, history, and vintage stories in English, Turkish, and Brazilian Portuguese."},
  tr: {title: "Retro, Tarih ve Nostaljik Hikayeler", description: "Eski Pano geçmişin güzelliğini retro, tarih ve nostaljik hikayelerle keşfeder."},
  pt: {title: "Histórias Retro, Históricas e Vintage", description: "O Eski Pano explora a beleza do passado com histórias retrô, históricas e vintage."}
};

export async function getHomePageMetadata(locale: Locale): Promise<Metadata> {
  const page = await getPage("home").catch(() => null);
  const fallback = fallbackMetadata[locale];
  const seo = page ? seoMetadataFor(page, locale) : null;
  const content = page ? localizedContent(page, locale).replace(/\{\{[^}]+\}\}/g, "") : "";
  const alternates = languageAlternates("/", locale);

  return {
    title: seo?.title || (page ? localizedTitle(page, locale) : fallback.title),
    description: seo?.description || plainText(content, 155) || fallback.description,
    alternates: {...alternates, canonical: seo?.canonicalPath || alternates.canonical},
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined
  };
}

export async function LocalizedHomePage({ locale, archive, page }: { locale: Locale; archive?: string; page?: string }) {
  const [homePage, posts, categories] = await Promise.all([
    getPage("home").catch(() => null),
    getPosts({includeContent: locale !== "en"}).catch(() => []),
    getCategories().catch(() => [])
  ]);
  const visible = archive ? posts.filter((post) => post.publishedAt?.startsWith(archive)) : posts;
  const pagination = paginateItems(visible, pageFromParam(page));
  const title = archive ? archiveLabel(archive, locale) : locale === "tr" ? "Yeni Seçkiler" : locale === "pt" ? "Novas Seleções" : "New Selections";
  const managedContent = homePage ? localizedContent(homePage, locale) : "";
  const template = managedContent || '{{home_header}}\n{{categories}}\n{{articles limit="-1"}}';
  const homeHeader = <HomeHeader locale={locale} title={homePage ? localizedTitle(homePage, locale) : fallbackMetadata[locale].title} />;
  const categoryStrip = <CategoryStrip locale={locale} categories={categories} />;
  const renderArticles = (attributes: Record<string, string>) => {
    const limit = Number(attributes.limit ?? -1);
    const limitedPosts = Number.isFinite(limit) && limit >= 0 ? visible.slice(0, limit) : visible;
    const limitedPagination = paginateItems(limitedPosts, pageFromParam(page));
    return <ArticleListing locale={locale} archive={archive} title={title} posts={limitedPagination.items} pagination={limitedPagination} />;
  };
  const completeHome = <>{homeHeader}{categoryStrip}{renderArticles({limit: "-1"})}</>;
  const hasArticlesShortcode = hasShortcode(template, "articles") || hasShortcode(template, "artickles") || hasShortcode(template, "home");

  return <>
    <JsonLd
      data={[
        collectionPageJsonLd({ title, path: `${localizedPath(locale)}${archive ? `?archive=${archive}` : ""}` }),
        itemListJsonLd(pagination.items.map((post) => ({ name: post.titleEn || post.slug, href: localizedPath(locale, `/${post.slug}`) })))
      ]}
    />
    <Content
      className="article-content wp-page-content page-article-content"
      html={template}
      shortcodes={{
        home: completeHome,
        home_header: homeHeader,
        categories: categoryStrip,
        articles: renderArticles,
        artickles: renderArticles
      }}
    />
    {!hasArticlesShortcode ? renderArticles({limit: "-1"}) : null}
  </>;
}

function HomeHeader({locale, title}: {locale: Locale; title: string}) {
  const hero = locale === "tr"
    ? ["🇹🇷", "Geçmişin güzelliğini keşfedin"]
    : locale === "pt"
      ? ["🇵🇹", "Explorando a beleza do passado"]
      : ["🇬🇧", "Exploring the beauty of the past"];

  return <>
    <Breadcrumbs items={[]} />
    <section className="masthead" aria-labelledby="home-title"><div className="masthead-copy"><div className="site-lines"><span>{hero[0]} {title}</span></div><p className="tagline">{hero[1]}</p></div></section>
  </>;
}

function CategoryStrip({locale, categories}: {
  locale: Locale;
  categories: Awaited<ReturnType<typeof getCategories>>;
}) {
  return categories.length ? <nav className="category-strip" aria-label={text(locale, "categories")}>{categories.map((category) => <Link className="pill" href={localizedPath(locale, `/category/${category.slug}`)} key={category.id}>{localizedCategoryName(category, locale)}</Link>)}</nav> : null;
}

function ArticleListing({locale, archive, title, posts, pagination}: {
  locale: Locale;
  archive?: string;
  title: string;
  posts: Awaited<ReturnType<typeof getPosts>>;
  pagination: ReturnType<typeof paginateItems<Awaited<ReturnType<typeof getPosts>>[number]>>;
}) {
  return <>
    <section className="section-heading"><h1 id="home-title">{title}</h1></section>
    <PostGrid posts={posts} locale={locale} />
    <Pagination data={pagination} locale={locale} pathname={localizedPath(locale)} searchParams={{archive}} />
  </>;
}

function archiveLabel(archive: string, locale: Locale) {
  const [year, month] = archive.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  const language = locale === "tr" ? "tr-TR" : locale === "pt" ? "pt-BR" : "en-US";
  return new Intl.DateTimeFormat(language, {month: "long", year: "numeric", timeZone: "UTC"}).format(date);
}
