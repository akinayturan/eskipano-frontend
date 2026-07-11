import type { Metadata } from "next";
import { getPost, contentParts, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "İletişim | Contact | Contato",
  description: "Eski Pano iletişim sayfası."
};

export default async function ContactPage() {
  const page = await getPost("contact").catch(() => null);
  const content = page ? contentParts(page) : null;

  return (
    <article className="article">
      <p className="article-meta">TR / EN / PT</p>
      <h1>{page ? primaryTitle(page) : "İletişim | Contact | Contato"}</h1>
      {content && (content.tr || content.en || content.pt) ? (
        <div className="article-languages">
          {content.tr ? (
            <section className="language-section" lang="tr">
              <h2>🇹🇷 Türkçe</h2>
              <div className="article-content" dangerouslySetInnerHTML={{ __html: content.tr }} />
            </section>
          ) : null}
          {content.en ? (
            <section className="language-section" lang="en">
              <h2>🇬🇧 English</h2>
              <div className="article-content" dangerouslySetInnerHTML={{ __html: content.en }} />
            </section>
          ) : null}
          {content.pt ? (
            <section className="language-section" lang="pt-BR">
              <h2>🇧🇷 Português (Brasil)</h2>
              <div className="article-content" dangerouslySetInnerHTML={{ __html: content.pt }} />
            </section>
          ) : null}
        </div>
      ) : (
        <div className="article-content">
          <p>Eski Pano ile iletişime geçmek için yayın ekibine sosyal medya veya e-posta kanalları üzerinden ulaşabilirsiniz.</p>
        </div>
      )}
    </article>
  );
}
