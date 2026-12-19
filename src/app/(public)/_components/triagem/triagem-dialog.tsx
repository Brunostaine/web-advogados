"use client";

import * as m from "motion/react-m";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { TRIAGEM_FLUXO, TRIAGEM_TEXTO } from "@/config/conteudo";
import { siteConfig } from "@/config/site";
import { AREAS_TRIAGEM, URGENCIAS, buscarArea, type AreaId, type UrgenciaId } from "@/lib/triagem/dados";
import { EASE, DURACAO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { PassoContato } from "./passo-contato";
import { PassoOpcoes } from "./passo-opcoes";
import { PassoSituacao } from "./passo-situacao";
import { Resultado } from "./resultado";
import { PASSO_RESULTADO, useTriagem } from "./triagem-provider";

function tituloDoPasso(passo: number, area: AreaId | null): string {
  if (passo === 0) return TRIAGEM_TEXTO.pergunta;
  if (passo === 1) return TRIAGEM_FLUXO.urgencia.pergunta;
  if (passo === 2) return TRIAGEM_FLUXO.situacao.pergunta;
  if (passo === 3) return TRIAGEM_FLUXO.contato.pergunta;
  const nome = area ? buscarArea(area).nomeResultado : "";
  return `${TRIAGEM_FLUXO.resultado.tituloPrefixo} ${nome}`;
}

export function TriagemDialog() {
  const { aberto, fechar, passo, irPara, respostas, atualizar } = useTriagem();
  const [temErro, setTemErro] = useState(false);
  const noResultado = passo === PASSO_RESULTADO;
  const numeroDoPasso = Math.min(passo + 1, TRIAGEM_FLUXO.total);

  function handleContinuarOpcao() {
    const valor = passo === 0 ? respostas.area : respostas.urgencia;
    if (!valor) {
      setTemErro(true);
      return;
    }
    setTemErro(false);
    irPara(passo + 1);
  }

  return (
    <Dialog open={aberto} onOpenChange={(open) => !open && fechar()}>
      <DialogContent
        data-tone="light"
        className="max-h-[92dvh] max-w-[calc(100%-1.5rem)] gap-5 overflow-y-auto rounded-md bg-ivory p-5 text-navy-900 ring-0 sm:max-w-[600px] md:p-8"
      >
        <div className="flex flex-col gap-3 pr-10">
          <p className="text-sm font-medium text-graphite">
            {noResultado
              ? TRIAGEM_FLUXO.resultado.eyebrow
              : `Passo ${numeroDoPasso} de ${TRIAGEM_FLUXO.total}`}
          </p>
          <div
            role="progressbar"
            aria-label="Progresso da triagem"
            aria-valuemin={0}
            aria-valuemax={TRIAGEM_FLUXO.total}
            aria-valuenow={noResultado ? TRIAGEM_FLUXO.total : numeroDoPasso}
            className="h-1.5 rounded-full bg-rule-light"
          >
            <div
              className="h-1.5 origin-left rounded-full bg-gold-500 transition-transform duration-300"
              style={{ transform: `scaleX(${(noResultado ? TRIAGEM_FLUXO.total : numeroDoPasso) / TRIAGEM_FLUXO.total})` }}
            />
          </div>
        </div>

        <DialogTitle className="font-serif text-[30px] leading-[1.1] font-medium md:text-[36px]">
          {tituloDoPasso(passo, respostas.area)}
        </DialogTitle>
        <DialogDescription className="sr-only">{TRIAGEM_TEXTO.aviso}</DialogDescription>

        {/* A key faz o conteúdo remontar a cada passo e entrar deslizando (só entrada, sem saída). */}
        <m.div
          key={passo}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: DURACAO.curta, ease: EASE }}
        >
          {passo === 0 && (
            <PassoBloco
              temErro={temErro}
              onContinuar={handleContinuarOpcao}
              conteudo={
                <PassoOpcoes
                  name="area"
                  opcoes={AREAS_TRIAGEM.map((area) => ({ id: area.id, rotulo: area.rotulo }))}
                  valor={respostas.area}
                  onChange={(id) => {
                    atualizar({ area: id as AreaId });
                    setTemErro(false);
                  }}
                  hasError={temErro}
                  describedBy={temErro ? "erro-opcao" : undefined}
                />
              }
            />
          )}

          {passo === 1 && (
            <PassoBloco
              temErro={temErro}
              onContinuar={handleContinuarOpcao}
              onVoltar={() => irPara(0)}
              conteudo={
                <>
                  <PassoOpcoes
                    name="urgencia"
                    opcoes={URGENCIAS}
                    valor={respostas.urgencia}
                    onChange={(id) => {
                      atualizar({ urgencia: id as UrgenciaId });
                      setTemErro(false);
                    }}
                    hasError={temErro}
                    describedBy={temErro ? "erro-opcao" : undefined}
                  />
                  {respostas.urgencia === "prazo" && (
                    <div role="status" className="rounded-sm border-l-4 border-gold-800 bg-gold-50 p-4 text-[15px] leading-[1.5]">
                      <p>{TRIAGEM_FLUXO.urgencia.aviso}</p>
                      <a
                        href={siteConfig.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-11 items-center font-medium underline underline-offset-4"
                      >
                        {TRIAGEM_FLUXO.urgencia.avisoLink}
                      </a>
                    </div>
                  )}
                </>
              }
            />
          )}

          {passo === 2 && <PassoSituacao />}
          {passo === 3 && <PassoContato />}
          {passo === PASSO_RESULTADO && <Resultado />}
        </m.div>
      </DialogContent>
    </Dialog>
  );
}

interface PassoBlocoProps {
  conteudo: React.ReactNode;
  temErro: boolean;
  onContinuar: () => void;
  onVoltar?: () => void;
}

function PassoBloco({ conteudo, temErro, onContinuar, onVoltar }: PassoBlocoProps) {
  return (
    <div className="flex flex-col gap-5">
      {conteudo}
      {temErro && (
        <p id="erro-opcao" role="alert" className="text-sm font-medium text-danger">
          {TRIAGEM_FLUXO.erroOpcao}
        </p>
      )}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {onVoltar && (
          <button
            type="button"
            onClick={onVoltar}
            className={cn(buttonVariants({ variant: "outline-gold", size: "cta" }), "text-navy-900")}
          >
            {TRIAGEM_FLUXO.voltar}
          </button>
        )}
        <button
          type="button"
          onClick={onContinuar}
          className={cn(buttonVariants({ variant: "navy", size: "cta" }), !onVoltar && "w-full")}
        >
          {TRIAGEM_FLUXO.continuar}
        </button>
      </div>
    </div>
  );
}
