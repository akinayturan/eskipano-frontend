export type MediaFile = {
  id: number;
  publicUrl: string;
  altText?: string | null;
};

export type SeoMetadata = {
  id: number;
  languageCode: string;
  title?: string | null;
  description?: string | null;
  canonicalPath?: string | null;
  robots?: string | null;
  imageMediaFile?: MediaFile | null;
};

export type Category = {
  id: number;
  titleTr?: string | null;
  titleEn?: string | null;
  titlePt?: string | null;
  slug: string;
  contentTr?: string | null;
  contentEn?: string | null;
  contentPt?: string | null;
  featuredImageId?: number | null;
  featuredImage?: MediaFile | null;
  seoMetadata?: SeoMetadata[];
};

export type Website = {
  id: number;
  name: string;
  slug: string;
  domain: string;
  defaultLanguageCode: string;
  defaultSocialImageMediaFileId?: number | null;
  defaultSocialImageMediaFile?: MediaFile | null;
};

export type Tag = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
};

export type Post = {
  id: number;
  titleTr?: string | null;
  titleEn?: string | null;
  titlePt?: string | null;
  subtitleTr?: string | null;
  subtitleEn?: string | null;
  subtitlePt?: string | null;
  slug: string;
  contentTr?: string | null;
  contentEn?: string | null;
  contentPt?: string | null;
  status: "Draft" | "Scheduled" | "Published" | "Archived";
  publishedAt?: string | null;
  updatedAt?: string | null;
  seoMetadata?: SeoMetadata[];
  featuredImage?: MediaFile | null;
  categories: Category[];
  tags: Tag[];
};

export type AdjacentPosts = {
  previous?: Post | null;
  next?: Post | null;
};

export type PostArchive = {
  key: string;
  year: number;
  month: number;
  count: number;
};

