import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Content, hasShortcode } from "@/components/Content";
import Pagination from "@/components/Pagination";
import { HomePostList } from "./HomePostList";
import { getCategories, getDefaultWebsite, getPage, getPostPage, mediaUrl, plainText, seoMetadataForLocale, type PaginatedResponse, type Post } from "@/lib/api";
import { languageAlternates, localeTag, localizedCategoryName, localizedContent, localizedPath, localizedTitle, text, type Locale } from "@/lib/locale";
import { pageFromParam } from "@/lib/pagination";
import { collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";

const fallbackMetadata: Record<Locale, {title: string; description: string}> = {
  en: {title: "Retro, History & Vintage Stories", description: "Eski Pano publishes retro, history, and vintage stories in English, Turkish, and Brazilian Portuguese."},
  tr: {title: "Retro, Tarih ve Nostaljik Hikayeler", description: "Eski Pano geçmişin güzelliğini retro, tarih ve nostaljik hikayelerle keşfeder."},
  pt: {title: "Histórias Retro, Históricas e Vintage", description: "O Eski Pano explora a beleza do passado com histórias retrô, históricas e vintage."}
};

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  tr: "tr_TR",
  pt: "pt_BR"
};

const fallbackSocialImage = "/uploads/2026/02/Screenshot-2026-02-24-at-18.19.01.png";

export async function getHomePageMetadata(locale: Locale): Promise<Metadata> {
  const [page, website] = await Promise.all([
    getPage("home").catch(() => null),
    getDefaultWebsite().catch(() => null)
  ]);
  const fallback = fallbackMetadata[locale];
  const seo = page ? seoMetadataForLocale(page, locale) : null;
  const content = page ? localizedContent(page, locale).replace(/\{\{[^}]+\}\}/g, "") : "";
  const alternates = languageAlternates("/", locale);
  const title = seo?.title || (page ? localizedTitle(page, locale) : fallback.title);
  const description = seo?.description || plainText(content, 155) || fallback.description;
  const canonical = seo?.canonicalPath || localizedPath(locale);
  const socialImage = seo?.imageMediaFile?.publicUrl
    || page?.featuredImage?.publicUrl
    || website?.defaultSocialImageMediaFile?.publicUrl
    || fallbackSocialImage;
  const socialImageUrl = mediaUrl(socialImage);

  return {
    title,
    description,
    alternates: {...alternates, canonical},
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined,
    openGraph: {
      type: "website",
      siteName: "Eski Pano",
      title,
      description,
      url: canonical,
      locale: openGraphLocales[locale],
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== openGraphLocales[locale]),
      images: [{ url: socialImageUrl, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: socialImageUrl, alt: title }]
    }
  };
}

export async function LocalizedHomePage({ locale, archive, page }: { locale: Locale; archive?: string; page?: string }) {
  const requestedPage = pageFromParam(page);
  const [homePage, postPage, categories] = await Promise.all([
    getPage("home").catch(() => null),
    getPostPage({page: requestedPage, itemPerPage: 15, archive, languageCode: locale}).catch(() => emptyPostPage(requestedPage)),
    getCategories().catch(() => [])
  ]);
  const managedContent = homePage ? localizedContent(homePage, locale) : "";
  const template = managedContent || '{{home_header}}\n{{categories}}\n{{articles limit="-1"}}';
  const pageTitle = homePage ? localizedTitle(homePage, locale) : fallbackMetadata[locale].title;
  const archiveTitle = archive ? archiveLabel(archive, locale) : undefined;
  const homeHeader = <HomeHeader locale={locale} title={pageTitle} />;
  const categoryStrip = <CategoryStrip locale={locale} categories={categories} />;
  const renderArticles = (attributes: Record<string, string>) => {
    const limit = Number(attributes.limit ?? -1);
    const posts = Number.isFinite(limit) && limit >= 0 ? postPage.data.slice(0, limit) : postPage.data;
    return <ArticleListing locale={locale} archive={archive} archiveTitle={archiveTitle} posts={posts} pagination={postPage} />;
  };
  const completeHome = <>{homeHeader}{categoryStrip}{renderArticles({limit: "-1"})}</>;
  const hasArticlesShortcode = hasShortcode(template, "articles") || hasShortcode(template, "artickles") || hasShortcode(template, "home");

  return <>
    <JsonLd
      data={[
        collectionPageJsonLd({ title: archiveTitle || pageTitle, path: `${localizedPath(locale)}${archive ? `?archive=${archive}` : ""}`, language: localeTag(locale) }),
        itemListJsonLd(postPage.data.map((post) => ({ name: post.titleEn || post.slug, href: localizedPath(locale, `/${post.slug}`) })))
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
    <section className="masthead" aria-labelledby="home-title"><div className="masthead-copy"><div className="site-lines"><span aria-hidden="true">{hero[0]}</span><h1 id="home-title">{title}</h1></div><p className="tagline">{hero[1]}</p></div></section>
  </>;
}

function CategoryStrip({locale, categories}: {
  locale: Locale;
  categories: Awaited<ReturnType<typeof getCategories>>;
}) {
  return categories.length ? <nav className="category-strip" aria-label={text(locale, "categories")}>{categories.map((category) => <Link className="pill" href={localizedPath(locale, `/category/${category.slug}`)} key={category.id}>{localizedCategoryName(category, locale)}</Link>)}</nav> : null;
}

function ArticleListing({locale, archive, archiveTitle, posts, pagination}: {
  locale: Locale;
  archive?: string;
  archiveTitle?: string;
  posts: Post[];
  pagination: PaginatedResponse<Post>;
}) {
  return <>
    {archiveTitle ? <section className="section-heading"><h2>{archiveTitle}</h2></section> : null}
    <HomePostList posts={posts} locale={locale} />
    <Pagination data={pagination} itemPerPage={15} locale={locale} pathname={localizedPath(locale)} searchParams={{archive}} />
  </>;
}

function emptyPostPage(currentPage: number): PaginatedResponse<Post> {
  return { currentPage, pageCount: 0, itemCount: 0, data: [] };
}

function archiveLabel(archive: string, locale: Locale) {
  const [year, month] = archive.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  const language = locale === "tr" ? "tr-TR" : locale === "pt" ? "pt-BR" : "en-US";
  return new Intl.DateTimeFormat(language, {month: "long", year: "numeric", timeZone: "UTC"}).format(date);
}
