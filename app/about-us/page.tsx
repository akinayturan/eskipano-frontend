import type { Metadata } from "next";
import { getPost, contentParts, primaryTitle } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hakkımızda | About Us | Sobre Nós",
  description: "Eski Pano'nun üç dilli retro, tarih ve nostaljik hikaye yayın yaklaşımı."
};

export default async function AboutPage() {
  const page = await getPost("about-us").catch(() => null);
  const content = page ? contentParts(page) : null;

  return (
    <article className="article">
      <p className="article-meta">TR / EN / PT</p>
      <h1>{page ? primaryTitle(page) : "Hakkımızda | About Us | Sobre Nós"}</h1>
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
          <p>Eski Pano; retro, tarih ve nostaljik hikayeleri Türkçe, İngilizce ve Brezilya Portekizcesiyle yayınlayan çok dilli bir arşivdir.</p>
          <p>Eski fotoğraflardan mahalle hafızasına, analog teknolojiden damak kültürüne uzanan yazılar geçmişin güzelliğini bugünün okunabilir web deneyimiyle buluşturur.</p>
        </div>
      )}
    </article>
  );
}
