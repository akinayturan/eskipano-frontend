import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageArticle } from "@/components/PageArticle";
import { getPage, plainText, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("terms-of-use").catch(() => null);

  if (!page) {
    return {
      title: "Terms of Use | Kullanım Şartları",
      description: "Eski Pano terms of use."
    };
  }

  const title = page.seoTitle || primaryTitle(page);
  const description = page.seoDescription || page.excerpt || plainText(page.content, 155);

  return {
    title,
    description,
    alternates: page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined,
    robots: page.noIndex ? { index: false, follow: false } : undefined
  };
}

export default async function TermsOfUsePage() {
  const page = await getPage("terms-of-use").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageArticle page={page} fallbackTitle="Terms of Use | Kullanım Şartları | Termos de Uso" />;
}
