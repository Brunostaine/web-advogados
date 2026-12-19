import { CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { HERO, HERO_PREVIA } from "@/config/conteudo";
import { cn } from "@/lib/utils";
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

        {/* Prévia ilustrativa da triagem (decorativa; a triagem de verdade fica mais abaixo) */}
        <RevealGroup isImmediate isDecorative>
          <RevealItem className="flex flex-col gap-5 rounded-sm border border-gold-500 bg-navy-800 p-7">
            <p className="text-xs font-bold tracking-[0.18em] text-gold-300 uppercase">
              {HERO_PREVIA.eyebrow}
            </p>
            <p className="font-serif text-[34px] leading-[1.1] text-cream">
              {HERO_PREVIA.pergunta}
            </p>
            <ul className="flex flex-col gap-3">
              {HERO_PREVIA.opcoes.map((opcao, index) => {
                const isHighlighted = index === HERO_PREVIA.opcaoDestacada;
                return (
                  <li
                    key={opcao}
                    className={cn(
                      "flex items-center gap-3 rounded-sm border px-4 py-3.5 text-base text-cream",
                      isHighlighted
                        ? "border-gold-500 bg-navy-700"
                        : "border-rule-dark",
                    )}
                  >
                    {isHighlighted ? (
                      <span className="flex size-[22px] items-center justify-center rounded-full bg-gold-500 text-navy-900">
                        <CheckIcon className="size-3.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="size-[22px] rounded-full border-[1.5px] border-gold-500" />
                    )}
                    {opcao}
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col gap-2.5">
              <p className="text-[13px] text-mist">{HERO_PREVIA.passo}</p>
              <div className="h-1 rounded-full bg-navy-700">
                <div className="h-1 w-1/4 rounded-full bg-gold-500" />
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
