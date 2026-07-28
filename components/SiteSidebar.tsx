import Link from 'next/link';
import {type Category, type Post, type PostArchive} from '@/lib/api';
import { localizedCategoryName, localizedPath, localizedTitle, text, type Locale } from '@/lib/locale';

export function SiteSidebar({ posts, categories, archives = [], locale = "en" }: { posts: Post[]; categories: Category[]; archives?: PostArchive[]; locale?: Locale }) {

  return (
    <aside className="site-sidebar" aria-label="Yan menü">
      <section className="sidebar-widget sidebar-identity">
        <p>🇬🇧 <em>Retro, History & Vintage Stories</em></p>
        <p>🇹🇷 <em>Retro, Tarih ve Nostaljik Hikayeler</em></p>
        <p>🇵🇹 <em>Histórias Retro, Históricas e Vintage</em></p>
      </section>

      <section className="sidebar-widget">
        <h2>{text(locale, "recentPosts")}</h2>
        <div className="sidebar-link-list">
          {posts.slice(0, 5).map((post) => (
            <Link href={localizedPath(locale, `/${post.slug}`)} key={post.id}>
              {localizedTitle(post, locale)}
            </Link>
          ))}
        </div>
      </section>

      {archives.length ? (
        <section className="sidebar-widget">
          <h2>{text(locale, "archives")}</h2>
          <div className="sidebar-link-list sidebar-compact-list">
            {archives.map((archive) => (
              <Link href={`${localizedPath(locale)}?archive=${archive.key}`} key={archive.key}>
                {archiveLabel(archive, locale)}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {categories.length ? (
        <section className="sidebar-widget">
          <h2>{text(locale, "categories")}</h2>
          <div className="sidebar-link-list">
            {categories.map((category) => (
              <Link href={localizedPath(locale, `/category/${category.slug}`)} key={category.id}>
                {localizedCategoryName(category, locale)}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="sidebar-widget">
        <h2>{text(locale, "search")}</h2>
        <form className="search-form" action={localizedPath(locale, "/search")}>
          <input aria-label={text(locale, "search")} name="q" placeholder={text(locale, "searchPlaceholder")} type="search" />
          <button type="submit">{text(locale, "search")}</button>
        </form>
      </section>

        <section className="sidebar-widget">
            <div className="sidebar-link-list sidebar-compact-list">
                <Link href={localizedPath(locale, "/privacy-policy")}>{text(locale, "privacyPolicy")}</Link>
                <Link href={localizedPath(locale, "/about-us")}>{text(locale, "aboutUs")}</Link>
                <Link href={localizedPath(locale, "/contact")}>{text(locale, "contact")}</Link>
                <Link href={localizedPath(locale, "/sitemap")}>{text(locale, "sitemap")}</Link>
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

function archiveLabel(archive: PostArchive, locale: Locale) {
  const date = new Date(Date.UTC(archive.year, archive.month - 1, 1));
  const formatLocale = locale === "pt" ? "pt-BR" : locale === "tr" ? "tr-TR" : "en-US";
  return `${new Intl.DateTimeFormat(formatLocale, { month: "long", year: "numeric", timeZone: "UTC" }).format(date)} (${archive.count})`;
}
