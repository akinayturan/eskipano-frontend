import Link from "next/link";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts().catch(() => []),
    getCategories().catch(() => [])
  ]);

  return (
    <>
      <section className="hero">
        <h1>Geçmişin izleri, bugünün sade okuma deneyimiyle.</h1>
        <p>
          Eski Pano arşivi; mahalle kültürü, analog teknoloji, eski objeler ve damak hafızası yazılarını hızlı, okunaklı ve arama motorlarına uygun bir yapıda sunar.
        </p>
      </section>
      <nav className="category-strip" aria-label="Kategoriler">
        {categories.map((category) => (
          <Link className="pill" href={`/category/${category.slug}`} key={category.id}>
            {category.name}
          </Link>
        ))}
      </nav>
      <PostGrid posts={posts} />
    </>
  );
}
