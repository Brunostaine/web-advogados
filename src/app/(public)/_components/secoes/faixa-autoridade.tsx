import { Container } from "@/components/shared/container";
import { Paralaxe } from "@/components/shared/paralaxe";
import { CountUp } from "@/components/shared/count-up";
import { INDICADORES, NOTA_INDICADORES } from "@/config/conteudo";
import { cn } from "@/lib/utils";

export function FaixaAutoridade() {
  return (
    <section
      aria-label="Indicadores do escritório (dados de exemplo)"
      data-tone="dark"
      className="relative overflow-hidden bg-navy-800 text-cream"
    >
      <Paralaxe
        isDecorative
        distancia={50}
        className="pointer-events-none absolute -top-16 right-4 hidden font-serif text-[300px] leading-none text-navy-700/60 select-none md:block"
      >
        §
      </Paralaxe>
      <Container className="relative flex flex-col gap-7 pt-11 pb-9">
        <dl className="grid gap-6 md:grid-cols-3 md:gap-0">
          {INDICADORES.map((indicador, index) => (
            <div
              key={indicador.rotulo}
              className={cn(
                "flex flex-col-reverse gap-1",
                index > 0 && "md:border-l md:border-rule-dark md:pl-8",
              )}
            >
              <dt className="text-[15px] text-mist">{indicador.rotulo}</dt>
              <dd className="font-serif text-[56px] leading-[1.05] text-gold-300">
                <CountUp valor={indicador.valor} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-xs leading-normal text-mist">{NOTA_INDICADORES}</p>
      </Container>
    </section>
  );
}
