import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Pagination from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { getCategories, getPostArchives, getPostPage, getRecentPosts, getTags } from "@/lib/api";
import { pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";
import { languageAlternates } from "@/lib/locale";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tags = await getTags().catch(() => []);
  const tag = tags.find((item) => item.slug === slug);
  const title = tag ? tag.name : "Tag";

  return {
    title,
    description: tag?.description ?? `Posts tagged ${title}.`,
    robots: {
      index: false,
      follow: true
    },
    alternates: languageAlternates(`/tag/${slug}`),
    openGraph: {
      title,
      description: tag?.description ?? `Posts tagged ${title}.`,
      type: "website",
      url: `/tag/${slug}`
    }
  };
}

export default async function TagPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [postPage, recentPosts, archives, categories, tags] = await Promise.all([
    getPostPage({ tag: slug, page: requestedPage, itemPerPage: 15, languageCode: "en" }).catch(() => ({ currentPage: requestedPage, pageCount: 0, itemCount: 0, data: [] })),
    getRecentPosts(5).catch(() => []),
    getPostArchives(12).catch(() => []),
    getCategories().catch(() => []),
    getTags().catch(() => [])
  ]);
  const tag = tags.find((item) => item.slug === slug);
  const title = tag ? tag.name : "Tag";
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: `/tag/${slug}` }
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          collectionPageJsonLd({ title, description: tag?.description, path: `/tag/${slug}` }),
          itemListJsonLd(postPage.data.map((post) => ({
            name: post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          })))
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="section-heading">
        <h1>{title}</h1>
        {tag?.description ? <p>{tag.description}</p> : null}
      </section>
      <div className="content-with-sidebar">
        <div>
          <Link className="pill" href="/">
            All posts | Tüm yazılar
          </Link>
          <PostGrid posts={postPage.data} compact emptyMessage="No posts for this tag yet. | Bu etikette henüz yazı yok. | Ainda não há postagens com esta tag." />
          <Pagination data={postPage} itemPerPage={15} pathname={`/tag/${slug}`} />
        </div>
        <SiteSidebar posts={recentPosts} categories={categories} archives={archives} />
      </div>
    </>
  );
}
