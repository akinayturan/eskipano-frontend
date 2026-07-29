import type { Metadata } from "next";
import { getHomePageMetadata, LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return getHomePageMetadata("pt");
}

export default async function PortugueseHomePage({ searchParams }: { searchParams?: Promise<{ archive?: string; page?: string }> }) {
  const params = await searchParams;
  return <LocalizedHomePage locale="pt" archive={params?.archive} page={params?.page} />;
}
