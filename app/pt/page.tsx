import type { Metadata } from "next";
import { LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";
import { languageAlternates } from "@/lib/locale";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Histórias Retro, Históricas e Vintage", alternates: languageAlternates("/", "pt") };

export default async function PortugueseHomePage({ searchParams }: { searchParams?: Promise<{ archive?: string; page?: string }> }) {
  const params = await searchParams;
  return <LocalizedHomePage locale="pt" archive={params?.archive} page={params?.page} />;
}
