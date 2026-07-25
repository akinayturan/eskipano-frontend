import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Pagination } from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { categoryName, getCategories, getPostArchives, getPosts, getRecentPosts } from "@/lib/api";
import { paginateItems, pageFromParam } from "@/lib/pagination";
import { breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd, JsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ page?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories().catch(() => []);
  const category = categories.find((item) => item.slug === slug);

  return {
    title: category ? categoryName(category) : "Category",
    description: category?.description ?? undefined,
    alternates: {
      canonical: `/category/${slug}`
    },
    openGraph: {
      title: category ? categoryName(category) : "Category",
      description: category?.description ?? undefined,
      type: "website",
      url: `/category/${slug}`
    }
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [posts, recentPosts, archives, categories] = await Promise.all([
    getPosts({ category: slug }).catch(() => []),
    getRecentPosts(5).catch(() => []),
    getPostArchives(12).catch(() => []),
    getCategories().catch(() => [])
  ]);
  const category = categories.find((item) => item.slug === slug);
  const title = category ? categoryName(category) : "Category";
  const pagination = paginateItems(posts, requestedPage);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: title, href: `/category/${slug}` }
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          collectionPageJsonLd({ title, description: category?.description, path: `/category/${slug}` }),
          itemListJsonLd(pagination.items.map((post) => ({
            name: post.seoTitle || post.titleEn || post.titleTr || post.titlePt || post.slug,
            href: `/${post.slug}`
          })))
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <section className="section-heading">
        <h1>{title}</h1>
        {category?.description ? <p>{category.description}</p> : null}
      </section>
      <div className="content-with-sidebar">
        <div>
          <Link className="pill" href="/">
            All posts | Tüm yazılar
          </Link>
          <PostGrid posts={pagination.items} compact emptyMessage="No posts in this category yet. | Bu kategoride henüz yazı yok. | Ainda não há postagens nesta categoria." />
          <Pagination basePath={`/category/${slug}`} currentPage={pagination.page} totalPages={pagination.totalPages} />
        </div>
        <SiteSidebar posts={recentPosts} categories={categories} archives={archives} />
      </div>
    </>
  );
}
