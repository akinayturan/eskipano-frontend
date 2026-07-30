import Image from "next/image";
import Link from "next/link";
import { mediaUrl, plainText, primaryTitle, seoMetadataFor, type Post } from "@/lib/api";
import { localizedContent, localizedPath, localizedSubtitle, localizedTitle, text, type Locale } from "@/lib/locale";

export function PostGrid({ posts, compact = false, emptyMessage, locale = "en" }: { posts: Post[]; compact?: boolean; emptyMessage?: string; locale?: Locale }) {
  if (!posts.length) {
    return <p className="empty-state">{emptyMessage ?? text(locale, "noPosts")}</p>;
  }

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
              sizes={compact ? "(max-width: 820px) calc(100vw - 32px), 50vw" : "(max-width: 820px) calc(100vw - 32px), 33vw"}
              quality={78}
              loading="lazy"
            />
          ) : null}
          <div className="post-card-body">
            <Link href={localizedPath(locale, `/${post.slug}`)}>
              <h2>{localizedTitle(post, locale)}</h2>
            </Link>
            <PostSummary compact={compact} post={post} locale={locale} />
          </div>
        </article>
      ))}
    </section>
  );
}

function PostSummary({ compact, post, locale }: { compact: boolean; post: Post; locale: Locale }) {
  const summary = seoMetadataFor(post, locale)?.description || localizedSubtitle(post, locale) || localizedContent(post, locale);

  return summary ? <p>{plainText(summary, compact ? 110 : 150)}</p> : null;
}
