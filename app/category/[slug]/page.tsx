import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/PostGrid";
import { getCategories, getPosts } from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories().catch(() => []);
  const category = categories.find((item) => item.slug === slug);

  return {
    title: category?.name ?? "Kategori",
    description: category?.description ?? undefined
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [posts, categories] = await Promise.all([
    getPosts({ category: slug }).catch(() => []),
    getCategories().catch(() => [])
  ]);
  const category = categories.find((item) => item.slug === slug);

  return (
    <>
      <section className="hero">
        <h1>{category?.name ?? "Kategori"}</h1>
        {category?.description ? <p>{category.description}</p> : null}
      </section>
      <Link className="pill" href="/">
        Tüm yazılar
      </Link>
      <PostGrid posts={posts} />
    </>
  );
}
