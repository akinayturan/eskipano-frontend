import { getPages } from "@/lib/api";
import { notFound } from "next/navigation";
import { fixedRouteEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  if (page !== "1") notFound();
  const pages = await getPages();
  return urlSetXml(await fixedRouteEntries(pages.find(item => item.slug === "home")));
}
