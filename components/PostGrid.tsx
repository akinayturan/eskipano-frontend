import Image from "next/image";
import Link from "next/link";
import { contentParts, mediaUrl, plainText, primaryTitle, titleParts, type Post } from "@/lib/api";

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
            <p className="language-kicker">EN / TR / PT</p>
            <Link href={`/${post.slug}`}>
              <h2>{primaryTitle(post)}</h2>
            </Link>
            <MultilingualTitles post={post} />
            <PostSummary compact={compact} post={post} />
          </div>
        </article>
      ))}
    </section>
  );
}

function PostSummary({ compact, post }: { compact: boolean; post: Post }) {
  const contents = contentParts(post);
  const summary = post.seoDescription || contents.en || contents.tr || contents.pt;

  return summary ? <p>{plainText(summary, compact ? 110 : 150)}</p> : null;
}

function MultilingualTitles({ post }: { post: Post }) {
  const titles = titleParts(post);

  if (!titles.en && !titles.pt) {
    return null;
  }

  return (
    <div className="title-translations" aria-label="Diğer dillerde başlıklar">
      {titles.tr ? <span>{titles.tr}</span> : null}
      {titles.pt ? <span>{titles.pt}</span> : null}
    </div>
  );
}