export type Page = {
  id: number;
  titleTr?: string | null;
  titleEn?: string | null;
  titlePt?: string | null;
  slug: string;
  contentTr?: string | null;
  contentEn?: string | null;
  contentPt?: string | null;
  status: "Draft" | "Scheduled" | "Published" | "Archived";
  publishedAt?: string | null;
  updatedAt?: string | null;
  seoMetadata?: SeoMetadata[];
  featuredImage?: MediaFile | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5088/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

export type PaginatedResponse<T> = {
  currentPage: number;
  pageCount: number;
  itemCount: number;
  data: T[];
};

type Language = {
  id: number;
  language_code: string;
};

export type LanguageMessages = Record<string, string>;

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${path}`);
  }

  return response.json() as Promise<T>;
}

function unwrapList<T>(response: T[] | PaginatedResponse<T>) {
  return Array.isArray(response) ? response : response.data;
}

export type PostListParams = {
  category?: string;
  tag?: string;
  take?: number;
  includeContent?: boolean;
  page?: number;
  itemPerPage?: number;
  archive?: string;
  languageCode?: "en" | "tr" | "pt";
};

function postListQuery(params?: PostListParams, defaultItemPerPage = -1, summaryOnly = false) {
  const query = new URLSearchParams({
    publishedOnly: "true",
    postType: "post",
    includeContent: String(params?.includeContent ?? false),
    summaryOnly: String(summaryOnly),
    itemPerPage: String(params?.itemPerPage ?? defaultItemPerPage)
  });

  if (params?.category) {
    query.set("category", params.category);
  }

  if (params?.tag) {
    query.set("tag", params.tag);
  }

  if (params?.take) {
    query.set("take", String(params.take));
  }

  if (params?.page) {
    query.set("page", String(params.page));
  }

  if (params?.archive) {
    query.set("archive", params.archive);
  }

  if (params?.languageCode) {
    query.set("languageCode", params.languageCode);
  }

  return query;
}

export function getPostPage(params?: PostListParams) {
  return fetchJson<PaginatedResponse<Post>>(`/posts?${postListQuery(params, 15, true)}`);
}

export function getPosts(params?: PostListParams) {
  return fetchJson<Post[] | PaginatedResponse<Post>>(`/posts?${postListQuery(params)}`).then(unwrapList);
}

export function searchPosts(params: { query: string; languageCode: "en" | "tr" | "pt"; page?: number; itemPerPage?: number }) {
  const query = new URLSearchParams({
    query: params.query,
    languageCode: params.languageCode,
    page: String(params.page ?? 1),
    itemPerPage: String(params.itemPerPage ?? 15)
  });
  return fetchJson<PaginatedResponse<Post>>(`/posts/search?${query}`);
}

export function getPost(slug: string) {
  return fetchJson<Post>(`/posts/${slug}`);
}

export function getPostCount() {
  return fetchJson<{ count: number }>("/posts/count?publishedOnly=true&postType=post").then((result) => result.count);
}

export function getRecentPosts(take = 5) {
  return fetchJson<Post[]>(`/posts/recent?take=${take}`);
}

export function getPostArchives(take = 12) {
  return fetchJson<PostArchive[]>(`/posts/archives?take=${take}`);
}

export function getAdjacentPosts(slug: string) {
  return fetchJson<AdjacentPosts>(`/posts/${slug}/adjacent`);
}

export function getPages(params?: { includeContent?: boolean }) {
  const query = new URLSearchParams({
    publishedOnly: "true",
    includeContent: String(params?.includeContent ?? false)
  });

  return fetchJson<Page[] | PaginatedResponse<Page>>(`/pages?${query}`).then(unwrapList);
}

export function getPage(slug: string) {
  return fetchJson<Page>(`/pages/${slug}`);
}

export function getCategories() {
  return fetchJson<Category[]>("/taxonomy/categories");
}

export function getDefaultWebsite() {
  return fetchJson<Website>("/websites/default");
}

export async function getLanguageMessages(locale: "en" | "tr" | "pt"): Promise<LanguageMessages> {
  const languages = await fetchJson<PaginatedResponse<Language>>("/language?itemPerPage=-1");
  const language = languages.data.find((item) => {
    const code = item.language_code.toLowerCase();
    return code === locale || (locale === "pt" && code.startsWith("pt"));
  });

  return language
    ? fetchJson<LanguageMessages>(`/language/${language.id}/messages.json`)
    : {};
}

export function getTags() {
  return fetchJson<Tag[]>("/taxonomy/tags");
}

export function mediaUrl(url: string) {
  if (url.startsWith("/")) {
    return `${API_ORIGIN}${url}`;
  }

  return url;
}

type TitleSource = Pick<Post | Page, "titleTr" | "titleEn" | "titlePt">;
type ContentSource = Pick<Post | Page, "contentTr" | "contentEn" | "contentPt">;
type SubtitleSource = Pick<Post, "subtitleTr" | "subtitleEn" | "subtitlePt">;

export function titleParts(entry: TitleSource) {
  return {
    tr: titleCase(entry.titleTr?.trim() || "", "tr"),
    en: titleCase(entry.titleEn?.trim() || "", "en"),
    pt: titleCase(entry.titlePt?.trim() || "", "pt")
  };
}

export function primaryTitle(entry: TitleSource) {
  const titles = titleParts(entry);
  return titles.en || titles.tr || titles.pt;
}

export function categoryName(category: Category) {
  return category.titleEn || category.titleTr || category.titlePt || category.slug;
}

export function contentParts(entry: ContentSource) {
  return {
    tr: entry.contentTr?.trim() || "",
    en: entry.contentEn?.trim() || "",
    pt: entry.contentPt?.trim() || ""
  };
}

export function subtitleParts(post: SubtitleSource) {
  return {
    tr: titleCase(post.subtitleTr?.trim() || "", "tr"),
    en: titleCase(post.subtitleEn?.trim() || "", "en"),
    pt: titleCase(post.subtitlePt?.trim() || "", "pt")
  };
}

function titleCase(value: string, locale: "tr" | "en" | "pt") {
  const normalized = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (!normalized) {
    return "";
  }

  const smallWords =
    locale === "en"
      ? new Set(["a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "nor", "of", "on", "or", "the", "to", "with"])
      : locale === "pt"
        ? new Set(["a", "as", "e", "em", "o", "os", "um", "uma", "de", "da", "das", "do", "dos", "na", "nas", "no", "nos", "por", "que"])
        : new Set<string>();
  const tokens = normalized.split(/(\s+)/);
  const wordCount = tokens.filter((token) => token.trim()).length;
  let wordIndex = 0;
  let forceCap = true;

  return tokens
    .map((token) => {
      if (!token.trim()) {
        return token;
      }

      const converted = token
        .split("-")
        .map((segment, segmentIndex) => {
          const bare = segment.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
          if (!bare) {
            return segment;
          }

          const lowerBare = locale === "tr" ? bare.toLocaleLowerCase("tr-TR") : bare.toLocaleLowerCase();
          const shouldSmall = locale !== "tr" && smallWords.has(lowerBare) && !forceCap && wordIndex < wordCount - 1 && segmentIndex === 0;
          const replacement = shouldSmall ? lowerBare : capitalizeWord(lowerBare, locale);
          return segment.replace(bare, replacement);
        })
        .join("-");

      forceCap = converted.endsWith(":");
      wordIndex += 1;
      return converted;
    })
    .join("");
}

function capitalizeWord(value: string, locale: "tr" | "en" | "pt") {
  if (!value) {
    return value;
  }

  if (locale === "tr") {
    return value[0].toLocaleUpperCase("tr-TR") + value.slice(1);
  }

  return value[0].toLocaleUpperCase() + value.slice(1);
}

export function plainText(html: string, limit = 160) {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > limit ? `${text.slice(0, limit).trim()}...` : text;
}

export function seoMetadataFor(entry: { seoMetadata?: SeoMetadata[] }, locale: "en" | "tr" | "pt") {
  const metadata = entry.seoMetadata || [];
  return seoMetadataForLocale(entry, locale)
    || metadata.find((item) => item.languageCode === "en")
    || metadata[0];
}

export function seoMetadataForLocale(entry: { seoMetadata?: SeoMetadata[] }, locale: "en" | "tr" | "pt") {
  return (entry.seoMetadata || []).find((item) => item.languageCode === locale);
}
