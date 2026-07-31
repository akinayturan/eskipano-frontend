import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { searchPosts } from "@/lib/api";
import { pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";
import { languageAlternates } from "@/lib/locale";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search | Arama | Busca",
  description: "Search Eski Pano posts.",
  robots: {
    index: false,
    follow: true
  },
  alternates: languageAlternates("/search")
};

type Props = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "", page } = await searchParams;
  const requestedPage = pageFromParam(page);
  const query = q.trim();
  const resultPage = await searchPosts({ query, languageCode: "en", page: requestedPage, itemPerPage: 15 })
    .catch(() => ({ currentPage: requestedPage, pageCount: 0, itemCount: 0, data: [] }));
  const title = "Search | Arama | Busca";
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: q ? `/search?q=${encodeURIComponent(q)}` : "/search" }
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          collectionPageJsonLd({ title, description: "Search Eski Pano posts.", path: q ? `/search?q=${encodeURIComponent(q)}` : "/search" }),
          itemListJsonLd(resultPage.data.map((post) => ({
            name: post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          })))
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="section-heading">
        <h1>{title}</h1>
        <p>{query ? `${resultPage.itemCount} results for "${q}"` : "Type a word to search posts."}</p>
      </section>
      <form className="search-form search-form-wide" action="/search">
        <input aria-label="Search" defaultValue={q} name="q" placeholder="Search posts" type="search" />
        <button type="submit">Search</button>
      </form>
      <PostGrid posts={resultPage.data} emptyMessage={query ? "No matching posts found." : "Start with a search term."} />
      <Pagination data={resultPage} itemPerPage={15} pathname="/search" searchParams={{ q }} />
    </>
  );
}
