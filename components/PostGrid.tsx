import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/api";

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <section className="grid" aria-label="Yazılar">
      {posts.map((post) => (
        <article className="post-card" key={post.id}>
          {post.featuredImage?.publicUrl ? (
            <Image
              src={post.featuredImage.publicUrl}
              alt={post.featuredImage.altText ?? post.title}
              width={720}
              height={540}
            />
          ) : null}
          <Link href={`/posts/${post.slug}`}>
            <h2>{post.title}</h2>
          </Link>
          {post.excerpt ? <p>{post.excerpt}</p> : null}
        </article>
      ))}
    </section>
  );
}
