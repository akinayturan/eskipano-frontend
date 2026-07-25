import { getPages } from "@/lib/api";
import { chunkItems, pageEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  const pages = await getPages().catch(() => []);
  return urlSetXml(chunkItems(pageEntries(pages), Number(page)));
}
