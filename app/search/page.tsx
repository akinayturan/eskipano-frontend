import type { Metadata } from "next";
import { PostGrid } from "@/components/PostGrid";
import { getPosts, plainText, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Search | Arama | Busca",
  description: "Search Eski Pano posts."
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLocaleLowerCase("en-US");
  const posts = await getPosts({ take: 200 }).catch(() => []);
  const results = query
    ? posts.filter((post) => {
      const haystack = [
        primaryTitle(post),
        post.titleTr,
        post.titleEn,
        post.titlePt,
        post.excerpt,
        plainText(post.contentEn || "", 500),
        plainText(post.contentTr || "", 500),
        plainText(post.contentPt || "", 500),
        plainText(post.content, 500)
      ].join(" ").toLocaleLowerCase("en-US");

      return haystack.includes(query);
    })
    : [];

  return (
    <>
      <section className="section-heading">
        <h1>Search | Arama | Busca</h1>
        <p>{query ? `${results.length} results for "${q}" | "${q}" için ${results.length} sonuç` : "Type a word to search posts. | Yazılarda aramak istediğiniz kelimeyi yazın."}</p>
      </section>
      <form className="search-form search-form-wide" action="/search">
        <input aria-label="Search" defaultValue={q} name="q" placeholder="Search posts" type="search" />
        <button type="submit">Search</button>
      </form>
      <PostGrid posts={results} />
    </>
  );
}
