import Link from 'next/link';
import {type Category, categoryName, type Post, primaryTitle} from '@/lib/api';

export function SiteSidebar({ posts, categories, archivePosts = posts }: { posts: Post[]; categories: Category[]; archivePosts?: Post[] }) {
  const archives = archiveLinks(archivePosts);

  return (
    <aside className="site-sidebar" aria-label="Yan menü">
      <section className="sidebar-widget sidebar-identity">
        <p>🇬🇧 <em>Retro, History & Vintage Stories</em></p>
        <p>🇹🇷 <em>Retro, Tarih ve Nostaljik Hikayeler</em></p>
        <p>🇵🇹 <em>Histórias Retro, Históricas e Vintage</em></p>
      </section>

      <section className="sidebar-widget">
        <h2>Recent Posts | Son Yazılar | Postagens recentes</h2>
        <div className="sidebar-link-list">
          {posts.slice(0, 5).map((post) => (
            <Link href={`/${post.slug}`} key={post.id}>
              {primaryTitle(post)}
            </Link>
          ))}
        </div>
      </section>

      {archives.length ? (
        <section className="sidebar-widget">
          <h2>Archives | Arşivler | Arquivos</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {archives.map((archive) => (
              <Link href={`/?archive=${archive.key}`} key={archive.key}>
                {archive.label}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {categories.length ? (
        <section className="sidebar-widget">
          <h2>Categories | Kategoriler | Categorias</h2>
          <div className="sidebar-link-list">
            {categories.map((category) => (
              <Link href={`/category/${category.slug}`} key={category.id}>
                {categoryName(category)}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="sidebar-widget">
        <h2>Search | Arama | Busca</h2>
        <form className="search-form" action="/search">
          <input aria-label="Search" name="q" placeholder="Search posts" type="search" />
          <button type="submit">Search</button>
        </form>
      </section>

        <section className="sidebar-widget">
            <div className="sidebar-link-list sidebar-compact-list">
                <Link href="/privacy-policy">Privacy Policy | Gizlilik Politikası | Política de Privacidade</Link>
                <Link href="/about-us">About Us | Hakkımızda | Sobre Nós</Link>
                <Link href="/contact">Contact | İletişim | Contato</Link>
                <Link href="/sitemap">Sitemap | Site Haritası | Mapa do Site</Link>
            </div>
        </section>

      <section className="sidebar-widget sidebar-note">
        <p>
          Eski Pano content is shared for general information and cultural archive purposes. | Eski Pano içerikleri genel bilgilendirme ve kültürel arşiv amacı taşır. | O conteúdo do Eski Pano tem fins informativos e de arquivo cultural.
        </p>
      </section>

    </aside>
  );
}

function archiveLinks(posts: Post[]) {
  const enFormatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
  const trFormatter = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric" });
  const ptFormatter = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" });
  const seen = new Map<string, string>();

  for (const post of posts) {
    if (!post.publishedAt) {
      continue;
    }

    const date = new Date(post.publishedAt);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    if (!seen.has(key)) {
      seen.set(key, `${enFormatter.format(date)} | ${trFormatter.format(date)} | ${ptFormatter.format(date)}`);
    }
  }

  return Array.from(seen, ([key, label]) => ({ key, label })).slice(0, 8);
}
