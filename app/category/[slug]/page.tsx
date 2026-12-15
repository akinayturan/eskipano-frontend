import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { categoryName, getCategories, getDefaultWebsite, getPostArchives, getPostPage, getRecentPosts, mediaUrl, seoMetadataFor } from "@/lib/api";
import { checkPage, listingPath, pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";
import { openGraphLocales, languageAlternates, localizedPath } from "@/lib/locale";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ page?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [categories, website] = await Promise.all([getCategories().catch(() => []), getDefaultWebsite().catch(() => null)]);
  const category = categories.find((item) => item.slug === slug);
  const seo = category ? seoMetadataFor(category, "en") : undefined;
  const title = seo?.title || (category ? categoryName(category) : "Category");
  const description = seo?.description || category?.contentEn || undefined;
  const page = pageFromParam((await searchParams)?.page);
  const path = listingPath(`/category/${slug}`, { page: String(page) });
  const alternates = languageAlternates(path, "en");
  const canonical = page === 1 && seo?.languageCode === "en" && seo.canonicalPath || localizedPath("en", path);
  const socialImage = category?.featuredImage?.publicUrl
    || website?.defaultSocialImageMediaFile?.publicUrl
    || "/uploads/2026/02/Screenshot-2026-02-24-at-18.19.01.png";
  const socialImageUrl = mediaUrl(socialImage);

  return {
    title,
    description,
    alternates: {...alternates, canonical},
    robots: seo?.robots ? {
      index: !seo.robots.startsWith("noindex"),
      follow: !seo.robots.endsWith("nofollow")
    } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical, locale: openGraphLocales.en,
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== openGraphLocales.en),
      images: [{ url: socialImageUrl, alt: title }]
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: socialImageUrl, alt: title }] }
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [postPage, recentPosts, archives, categories] = await Promise.all([
    getPostPage({ category: slug, page: requestedPage, itemPerPage: 15, languageCode: "en" }),
    getRecentPosts(5).catch(() => []),
    getPostArchives(12).catch(() => []),
    getCategories().catch(() => [])
  ]);
  checkPage(requestedPage, postPage);
  const path = listingPath(`/category/${slug}`, { page: String(requestedPage) });
  const category = categories.find((item) => item.slug === slug);
  const title = category ? categoryName(category) : "Category";
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: `/category/${slug}` }
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          collectionPageJsonLd({ title, description: category?.contentEn, path }),
          itemListJsonLd(postPage.data.map((post) => ({
            name: post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          })))
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="section-heading">
        <h1>{title}</h1>
        {category?.contentEn ? <p>{category.contentEn}</p> : null}
      </section>
      <div className="content-with-sidebar">
        <div>
          <Link className="pill" href="/">
            All posts | Tüm yazılar
          </Link>
          <PostGrid posts={postPage.data} compact emptyMessage="No posts in this category yet. | Bu kategoride henüz yazı yok. | Ainda não há postagens nesta categoria." />
          <Pagination data={postPage} itemPerPage={15} pathname={`/category/${slug}`} />
        </div>
        <SiteSidebar posts={recentPosts} categories={categories} archives={archives} />
      </div>
    </>
  );
}
