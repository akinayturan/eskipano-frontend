import { getTags } from "@/lib/api";
import { chunkItems, tagEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  const tags = await getTags().catch(() => []);
  return urlSetXml(chunkItems(tagEntries(tags), Number(page)));
}
