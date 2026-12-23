import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Paralaxe } from "@/components/shared/paralaxe";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { HERO } from "@/config/conteudo";
import { HeroPrevia } from "./hero-previa";
import { SimboloParalaxe } from "./simbolo-paralaxe";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      data-tone="dark"
      className="relative scroll-mt-20 overflow-hidden bg-navy-900 text-cream"
    >
      {/* Detalhe decorativo: o símbolo § */}
      <SimboloParalaxe />

      {/* Brilho dourado ao fundo: anda no sentido contrário do conteúdo, dando profundidade */}
      <Paralaxe
        isDecorative
        distancia={-70}
        className="pointer-events-none absolute -top-24 -left-32 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(201,162,75,0.16),transparent)] md:size-[640px]"
      >
        {null}
      </Paralaxe>

      <Container className="relative grid gap-12 py-12 md:py-20 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-20 lg:py-32">
        <RevealGroup isImmediate className="flex flex-col gap-7">
          <RevealItem>
            <p className="text-[13px] font-bold tracking-[0.18em] text-gold-300 uppercase">
              {HERO.eyebrow}
            </p>
          </RevealItem>
          {/* O título (maior elemento da página) aparece direto, sem animar, para não atrasar o carregamento. */}
          <h1
            id="hero-titulo"
            className="font-serif text-[46px] leading-[1.02] font-medium text-cream md:text-[66px] lg:text-[92px]"
          >
            {HERO.tituloAntes}
            <em className="text-gold-300">{HERO.tituloDestaque}</em>
            {HERO.tituloDepois}
          </h1>
          <RevealItem>
            <p className="max-w-[560px] text-lg leading-[1.6] text-mist">{HERO.texto}</p>
          </RevealItem>
          <RevealItem className="flex flex-col gap-3.5 sm:flex-row">
            <a
              href="#triagem"
              className={buttonVariants({ variant: "gold", size: "cta" })}
            >
              {HERO.ctaPrincipal}
            </a>
            <a
              href="#areas"
              className={buttonVariants({ variant: "outline-gold", size: "cta" })}
            >
              {HERO.ctaSecundario}
            </a>
          </RevealItem>
          <RevealItem>
            <p className="text-sm text-mist">{HERO.microtexto}</p>
          </RevealItem>
        </RevealGroup>

        <HeroPrevia />
      </Container>
    </section>
  );
}
