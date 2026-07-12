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
          <p className="publication-label">Retro, Tarih ve Nostaljik Hikayeler</p>
          <h1 id="home-title">Eski Pano</h1>
          <div className="site-lines" aria-label="Üç dilli yayın tanımı">
            <span>🇹🇷 Retro, Tarih ve Nostaljik Hikayeler</span>
            <span>🇬🇧 Retro, History & Vintage Stories</span>
            <span>🇧🇷 Histórias Retro, Históricas e Vintage</span>
          </div>
          <p className="tagline">
            🇹🇷 Geçmişin güzelliğini keşfedin · 🇬🇧 Exploring the beauty of the past · 🇧🇷 Explorando a beleza do passado
          </p>
        </div>
        <div className="masthead-actions" aria-label="Sayfa bağlantıları">
          <Link href="/about-us">Hakkımızda | About Us | Sobre nós</Link>
          <Link href="/contact">İletişim | Contact | Contato</Link>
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
        <h2>Arşivden Yeni Seçkiler</h2>
        <p>Her yazı Türkçe, İngilizce ve Brezilya Portekizcesi bloklarıyla okunabilir.</p>
      </section>
      <PostGrid posts={posts} />
    </>
  );
}
