import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPage } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about-us").catch(() => null);

  if (!page) {
    return {
      title: "About Us | Hakkımızda | Sobre Nós",
      description: "Eski Pano's trilingual retro, history and vintage stories publishing approach."
    };
  }

  return getPageModuleMetadata(page);
}

export default async function AboutPage() {
  const page = await getPage("about-us").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageModule page={page} />;
}
