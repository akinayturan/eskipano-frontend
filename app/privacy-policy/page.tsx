import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageArticle } from "@/components/PageArticle";
import { getPage, plainText, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("privacy-policy").catch(() => null);

  if (!page) {
    return {
      title: "Gizlilik Politikası | Privacy Policy",
      description: "Eski Pano gizlilik politikası."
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

export default async function PrivacyPolicyPage() {
  const page = await getPage("privacy-policy").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageArticle page={page} fallbackTitle="Gizlilik Politikası | Privacy Policy | Política de Privacidade" />;
}
