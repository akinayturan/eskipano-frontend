import { getPosts } from "@/lib/api";
import { rssXml } from "@/lib/rss";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getPosts({
    take: 10,
    includeContent: true
  }).catch(() => []);

  return rssXml(posts);
}
