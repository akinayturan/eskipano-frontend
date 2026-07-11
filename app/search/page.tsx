import type { Metadata } from "next";
import { PostGrid } from "@/components/PostGrid";
import { getPosts, plainText, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Arama",
  description: "Eski Pano yazılarında arama yapın."
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLocaleLowerCase("tr-TR");
  const posts = await getPosts({ take: 200 }).catch(() => []);
  const results = query
    ? posts.filter((post) => {
      const haystack = [
        primaryTitle(post),
        post.titleEn,
        post.titlePt,
        post.excerpt,
        plainText(post.contentTr || post.content, 500)
      ].join(" ").toLocaleLowerCase("tr-TR");

      return haystack.includes(query);
    })
    : [];

  return (
    <>
      <section className="section-heading">
        <h1>Arama</h1>
        <p>{query ? `"${q}" için ${results.length} sonuç` : "Aramak istediğiniz kelimeyi yazın."}</p>
      </section>
      <form className="search-form search-form-wide" action="/search">
        <input aria-label="Arama" defaultValue={q} name="q" placeholder="Yazı ara" type="search" />
        <button type="submit">Ara</button>
      </form>
      <PostGrid posts={results} />
    </>
  );
}
