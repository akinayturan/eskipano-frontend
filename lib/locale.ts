import type { Metadata } from "next";
import { contentParts, subtitleParts, titleParts, type Category, type Page, type Post } from "@/lib/api";

export const locales = ["en", "tr", "pt"] as const;
export type Locale = (typeof locales)[number];

const languageTags = {
  en: "en",
  tr: "tr",
  pt: "pt-BR"
} as const satisfies Record<Locale, string>;

const labels: Record<Locale, Record<string, string>> = {
  en: {
    home: "Home", pages: "Pages", categories: "Categories", tags: "Tags", search: "Search", allPosts: "All posts", posts: "Posts",
    recentPosts: "Recent posts", archives: "Archives", first: "First", previous: "Previous", next: "Next", last: "Last", pagination: "Pagination", sitemap: "Sitemap",
    language: "English", noPosts: "No posts found.", searchPlaceholder: "Search posts", privacyPolicy: "Privacy Policy", termsOfUse: "Terms of Use", aboutUs: "About Us", contact: "Contact", sitemapLatestPosts: "The latest 200 published posts are listed here. The full index is available at"
  },
  tr: {
    home: "Ana Sayfa", pages: "Sayfalar", categories: "Kategoriler", tags: "Etiketler", search: "Arama", allPosts: "Tüm yazılar", posts: "Yazılar",
    recentPosts: "Son Yazılar", archives: "Arşivler", first: "İlk", previous: "Önceki", next: "Sonraki", last: "Son", pagination: "Sayfalama", sitemap: "Site Haritası",
    language: "Türkçe", noPosts: "Yazı bulunamadı.", searchPlaceholder: "Yazılarda ara", privacyPolicy: "Gizlilik Politikası", termsOfUse: "Kullanım Şartları", aboutUs: "Hakkımızda", contact: "İletişim", sitemapLatestPosts: "Son 200 yayınlanmış yazı burada listelenir. Tam dizine şuradan ulaşabilirsiniz:"
  },
  pt: {
    home: "Início", pages: "Páginas", categories: "Categorias", tags: "Tags", search: "Buscar", allPosts: "Todas as postagens", posts: "Postagens",
    recentPosts: "Postagens recentes", archives: "Arquivos", first: "Primeira", previous: "Anterior", next: "Próximo", last: "Última", pagination: "Paginação", sitemap: "Mapa do site",
    language: "Português (Brasil)", noPosts: "Nenhuma postagem encontrada.", searchPlaceholder: "Pesquisar postagens", privacyPolicy: "Política de Privacidade", termsOfUse: "Termos de Uso", aboutUs: "Sobre Nós", contact: "Contato", sitemapLatestPosts: "As 200 postagens publicadas mais recentes estão listadas aqui. O índice completo está disponível em"
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeTag(locale: Locale) {
  return languageTags[locale];
}

export function text(locale: Locale, key: keyof (typeof labels)["en"]) {
  return labels[locale][key];
}

export function localizedPath(locale: Locale, path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return locale === "en" ? normalized : `/${locale}${normalized === "/" ? "" : normalized}`;
}

export function localizedTitle(entry: Post | Page, locale: Locale) {
  const titles = titleParts(entry);
  return titles[locale] || titles.en || titles.tr || titles.pt;
}

export function localizedContent(entry: Post | Page, locale: Locale) {
  const contents = contentParts(entry);
  return contents[locale] || contents.en || contents.tr || contents.pt;
}

export function localizedSubtitle(post: Post, locale: Locale) {
  const subtitles = subtitleParts(post);
  return subtitles[locale] || "";
}

export function localizedCategoryName(category: Category, locale: Locale) {
  const titles: Record<Locale, string> = {
    en: category.titleEn?.trim() || "",
    tr: category.titleTr?.trim() || "",
    pt: category.titlePt?.trim() || ""
  };
  return titles[locale] || titles.en || titles.tr || titles.pt || category.slug;
}

export function localizedCategoryContent(category: Category, locale: Locale) {
  const contents: Record<Locale, string> = {
    en: category.contentEn?.trim() || "",
    tr: category.contentTr?.trim() || "",
    pt: category.contentPt?.trim() || ""
  };
  return contents[locale] || contents.en || contents.tr || contents.pt;
}

export function languageAlternates(path: string, locale: Locale = "en"): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      en: localizedPath("en", path),
      tr: localizedPath("tr", path),
      "pt-BR": localizedPath("pt", path),
      "x-default": localizedPath("en", path)
    }
  };
}
