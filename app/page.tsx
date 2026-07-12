import Link from "next/link";
import Image from "next/image";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPosts, mediaUrl, plainText, primaryTitle, titleParts } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts({ take: 36 }).catch(() => []),
    getCategories().catch(() => [])
  ]);
  const [featured, ...latest] = posts;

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

      {featured ? (
        <section className="editorial-lead" aria-label="Öne çıkan yazı">
          <article className="lead-story">
            {featured.featuredImage?.publicUrl ? (
              <Image
                src={mediaUrl(featured.featuredImage.publicUrl)}
                alt={featured.featuredImage.altText ?? primaryTitle(featured)}
                width={1280}
                height={820}
                priority
                unoptimized
              />
            ) : null}
            <div className="lead-copy">
              <p className="language-kicker">TR / EN / PT</p>
              <Link href={`/posts/${featured.slug}`}>
                <h2>{primaryTitle(featured)}</h2>
              </Link>
              <TitlePreview post={featured} />
              {featured.excerpt ? <p>{plainText(featured.excerpt, 190)}</p> : null}
            </div>
          </article>
          <aside className="recent-panel" aria-labelledby="recent-title">
            <h2 id="recent-title">Son Yazılar | Recent Posts | Postagens recentes</h2>
            <div className="recent-list">
              {latest.slice(0, 5).map((post) => (
                <Link href={`/posts/${post.slug}`} key={post.id}>
                  <span>{primaryTitle(post)}</span>
                  <small>TR / EN / PT</small>
                </Link>
              ))}
            </div>
          </aside>
        </section>
      ) : null}

      <section className="section-heading">
        <h2>Arşivden Yeni Seçkiler</h2>
        <p>Her yazı Türkçe, İngilizce ve Brezilya Portekizcesi bloklarıyla okunabilir.</p>
      </section>
      <PostGrid posts={latest.slice(5)} />
    </>
  );
}

function TitlePreview({ post }: { post: Awaited<ReturnType<typeof getPosts>>[number] }) {
  const titles = titleParts(post);

  return (
    <div className="lead-translations">
      {titles.en ? <p>🇬🇧 {titles.en}</p> : null}
      {titles.pt ? <p>🇧🇷 {titles.pt}</p> : null}
    </div>
  );
}
