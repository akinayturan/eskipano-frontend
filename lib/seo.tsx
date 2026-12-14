import type { ReactNode } from "react";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://eskipano.com").replace(/\/$/, "");
export const SITE_NAME = "Eski Pano";
export type SchemaLanguage = "en" | "tr" | "pt-PT";

export type BreadcrumbItem = {
  name: string;
  href: string;
};

type JsonLdProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
};

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href)
    }))
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png")
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ["en", "tr", "pt-PT"],
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

export function webPageJsonLd({
  title,
  description,
  path,
  language = "en"
}: {
  title: string;
  description?: string | null;
  path: string;
  language?: SchemaLanguage;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description || undefined,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL
    },
    inLanguage: language
  };
}

export function collectionPageJsonLd({
  title,
  description,
  path,
  language = "en"
}: {
  title: string;
  description?: string | null;
  path: string;
  language?: SchemaLanguage;
}) {
  return {
    ...webPageJsonLd({ title, description, path, language }),
    "@type": "CollectionPage"
  };
}

export function blogPostingJsonLd({
  title,
  description,
  path,
  image,
  datePublished,
  keywords,
  articleBody,
  language = "en"
}: {
  title: string;
  description?: string | null;
  path: string;
  image?: string | null;
  datePublished?: string | null;
  keywords?: string[];
  articleBody?: string;
  language?: SchemaLanguage;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description || undefined,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [absoluteUrl(image)] : undefined,
    datePublished: datePublished || undefined,
    dateModified: datePublished || undefined,
    author: {
      "@type": "Organization",
      name: SITE_NAME
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png")
      }
    },
    keywords: keywords?.length ? keywords.join(", ") : undefined,
    articleBody,
    inLanguage: language
  };
}

export function itemListJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.href)
    }))
  };
}

export function SchemaGroup({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
