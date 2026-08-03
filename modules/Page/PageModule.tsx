import type { Metadata } from "next";
import { PageArticle } from "@/components/PageArticle";
import { getDefaultWebsite, mediaUrl, plainText, primaryTitle, seoMetadataForLocale, type Page } from "@/lib/api";
import { languageAlternates, localizedContent, localizedPath, localizedTitle, type Locale } from "@/lib/locale";

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  tr: "tr_TR",
  pt: "pt_BR"
};

export async function getPageModuleMetadata(page: Page, locale: Locale = "en"): Promise<Metadata> {
  const seo = seoMetadataForLocale(page, locale);
  const title = seo?.title || localizedTitle(page, locale);
  const description = seo?.description || plainText(localizedContent(page, locale), 155);
  const alternates = languageAlternates(`/${page.slug}`, locale);
  const canonical = localizedPath(locale, `/${page.slug}`);
  const seoImage = seo?.imageMediaFile?.publicUrl;
  const pageImage = seoImage || page.featuredImage?.publicUrl;
  const website = pageImage ? null : await getDefaultWebsite().catch(() => null);
  const imagePath = pageImage || website?.defaultSocialImageMediaFile?.publicUrl;
  const image = imagePath ? mediaUrl(imagePath) : undefined;

  return {
    title,
    description,
    alternates: {
      ...alternates,
      canonical
    },
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      locale: openGraphLocales[locale],
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== openGraphLocales[locale]),
      images: image ? [{ url: image, alt: title }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [{ url: image, alt: title }] : undefined
    }
  };
}

export function PageModule({ page, locale = "en" }: { page: Page; locale?: Locale }) {
  return <PageArticle page={page} fallbackTitle={primaryTitle(page)} locale={locale} />;
}
