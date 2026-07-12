import Link from "next/link";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts({ take: 36 }).catch(() => []),
    getCategories().catch(() => [])
  ]);

  return (
    <>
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
              {category.name}
            </Link>
          ))}
        </nav>
      ) : null}

      <section className="section-heading">
        <h2>New Selections | Yeni Seçkiler | Novas Seleções</h2>
        <p>Each article can be read in blocks of English, Turkish, and Brazilian Portuguese. | Her yazı İngilizce, Türkçe ve Brezilya Portekizcesi bloklarıyla okunabilir. | Cada artigo pode ser lido em blocos de inglês, turco e português brasileiro.</p>
      </section>
      <PostGrid posts={posts} />
    </>
  );
}
