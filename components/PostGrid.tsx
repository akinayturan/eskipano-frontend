import Image from "next/image";
import Link from "next/link";
import { mediaUrl, plainText, primaryTitle, titleParts, type Post } from "@/lib/api";

export function PostGrid({ posts, compact = false }: { posts: Post[]; compact?: boolean }) {
  return (
    <section className={compact ? "grid grid-compact" : "grid"} aria-label="Yazılar">
      {posts.map((post) => (
        <article className="post-card" key={post.id}>
          {post.featuredImage?.publicUrl ? (
            <Image
              src={mediaUrl(post.featuredImage.publicUrl)}
              alt={post.featuredImage.altText ?? primaryTitle(post)}
              width={720}
              height={540}
              unoptimized
            />
          ) : null}
          <div className="post-card-body">
            <p className="language-kicker">TR / EN / PT</p>
            <Link href={`/posts/${post.slug}`}>
              <h2>{primaryTitle(post)}</h2>
            </Link>
            <MultilingualTitles post={post} />
            {post.excerpt ? <p>{plainText(post.excerpt, compact ? 110 : 150)}</p> : null}
          </div>
        </article>
      ))}
    </section>
  );
}

function MultilingualTitles({ post }: { post: Post }) {
  const titles = titleParts(post);

  if (!titles.en && !titles.pt) {
    return null;
  }

  return (
    <div className="title-translations" aria-label="Diğer dillerde başlıklar">
      {titles.en ? <span>{titles.en}</span> : null}
      {titles.pt ? <span>{titles.pt}</span> : null}
    </div>
  );
}
