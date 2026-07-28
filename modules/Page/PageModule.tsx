import type { Metadata } from "next";
import { PageArticle } from "@/components/PageArticle";
import { plainText, primaryTitle, type Page } from "@/lib/api";
import { languageAlternates, localizedContent, localizedTitle, type Locale } from "@/lib/locale";

export function getPageModuleMetadata(page: Page, locale: Locale = "en"): Metadata {
  const title = locale === "en" && page.seoTitle ? page.seoTitle : localizedTitle(page, locale);
  const description = locale === "en" && page.seoDescription ? page.seoDescription : page.excerpt || plainText(localizedContent(page, locale) || page.content, 155);

  return {
    title,
    description,
    alternates: languageAlternates(`/${page.slug}`, locale),
    robots: page.noIndex ? { index: false, follow: false } : undefined
  };
}

export function PageModule({ page, locale = "en" }: { page: Page; locale?: Locale }) {
  return <PageArticle page={page} fallbackTitle={primaryTitle(page)} locale={locale} />;
}
