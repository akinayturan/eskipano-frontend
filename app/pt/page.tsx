import type { Metadata } from "next";
import { getHomePageMetadata, LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";

export const dynamic = "force-dynamic";

type Props = { searchParams?: Promise<{ archive?: string; page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return getHomePageMetadata("pt", await searchParams);
}

export default async function PortugueseHomePage({ searchParams }: Props) {
  const params = await searchParams;
  return <LocalizedHomePage locale="pt" archive={params?.archive} page={params?.page} />;
}
