import type { Metadata } from "next";
import Link from "next/link";
import { Pagination } from "@/components/Pagination";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { categoryName, getCategories, getPosts } from "@/lib/api";
import { paginateItems, pageFromParam } from "@/lib/pagination";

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
    description: category?.description ?? undefined
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const requestedPage = pageFromParam((await searchParams)?.page);
  const [posts, archivePosts, categories] = await Promise.all([
    getPosts({ category: slug }).catch(() => []),
    getPosts().catch(() => []),
    getCategories().catch(() => [])
  ]);
  const category = categories.find((item) => item.slug === slug);
  const pagination = paginateItems(posts, requestedPage);

  return (
    <>
      <section className="section-heading">
        <h1>{category ? categoryName(category) : "Category"}</h1>
        {category?.description ? <p>{category.description}</p> : null}
      </section>
      <div className="content-with-sidebar">
        <div>
          <Link className="pill" href="/">
            All posts | Tüm yazılar
          </Link>
          <PostGrid posts={pagination.items} compact />
          <Pagination basePath={`/category/${slug}`} currentPage={pagination.page} totalPages={pagination.totalPages} />
        </div>
        <SiteSidebar posts={posts} categories={categories} archivePosts={archivePosts} />
      </div>
    </>
  );
}
