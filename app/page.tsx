import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { categoryName, getCategories, getPosts } from "@/lib/api";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";
import { languageAlternates } from "@/lib/locale";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Retro, History & Vintage Stories",
  description: "Eski Pano publishes retro, history, and vintage stories in English, Turkish, and Brazilian Portuguese.",
  alternates: {
    canonical: "/",
    languages: languageAlternates("/").languages
  }
};

type Props = {
  searchParams?: Promise<{ archive?: string; page?: string }>;
};

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  const archive = params?.archive;
  const requestedPage = pageFromParam(params?.page);
  const [posts, categories] = await Promise.all([
    getPosts().catch(() => []),
    getCategories().catch(() => [])
  ]);
  const visiblePosts = archive ? posts.filter((post) => isArchivePost(post.publishedAt, archive)) : posts;
  const archiveLabel = archive ? formatArchiveLabel(archive) : null;
  const pagination = paginateItems(visiblePosts, requestedPage);
  const pageTitle = archiveLabel ?? "New Selections | Yeni Seçkiler | Novas Seleções";
  const breadcrumbs = archiveLabel
    ? [
      { name: "Home", href: "/" },
      { name: archiveLabel, href: `/?archive=${archive}` }
    ]
    : [];

  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd({
            title: pageTitle,
            description: "Retro, history and vintage stories in English, Turkish and Brazilian Portuguese.",
            path: archive ? `/?archive=${archive}` : "/"
          }),
          itemListJsonLd(pagination.items.map((post) => ({
            name: post.seoTitle || post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          }))),
          ...(breadcrumbs.length ? [breadcrumbJsonLd(breadcrumbs)] : [])
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="masthead" aria-labelledby="home-title">
        <div className="masthead-copy">
          <div className="site-lines" aria-label="Üç dilli yayın tanımı">
            <span>🇬🇧 Retro, History & Vintage Stories</span>
            <span>🇹🇷 Retro, Tarih ve Nostaljik Hikayeler</span>
            <span>🇵🇹 Histórias Retro, Históricas e Vintage</span>
          </div>
          <p className="tagline">
            🇬🇧 Exploring the beauty of the past · 🇹🇷 Geçmişin güzelliğini keşfedin · 🇵🇹 Explorando a beleza do passado
          </p>
        </div>
      </section>

      {categories.length ? (
        <nav className="category-strip" aria-label="Kategoriler">
          {categories.map((category) => (
            <Link className="pill" href={`/category/${category.slug}`} key={category.id}>
              {categoryName(category)}
            </Link>
          ))}
        </nav>
      ) : null}

      <section className="section-heading">
        <h2>{pageTitle}</h2>
        <p>Each article can be read in blocks of English, Turkish, and Brazilian Portuguese. | Her yazı İngilizce, Türkçe ve Brezilya Portekizcesi bloklarıyla okunabilir. | Cada artigo pode ser lido em blocos de inglês, turco e português brasileiro.</p>
      </section>
      <PostGrid posts={pagination.items} locale="en" emptyMessage="No published posts are available yet." />
      <Pagination data={pagination} pathname="/" searchParams={{ archive }} />
    </>
  );
}

function isArchivePost(value: string | null | undefined, archive: string) {
  if (!value) {
    return false;
  }

  const date = new Date(value);
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  return key === archive;
}

function formatArchiveLabel(archive: string) {
  const [year, month] = archive.split("-").map(Number);
  if (!year || !month) {
    return "Archive | Arşiv | Arquivo";
  }

  const date = new Date(Date.UTC(year, month - 1, 1));
  const en = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  const tr = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  const pt = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(date);
  return `${en} | ${tr} | ${pt}`;
}
