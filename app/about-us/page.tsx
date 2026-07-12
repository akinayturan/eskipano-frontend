import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageArticle } from "@/components/PageArticle";
import { getPage, plainText, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about-us").catch(() => null);

  if (!page) {
    return {
      title: "About Us | Hakkımızda | Sobre Nós",
      description: "Eski Pano's trilingual retro, history and vintage stories publishing approach."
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

export default async function AboutPage() {
  const page = await getPage("about-us").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageArticle page={page} fallbackTitle="About Us | Hakkımızda | Sobre Nós" />;
}
