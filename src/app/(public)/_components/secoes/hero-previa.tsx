"use client";

import { CheckIcon } from "lucide-react";
import { Paralaxe } from "@/components/shared/paralaxe";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { HERO_PREVIA } from "@/config/conteudo";
import { cn } from "@/lib/utils";
import { useTriagem } from "../triagem/triagem-provider";

// Cartão do hero: cada opção já escolhe a área e abre a triagem real no passo 2.
export function HeroPrevia() {
  const { respostas, atualizar, abrir } = useTriagem();

  return (
    <Paralaxe distancia={22}>
      <RevealGroup isImmediate>
        <RevealItem className="flex flex-col gap-5 rounded-sm border border-gold-500 bg-navy-800 p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
          <p className="text-xs font-bold tracking-[0.18em] text-gold-300 uppercase">
            {HERO_PREVIA.eyebrow}
          </p>
          <p className="font-serif text-[34px] leading-[1.1] text-cream">{HERO_PREVIA.pergunta}</p>
          <ul className="flex flex-col gap-3">
            {HERO_PREVIA.opcoes.map((opcao) => {
              const isSelected = respostas.area === opcao.area;
              return (
                <li key={opcao.area}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      atualizar({ area: opcao.area });
                      abrir(1);
                    }}
                    className={cn(
                      "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-sm border px-4 py-3.5 text-left text-base text-cream transition-colors hover:border-gold-500 hover:bg-navy-700",
                      isSelected ? "border-gold-500 bg-navy-700" : "border-rule-dark",
                    )}
                  >
                    {isSelected ? (
                      <span className="flex size-[22px] items-center justify-center rounded-full bg-gold-500 text-navy-900">
                        <CheckIcon className="size-3.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="size-[22px] rounded-full border-[1.5px] border-gold-500" />
                    )}
                    {opcao.rotulo}
                  </button>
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
    </Paralaxe>
  );
}
