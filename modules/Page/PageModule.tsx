import type { Metadata } from "next";
import { PageArticle } from "@/components/PageArticle";
import { plainText, primaryTitle, type Page } from "@/lib/api";

export function getPageModuleMetadata(page: Page): Metadata {
  const title = page.seoTitle || primaryTitle(page);
  const description = page.seoDescription || page.excerpt || plainText(page.content, 155);

  return {
    title,
    description,
    alternates: page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined,
    robots: page.noIndex ? { index: false, follow: false } : undefined
  };
}

export function PageModule({ page }: { page: Page }) {
  return <PageArticle page={page} fallbackTitle={primaryTitle(page)} />;
}
