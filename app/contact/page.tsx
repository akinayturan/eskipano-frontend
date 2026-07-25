import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPage } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("contact").catch(() => null);

  if (!page) {
    return {
      title: "Contact | İletişim | Contato",
      description: "Eski Pano contact page."
    };
  }

  return getPageModuleMetadata(page);
}

export default async function ContactPage() {
  const page = await getPage("contact").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageModule page={page} />;
}
