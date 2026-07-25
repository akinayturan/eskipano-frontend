import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageModuleMetadata, PageModule } from "@/modules/Page/PageModule";
import { getPage } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("privacy-policy").catch(() => null);

  if (!page) {
    return {
      title: "Privacy Policy | Gizlilik Politikası",
      description: "Eski Pano privacy policy."
    };
  }

  return getPageModuleMetadata(page);
}

export default async function PrivacyPolicyPage() {
  const page = await getPage("privacy-policy").catch(() => null);

  if (!page) {
    notFound();
  }

  return <PageModule page={page} />;
}
