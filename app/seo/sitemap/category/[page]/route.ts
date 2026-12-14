import { getCategories } from "@/lib/api";
import { categoryEntries, chunkItems, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  const categories = await getCategories().catch(() => []);
  return urlSetXml(await categoryEntries(chunkItems(categories, Number(page))));
}
