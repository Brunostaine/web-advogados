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

export default function HomePage() {
  return (
    <TriagemProvider>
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
