import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPage } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("terms-of-use").catch(() => null);

  if (!page) {
    return {
      title: "Terms of Use | Kullanım Şartları",
      description: "Eski Pano terms of use."
    };
  }

  return getPageModuleMetadata(page);
}

export default async function TermsOfUsePage() {
  const page = await getPage("terms-of-use").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageModule page={page} />;
}
