import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Şartları | Terms of Use",
  description: "Eski Pano kullanım şartları."
};

export default function TermsOfUsePage() {
  return (
    <article className="article page-article">
      <p className="page-kicker">TR / EN / PT</p>
      <h1>Kullanım Şartları</h1>
      <div className="article-title-translations" aria-label="Diğer dillerde sayfa başlıkları">
        <p>🇬🇧 Terms of Use</p>
        <p>🇧🇷 Termos de Uso</p>
      </div>
      <div className="article-languages">
        <section className="language-section" lang="tr">
          <div className="language-heading">
            <h2>🇹🇷 Türkçe</h2>
          </div>
          <div className="article-content wp-page-content">
            <p>Eski Pano'daki içerikler kültürel arşiv, nostalji ve genel bilgilendirme amacıyla yayınlanır. İçerikleri kişisel okuma ve paylaşım amacıyla kullanabilirsiniz; ticari yeniden yayın için izin alınması gerekir.</p>
            <p>Sitedeki metin, görsel ve bağlantılar zaman içinde güncellenebilir. İçeriklerde doğruluk için özen gösterilir, ancak arşiv niteliğindeki bilgiler değişiklik gösterebilir.</p>
          </div>
        </section>
        <section className="language-section" lang="en">
          <div className="language-heading">
            <h2>🇬🇧 English</h2>
          </div>
          <div className="article-content wp-page-content">
            <p>Content on Eski Pano is published for cultural archive, nostalgia, and general information purposes. You may use it for personal reading and sharing; commercial republication requires permission.</p>
            <p>Texts, images, and links on the site may be updated over time. We take care to keep content accurate, but archive-style information may change.</p>
          </div>
        </section>
        <section className="language-section" lang="pt-BR">
          <div className="language-heading">
            <h2>🇧🇷 Português (Brasil)</h2>
          </div>
          <div className="article-content wp-page-content">
            <p>O conteúdo do Eski Pano é publicado para fins de arquivo cultural, nostalgia e informação geral. Você pode usá-lo para leitura pessoal e compartilhamento; republicação comercial exige permissão.</p>
            <p>Textos, imagens e links do site podem ser atualizados ao longo do tempo. Procuramos manter o conteúdo correto, mas informações de caráter arquivístico podem mudar.</p>
          </div>
        </section>
      </div>
    </article>
  );
}
