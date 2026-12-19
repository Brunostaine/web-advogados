import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { FAQ, FAQ_TEXTO } from "@/config/conteudo";

export function Faq() {
  return (
    <Section
      id="perguntas"
      tone="ivory"
      labelledBy="perguntas-titulo"
      containerClassName="grid gap-9 lg:grid-cols-[420px_1fr] lg:gap-20"
    >
      <SectionHeader
        id="perguntas-titulo"
        eyebrow={FAQ_TEXTO.eyebrow}
        title={FAQ_TEXTO.titulo}
      />

      <Reveal delay={0.15}>
        <Accordion defaultValue={[FAQ[0].id]} className="w-full">
          {FAQ.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-b border-rule-light py-4">
              <AccordionTrigger className="text-lg leading-[1.4] text-navy-900">
                {item.pergunta}
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-1 text-base leading-[1.6] text-graphite">
                {item.resposta}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
