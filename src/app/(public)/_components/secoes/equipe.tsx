import { Paralaxe } from "@/components/shared/paralaxe";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { EQUIPE, EQUIPE_TEXTO } from "@/config/conteudo";

export function Equipe() {
  return (
    <Section id="equipe" tone="navy-800" labelledBy="equipe-titulo" containerClassName="flex flex-col gap-9 lg:gap-16">
      <SectionHeader
        id="equipe-titulo"
        eyebrow={EQUIPE_TEXTO.eyebrow}
        title={EQUIPE_TEXTO.titulo}
        text={EQUIPE_TEXTO.texto}
        isDark
      />

      <RevealGroup as="ul" className="grid gap-6 md:grid-cols-3">
        {EQUIPE.map((socio) => (
          <RevealItem
            as="li"
            key={socio.nome}
            className="flex items-center gap-4 overflow-hidden rounded-sm border border-rule-dark bg-navy-900 md:flex-col md:items-stretch md:gap-0"
          >
            {/* Retrato ilustrativo: troca por foto real (next/image) na versão final */}
            <div
              aria-hidden="true"
              className="flex h-[132px] w-[104px] shrink-0 items-center justify-center overflow-hidden bg-navy-700 md:h-[220px] md:w-auto lg:h-[340px]"
            >
              {/* Move-se mais que o cartão: dá profundidade ao retrato (vale para a foto real depois) */}
              <Paralaxe distancia={16}>
                <span className="font-serif text-[40px] leading-none text-gold-300 md:text-[80px]">
                  {socio.iniciais}
                </span>
              </Paralaxe>
            </div>
            <div className="flex flex-col gap-1.5 py-3 pr-3 md:p-6 md:pb-7">
              <h3 className="font-serif text-[26px] leading-[1.1] font-medium text-cream">
                {socio.nome}
              </h3>
              <p className="text-[15px] leading-snug text-mist">{socio.funcao}</p>
              <p className="text-[13px] text-mist">{socio.registro}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
