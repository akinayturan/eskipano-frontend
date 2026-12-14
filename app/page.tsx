import type { Metadata } from "next";
import { getHomePageMetadata, LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";

export const dynamic = "force-dynamic";

type Props = {
  searchParams?: Promise<{ archive?: string; page?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return getHomePageMetadata("en", await searchParams);
}

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  return <LocalizedHomePage locale="en" archive={params?.archive} page={params?.page} />;
}
