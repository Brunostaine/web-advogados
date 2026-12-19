"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { TRIAGEM_FLUXO, TRIAGEM_TEXTO } from "@/config/conteudo";
import { AREAS_TRIAGEM, type AreaId } from "@/lib/triagem/dados";
import { cn } from "@/lib/utils";
import { PassoOpcoes } from "./passo-opcoes";
import { useTriagem } from "./triagem-provider";

// Porta de entrada da triagem na seção: escolhe a área e abre o diálogo no passo 2.
export function TriagemCartao() {
  const { respostas, atualizar, abrir } = useTriagem();
  const [temErro, setTemErro] = useState(false);

  function handleContinuar() {
    if (!respostas.area) {
      setTemErro(true);
      return;
    }
    abrir(1);
  }

  return (
    <div
      data-tone="light"
      className="flex flex-col gap-5 rounded-md bg-ivory p-5 text-navy-900 md:gap-[22px] md:p-8"
    >
      <p className="text-sm font-medium text-graphite">{TRIAGEM_TEXTO.passo}</p>
      <div
        role="progressbar"
        aria-label="Progresso da triagem"
        aria-valuemin={0}
        aria-valuemax={TRIAGEM_FLUXO.total}
        aria-valuenow={1}
        className="h-1.5 rounded-full bg-rule-light"
      >
        <div className="h-1.5 w-1/4 rounded-full bg-gold-500" />
      </div>

      <fieldset className="flex flex-col gap-5 md:gap-[22px]">
        <legend className="mb-5 font-serif text-[32px] leading-[1.1] font-medium md:mb-[22px] md:text-[38px]">
          {TRIAGEM_TEXTO.pergunta}
        </legend>
        <PassoOpcoes
          name="area-cartao"
          opcoes={AREAS_TRIAGEM.map((area) => ({ id: area.id, rotulo: area.rotulo }))}
          valor={respostas.area}
          onChange={(id) => {
            atualizar({ area: id as AreaId });
            setTemErro(false);
          }}
          hasError={temErro}
          describedBy={temErro ? "erro-area-cartao" : undefined}
        />
        {temErro && (
          <p id="erro-area-cartao" role="alert" className="text-sm font-medium text-danger">
            {TRIAGEM_FLUXO.erroOpcao}
          </p>
        )}
      </fieldset>

      <button
        type="button"
        onClick={handleContinuar}
        className={cn(buttonVariants({ variant: "navy", size: "cta" }), "w-full")}
      >
        {TRIAGEM_TEXTO.botao}
      </button>
      <p className="text-[13px] leading-[1.45] text-graphite">{TRIAGEM_TEXTO.aviso}</p>
    </div>
  );
}
