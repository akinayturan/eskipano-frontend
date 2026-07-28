import type { Metadata } from "next";
import { LocalizedHomePage } from "@/modules/Home/LocalizedHomePage";
import { languageAlternates } from "@/lib/locale";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Retro, Tarih ve Nostaljik Hikayeler", alternates: languageAlternates("/", "tr") };

export default async function TurkishHomePage({ searchParams }: { searchParams?: Promise<{ archive?: string; page?: string }> }) {
  const params = await searchParams;
  return <LocalizedHomePage locale="tr" archive={params?.archive} page={params?.page} />;
}
