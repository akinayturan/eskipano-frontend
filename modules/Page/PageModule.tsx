import type { Metadata } from "next";
import { PageArticle } from "@/components/PageArticle";
import { plainText, primaryTitle, seoMetadataFor, type Page } from "@/lib/api";
import { languageAlternates, localizedContent, localizedTitle, type Locale } from "@/lib/locale";

export function getPageModuleMetadata(page: Page, locale: Locale = "en"): Metadata {
  const seo = seoMetadataFor(page, locale);
  const title = seo?.title || localizedTitle(page, locale);
  const description = seo?.description || page.excerpt || plainText(localizedContent(page, locale), 155);
  const alternates = languageAlternates(`/${page.slug}`, locale);

  return {
    title,
    description,
    alternates: {
      ...alternates,
      canonical: seo?.canonicalPath || alternates.canonical
    },
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined
  };
}

export function PageModule({ page, locale = "en" }: { page: Page; locale?: Locale }) {
  return <PageArticle page={page} fallbackTitle={primaryTitle(page)} locale={locale} />;
}
