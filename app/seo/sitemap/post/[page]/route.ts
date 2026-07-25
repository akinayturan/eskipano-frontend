import { getPosts } from "@/lib/api";
import { postEntries, urlSetXml, SITEMAP_CHUNK_SIZE } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  const posts = await getPosts({
    page: Number(page),
    itemPerPage: SITEMAP_CHUNK_SIZE,
    includeContent: false
  }).catch(() => []);

  return urlSetXml(postEntries(posts));
}
