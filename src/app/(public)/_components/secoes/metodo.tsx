import { RevealGroup, RevealItem, RevealLine } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { METODO, METODO_TEXTO } from "@/config/conteudo";

export function Metodo() {
  return (
    <Section id="metodo" tone="ivory" labelledBy="metodo-titulo" containerClassName="flex flex-col gap-9 lg:gap-16">
      <SectionHeader
        id="metodo-titulo"
        eyebrow={METODO_TEXTO.eyebrow}
        title={METODO_TEXTO.titulo}
      />

      <RevealGroup as="ol" className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {METODO.map((etapa) => (
          <RevealItem as="li" key={etapa.numero} className="flex flex-col gap-3">
            <RevealLine className="h-[3px] w-12 bg-gold-500" />
            <span aria-hidden="true" className="font-serif text-[44px] leading-[1.1] text-gold-800">
              {etapa.numero}
            </span>
            <h3 className="font-serif text-[30px] leading-[1.1] font-medium text-navy-900">
              {etapa.titulo}
            </h3>
            <p className="text-base leading-[1.6] text-graphite">{etapa.descricao}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
