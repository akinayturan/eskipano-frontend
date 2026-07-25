import { notFound } from "next/navigation";
import { fixedRouteEntries, urlSetXml } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(_request: Request, { params }: Props) {
  const { page } = await params;
  return page === "1" ? urlSetXml(fixedRouteEntries()) : notFound();
}
