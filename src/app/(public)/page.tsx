import { siteConfig } from "@/config/site";
import { Footer } from "./_components/_common/footer";
import { Header } from "./_components/_common/header";
import { Areas } from "./_components/secoes/areas";
import { Contato } from "./_components/secoes/contato";
import { Equipe } from "./_components/secoes/equipe";
import { FaixaAutoridade } from "./_components/secoes/faixa-autoridade";
import { Faq } from "./_components/secoes/faq";
import { Hero } from "./_components/secoes/hero";
import { Metodo } from "./_components/secoes/metodo";
import { Triagem } from "./_components/secoes/triagem";
import { TriagemProvider } from "./_components/triagem/triagem-provider";

// Dados estruturados para o Google: só quando a demonstração está desligada (escritório real).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: siteConfig.whatsapp.display,
  email: siteConfig.email,
  address: siteConfig.address,
};

export default function HomePage() {
  return (
    <TriagemProvider>
      {!siteConfig.isDemo && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <Header />
      <main>
        <Hero />
        <FaixaAutoridade />
        <Areas />
        <Triagem />
        <Metodo />
        <Equipe />
        <Faq />
        <Contato />
      </main>
      <Footer />
    </TriagemProvider>
  );
}
