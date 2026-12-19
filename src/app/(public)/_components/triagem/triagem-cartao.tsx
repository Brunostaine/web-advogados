import { buttonVariants } from "@/components/ui/button";
import { TRIAGEM_TEXTO } from "@/config/conteudo";

// Etapa 5: cartão do passo 1 da triagem, só a parte visual (HTML nativo, sem JavaScript).
// Os botões ainda não fazem nada: o fluxo completo (passos, validação, resultado e
// envio) entra na Etapa 6, com o provider e o diálogo descritos em docs/arquitetura.md.
export function TriagemCartao() {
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
        aria-valuemax={4}
        aria-valuenow={1}
        className="h-1.5 rounded-full bg-rule-light"
      >
        <div className="h-1.5 w-1/4 rounded-full bg-gold-500" />
      </div>

      <fieldset className="flex flex-col gap-5 md:gap-[22px]">
        <legend className="mb-5 font-serif text-[32px] leading-[1.1] font-medium md:mb-[22px] md:text-[38px]">
          {TRIAGEM_TEXTO.pergunta}
        </legend>

        <div className="flex flex-col gap-2.5">
          {TRIAGEM_TEXTO.opcoes.map((opcao) => (
            <label
              key={opcao}
              className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded-sm border border-rule-light bg-white px-[18px] py-4 text-[17px] font-medium has-checked:border-gold-800 has-checked:bg-gold-50 has-checked:ring-1 has-checked:ring-gold-800"
            >
              <input type="radio" name="area" value={opcao} className="peer sr-only" />
              <span
                aria-hidden="true"
                className="flex size-[22px] shrink-0 items-center justify-center rounded-full border-2 border-gold-800 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-navy-900 peer-checked:[&>span]:scale-100"
              >
                <span className="size-2.5 scale-0 rounded-full bg-gold-800 transition-transform" />
              </span>
              {opcao}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        className={buttonVariants({ variant: "navy", size: "cta", className: "w-full" })}
      >
        {TRIAGEM_TEXTO.botao}
      </button>
      <p className="text-[13px] leading-[1.45] text-graphite">{TRIAGEM_TEXTO.aviso}</p>
    </div>
  );
}
