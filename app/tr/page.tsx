import type { Metadata } from "next";
import { getHomePageMetadata, LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return getHomePageMetadata("tr");
}

export default async function TurkishHomePage({ searchParams }: { searchParams?: Promise<{ archive?: string; page?: string }> }) {
  const params = await searchParams;
  return <LocalizedHomePage locale="tr" archive={params?.archive} page={params?.page} />;
}
