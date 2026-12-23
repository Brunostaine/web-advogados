"use client";

import { buttonVariants } from "@/components/ui/button";
import { TRIAGEM_FLUXO } from "@/config/conteudo";
import { siteConfig } from "@/config/site";
import { buscarArea } from "@/lib/triagem/dados";
import { montarLinhasResumo, montarTextoWhatsapp } from "@/lib/triagem/resumo";
import { cn } from "@/lib/utils";
import { linkWhatsapp } from "@/utils/link-whatsapp";
import { useTriagem } from "./triagem-provider";

export function Resultado() {
  const { respostas, reiniciar } = useTriagem();
  const textos = TRIAGEM_FLUXO.resultado;

  if (!respostas.area) return null;
  const area = buscarArea(respostas.area);
  const linhas = montarLinhasResumo(respostas);
  const podeEnviar = respostas.consentimento;

  return (
    <div className="flex flex-col gap-5">
      {respostas.enviado && (
        <div role="status" className="rounded-sm border-l-4 border-gold-800 bg-gold-50 p-4">
          <p className="font-serif text-2xl font-medium">{textos.enviadoTitulo}</p>
          <p className="mt-1 text-[15px] leading-[1.5]">{textos.enviadoTexto}</p>
        </div>
      )}
      <p className="text-[15px] leading-[1.6] text-graphite">{textos.texto}</p>

      <section aria-labelledby="levar-titulo" className="rounded-sm border border-rule-light bg-white p-4 md:p-5">
        <h3 id="levar-titulo" className="mb-3 font-serif text-2xl font-medium">
          {textos.levarTitulo}
        </h3>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-[1.5] marker:text-gold-800">
          {area.oQueLevar.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="resumo-titulo" className="rounded-sm border border-rule-light bg-white p-4 md:p-5">
        <h3 id="resumo-titulo" className="mb-3 font-serif text-2xl font-medium">
          {textos.resumoTitulo}
        </h3>
        <dl className="flex flex-col gap-2.5 text-[15px] leading-[1.5]">
          {linhas.map((linha) => (
            <div key={linha.rotulo} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
              <dt className="shrink-0 font-medium sm:w-32">{linha.rotulo}</dt>
              <dd className="break-words text-graphite">{linha.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-col gap-3">
        {podeEnviar && (
          <a
            href={linkWhatsapp(siteConfig.whatsapp.number, montarTextoWhatsapp(respostas))}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "navy", size: "cta" }), "w-full")}
          >
            {textos.whatsapp}
          </a>
        )}
        <button
          type="button"
          onClick={reiniciar}
          className={cn(buttonVariants({ variant: "outline-gold", size: "cta" }), "w-full text-navy-900")}
        >
          {textos.refazer}
        </button>
        <p className="text-[13px] leading-[1.45] text-graphite">
          {podeEnviar ? textos.avisoWhatsapp : textos.avisoSemEnvio}
        </p>
      </div>
    </div>
  );
}
