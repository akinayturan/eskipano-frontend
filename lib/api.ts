export type MediaFile = {
  id: number;
  publicUrl: string;
  altText?: string | null;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
};

export type Tag = {
  id: number;
  name: string;
  slug: string;
};

export type Post = {
  id: number;
  postType: string;
  title: string;
  titleTr?: string | null;
  titleEn?: string | null;
  titlePt?: string | null;
  subtitleTr?: string | null;
  subtitleEn?: string | null;
  subtitlePt?: string | null;
  slug: string;
  content: string;
  contentTr?: string | null;
  contentEn?: string | null;
  contentPt?: string | null;
  excerpt?: string | null;
  status: "Draft" | "Scheduled" | "Published" | "Archived";
  publishedAt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  canonicalUrl?: string | null;
  noIndex: boolean;
  featuredImage?: MediaFile | null;
  categories: Category[];
  tags: Tag[];
};

export type Page = {
  id: number;
  title: string;
  titleTr?: string | null;
  titleEn?: string | null;
  titlePt?: string | null;
  slug: string;
  content: string;
  contentTr?: string | null;
  contentEn?: string | null;
  contentPt?: string | null;
  excerpt?: string | null;
  status: "Draft" | "Scheduled" | "Published" | "Archived";
  publishedAt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  canonicalUrl?: string | null;
  noIndex: boolean;
  featuredImage?: MediaFile | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5088/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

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

export function getPosts(params?: { category?: string; tag?: string; take?: number; includeContent?: boolean }) {
  const query = new URLSearchParams({
    publishedOnly: "true",
    postType: "post",
    includeContent: String(params?.includeContent ?? false)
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

  return fetchJson<Post[]>(`/posts?${query}`);
}

export function getPost(slug: string) {
  return fetchJson<Post>(`/posts/${slug}`);
}

export function getPages(params?: { includeContent?: boolean }) {
  const query = new URLSearchParams({
    publishedOnly: "true",
    includeContent: String(params?.includeContent ?? false)
  });

  return fetchJson<Page[]>(`/pages?${query}`);
}

export function getPage(slug: string) {
  return fetchJson<Page>(`/pages/${slug}`);
}

export function getCategories() {
  return fetchJson<Category[]>("/taxonomy/categories");
}

export function mediaUrl(url: string) {
  if (url.startsWith("/")) {
    return `${API_ORIGIN}${url}`;
  }

  return url;
}

type TitleSource = Pick<Post | Page, "title" | "titleTr" | "titleEn" | "titlePt">;
type ContentSource = Pick<Post | Page, "contentTr" | "contentEn" | "contentPt">;
type SubtitleSource = Pick<Post, "subtitleTr" | "subtitleEn" | "subtitlePt">;

export function titleParts(entry: TitleSource) {
  const fallback = entry.title.split("|").map((part) => part.trim()).filter(Boolean);

  return {
    tr: entry.titleTr?.trim() || fallback[0] || entry.title,
    en: entry.titleEn?.trim() || fallback[1] || "",
    pt: entry.titlePt?.trim() || fallback[2] || ""
  };
}

export function primaryTitle(entry: TitleSource) {
  const titles = titleParts(entry);
  return titles.en || titles.tr || titles.pt;
}

export function categoryName(category: Category) {
  const parts = category.name.split("/").map((part) => part.trim()).filter(Boolean);
  if (parts.length < 3) {
    return category.name;
  }

  const [tr, en, pt] = parts;
  return [en, tr, pt].filter(Boolean).join(" / ");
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
    tr: post.subtitleTr?.trim() || "",
    en: post.subtitleEn?.trim() || "",
    pt: post.subtitlePt?.trim() || ""
  };
}

export function plainText(html: string, limit = 160) {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > limit ? `${text.slice(0, limit).trim()}...` : text;
}
