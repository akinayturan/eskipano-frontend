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
  title: string;
  slug: string;
  content: string;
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

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:5088/api";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    next: { revalidate: 300 }
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${path}`);
  }

  return response.json() as Promise<T>;
}

export function getPosts(params?: { category?: string; tag?: string }) {
  const query = new URLSearchParams({ publishedOnly: "true" });

  if (params?.category) {
    query.set("category", params.category);
  }

  if (params?.tag) {
    query.set("tag", params.tag);
  }

  return fetchJson<Post[]>(`/posts?${query}`);
}

export function getPost(slug: string) {
  return fetchJson<Post>(`/posts/${slug}`);
}

export function getCategories() {
  return fetchJson<Category[]>("/taxonomy/categories");
}
