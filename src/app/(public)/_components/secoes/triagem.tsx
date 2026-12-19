import { CheckIcon } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { TRIAGEM_TEXTO } from "@/config/conteudo";
import { TriagemCartao } from "../triagem/triagem-cartao";

export function Triagem() {
  return (
    <Section
      id="triagem"
      tone="navy-900"
      labelledBy="triagem-titulo"
      containerClassName="grid gap-12 lg:grid-cols-[1fr_560px] lg:items-center lg:gap-20"
    >
      <Reveal className="flex flex-col gap-7">
        <SectionHeader
          id="triagem-titulo"
          eyebrow={TRIAGEM_TEXTO.eyebrow}
          title={TRIAGEM_TEXTO.titulo}
          text={TRIAGEM_TEXTO.texto}
          isDark
        />
        <ul className="flex flex-col gap-4">
          {TRIAGEM_TEXTO.beneficios.map((beneficio) => (
            <li key={beneficio} className="flex items-center gap-3.5 text-[17px] leading-[1.5] text-cream">
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-900"
              >
                <CheckIcon className="size-3.5" strokeWidth={3} />
              </span>
              {beneficio}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15}>
        <TriagemCartao />
      </Reveal>
    </Section>
  );
}
