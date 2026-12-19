import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeader } from "@/components/shared/section-header";
import { CONTATO_TEXTO } from "@/config/conteudo";
import { siteConfig } from "@/config/site";

export function Contato() {
  return (
    <Section id="contato" tone="navy-700" labelledBy="contato-titulo" containerClassName="flex flex-col gap-7">
      <SectionHeader
        id="contato-titulo"
        eyebrow={CONTATO_TEXTO.eyebrow}
        title={CONTATO_TEXTO.titulo}
        text={CONTATO_TEXTO.texto}
        isDark
      />
      <Reveal delay={0.15} className="flex flex-col gap-3.5 sm:flex-row">
        <a href="#triagem" className={buttonVariants({ variant: "gold", size: "cta" })}>
          {CONTATO_TEXTO.ctaPrincipal}
        </a>
        <a
          href={siteConfig.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline-gold", size: "cta" })}
        >
          {CONTATO_TEXTO.ctaWhatsapp}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Reveal>
      <p className="text-[15px] leading-[1.55] text-mist">
        WhatsApp {siteConfig.whatsapp.display} · {siteConfig.email} · {siteConfig.address}{" "}
        {CONTATO_TEXTO.notaDados}
      </p>
    </Section>
  );
}
