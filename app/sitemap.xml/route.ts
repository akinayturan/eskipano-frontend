import { getPages, getPosts } from "@/lib/api";
import { fixedRouteEntries, pageEntries, postEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET() {
  const [pages, posts] = await Promise.all([
    getPages().catch(() => []),
    getPosts().catch(() => [])
  ]);

  return urlSetXml([
    ...fixedRouteEntries(),
    ...pageEntries(pages),
    ...postEntries(posts)
  ]);
}
