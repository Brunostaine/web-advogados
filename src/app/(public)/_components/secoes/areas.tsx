import { buttonVariants } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { AREAS, AREAS_TEXTO } from "@/config/conteudo";

export function Areas() {
  return (
    <Section id="areas" tone="ivory" labelledBy="areas-titulo" containerClassName="flex flex-col gap-9 lg:gap-16">
      <SectionHeader
        id="areas-titulo"
        eyebrow={AREAS_TEXTO.eyebrow}
        title={AREAS_TEXTO.titulo}
        text={AREAS_TEXTO.texto}
      />

      <RevealGroup as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((area) => (
          <RevealItem
            as="li"
            key={area.numero}
            className="flex flex-col gap-3.5 rounded-sm border border-rule-light bg-white p-7 transition-[translate,border-color] duration-300 motion-safe:hover:-translate-y-1 hover:border-gold-500"
          >
            <span aria-hidden="true" className="font-serif text-[44px] leading-[1.05] text-gold-800">
              {area.numero}
            </span>
            <h3 className="font-serif text-[30px] leading-[1.1] font-medium text-navy-900">
              {area.titulo}
            </h3>
            <p className="text-base leading-[1.6] text-graphite">{area.descricao}</p>
            <a
              href="#triagem"
              className="mt-auto inline-flex min-h-11 items-center text-[15px] font-medium text-navy-900 underline"
            >
              {AREAS_TEXTO.link}
              <span className="sr-only">: {area.titulo}</span>
            </a>
          </RevealItem>
        ))}

        <RevealItem as="li" className="flex flex-col justify-center gap-4 rounded-sm bg-navy-900 p-7 text-cream">
          <h3 className="font-serif text-[32px] leading-[1.1] font-medium">
            {AREAS_TEXTO.cardFinalTitulo}
          </h3>
          <p className="text-base leading-[1.6] text-mist">{AREAS_TEXTO.cardFinalTexto}</p>
          <a
            href="#triagem"
            className={buttonVariants({ variant: "gold", size: "cta", className: "w-full" })}
          >
            {AREAS_TEXTO.cardFinalBotao}
          </a>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
