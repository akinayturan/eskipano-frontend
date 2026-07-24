import { notFound } from "next/navigation";
import { getPages, getPosts } from "@/lib/api";
import { chunkItems, fixedRouteEntries, pageEntries, postEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{
    type: string;
    page: string;
  }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { type, page } = await params;
  const requestedPage = Number(page);

  if (!Number.isFinite(requestedPage) || requestedPage < 1) {
    notFound();
  }

  if (type === "global") {
    return requestedPage === 1 ? urlSetXml(fixedRouteEntries()) : notFound();
  }

  if (type === "page") {
    const pages = await getPages().catch(() => []);
    return urlSetXml(chunkItems(pageEntries(pages), requestedPage));
  }

  if (type === "post") {
    const posts = await getPosts().catch(() => []);
    return urlSetXml(chunkItems(postEntries(posts), requestedPage));
  }

  notFound();
}
