import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/PostGrid";
import { SiteSidebar } from "@/components/SiteSidebar";
import { categoryName, getCategories, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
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

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [posts, archivePosts, categories] = await Promise.all([
    getPosts({ category: slug, take: 48 }).catch(() => []),
    getPosts().catch(() => []),
    getCategories().catch(() => [])
  ]);
  const category = categories.find((item) => item.slug === slug);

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
          <PostGrid posts={posts} compact />
        </div>
        <SiteSidebar posts={posts} categories={categories} archivePosts={archivePosts} />
      </div>
    </>
  );
}
