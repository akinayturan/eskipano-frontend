import Link from 'next/link';
import {getLanguageMessages, type Category, type LanguageMessages, type Post, type PostArchive} from '@/lib/api';
import { localizedCategoryName, localizedPath, localizedTitle, text, type Locale } from '@/lib/locale';

export async function SiteSidebar({ posts, categories, archives = [], locale = "en" }: { posts: Post[]; categories: Category[]; archives?: PostArchive[]; locale?: Locale }) {
  const messages = await getLanguageMessages(locale).catch((): LanguageMessages => ({}));
  const disclosure = messages.SIDEBAR_DISCLOSURE || text(locale, "sidebarDisclosure");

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
        <p>{disclosure}</p>
      </section>

    </aside>
  );
}

function archiveLabel(archive: PostArchive, locale: Locale) {
  const date = new Date(Date.UTC(archive.year, archive.month - 1, 1));
  const formatLocale = locale === "pt" ? "pt-PT" : locale === "tr" ? "tr-TR" : "en-US";
  return `${new Intl.DateTimeFormat(formatLocale, { month: "long", year: "numeric", timeZone: "UTC" }).format(date)} (${archive.count})`;
}
