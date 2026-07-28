import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { getPosts, plainText, primaryTitle } from "@/lib/api";
import { paginateItems, pageFromParam } from "@/lib/pagination";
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
  const query = q.trim().toLocaleLowerCase("en-US");
  const posts = await getPosts({ includeContent: true }).catch(() => []);
  const results = query
    ? posts.filter((post) => {
      const haystack = [
        primaryTitle(post),
        post.titleTr,
        post.titleEn,
        post.titlePt,
        plainText(post.contentEn || "", 500),
        plainText(post.contentTr || "", 500),
        plainText(post.contentPt || "", 500)
      ].join(" ").toLocaleLowerCase("en-US");

      return haystack.includes(query);
    })
    : [];
  const pagination = paginateItems(results, requestedPage);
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
          itemListJsonLd(pagination.items.map((post) => ({
            name: post.seoTitle || post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          })))
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="section-heading">
        <h1>{title}</h1>
        <p>{query ? `${results.length} results for "${q}" | "${q}" için ${results.length} sonuç` : "Type a word to search posts. | Yazılarda aramak istediğiniz kelimeyi yazın."}</p>
      </section>
      <form className="search-form search-form-wide" action="/search">
        <input aria-label="Search" defaultValue={q} name="q" placeholder="Search posts" type="search" />
        <button type="submit">Search</button>
      </form>
      <PostGrid posts={pagination.items} emptyMessage={query ? "No matching posts found. | Eşleşen yazı bulunamadı. | Nenhuma postagem correspondente encontrada." : "Start with a search term. | Bir arama kelimesiyle başlayın. | Comece com um termo de busca."} />
      <Pagination data={pagination} pathname="/search" searchParams={{ q }} />
    </>
  );
}
