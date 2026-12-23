"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { enviarTriagem } from "../../_actions/enviar-triagem";
import { TRIAGEM_FLUXO } from "@/config/conteudo";
import { siteConfig } from "@/config/site";
import { HORARIOS, type HorarioId } from "@/lib/triagem/dados";
import { cn } from "@/lib/utils";
import { contatoSchema, type ContatoValores } from "@/lib/validators/triagem";
import { PASSO_RESULTADO, useTriagem } from "./triagem-provider";
import { PassoOpcoes } from "./passo-opcoes";

const campoClasse =
  "h-12 rounded-sm border-rule-light bg-white px-3.5 text-base text-navy-900 placeholder:text-graphite/75";

export function PassoContato() {
  const { respostas, atualizar, irPara } = useTriagem();
  const textos = TRIAGEM_FLUXO.contato;
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);
  const [campoIsca, setCampoIsca] = useState("");
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContatoValores>({
    resolver: zodResolver(contatoSchema),
    defaultValues: {
      nome: respostas.nome,
      contato: respostas.contato,
      horario: respostas.horario ?? undefined,
      consentimento: respostas.consentimento,
    },
  });

  async function onSubmit(valores: ContatoValores) {
    setErroEnvio(null);
    let resultado;
    try {
      resultado = await enviarTriagem({ ...respostas, ...valores }, campoIsca);
    } catch {
      resultado = { ok: false, erro: textos.erroEnvio } as const;
    }
    if (!resultado.ok) {
      setErroEnvio(resultado.erro);
      return;
    }
    atualizar({
      nome: valores.nome,
      contato: valores.contato,
      horario: valores.horario as HorarioId,
      consentimento: true,
      enviado: true,
    });
    irPara(PASSO_RESULTADO);
  }

  // Quem não quer enviar nada vê o resultado sem guardar nome, contato nem consentimento.
  function handleSemEnviar() {
    atualizar({ nome: "", contato: "", horario: null, consentimento: false, enviado: false });
    irPara(PASSO_RESULTADO);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      {/* Campo-isca: invisível para pessoas, robôs costumam preencher. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Não preencha este campo
          <input type="text" name="site" tabIndex={-1} autoComplete="off" value={campoIsca} onChange={(e) => setCampoIsca(e.target.value)} />
        </label>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="triagem-nome" className="text-[15px] text-navy-900">
          {textos.nome}
        </Label>
        <Input
          id="triagem-nome"
          autoComplete="name"
          placeholder={textos.nomeExemplo}
          aria-invalid={errors.nome ? true : undefined}
          aria-describedby="triagem-nome-erro"
          className={campoClasse}
          {...register("nome")}
        />
        <p id="triagem-nome-erro" role="alert" className="text-sm font-medium text-danger empty:hidden">
          {errors.nome?.message}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="triagem-contato" className="text-[15px] text-navy-900">
          {textos.contato}
        </Label>
        <Input
          id="triagem-contato"
          autoComplete="email"
          placeholder={textos.contatoExemplo}
          aria-invalid={errors.contato ? true : undefined}
          aria-describedby="triagem-contato-ajuda triagem-contato-erro"
          className={campoClasse}
          {...register("contato")}
        />
        <p id="triagem-contato-ajuda" className="text-[13px] leading-[1.45] text-graphite">
          {textos.contatoAjuda}
        </p>
        <p id="triagem-contato-erro" role="alert" className="text-sm font-medium text-danger empty:hidden">
          {errors.contato?.message}
        </p>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-[15px] font-medium text-navy-900">{textos.horario}</legend>
        <Controller
          name="horario"
          control={control}
          render={({ field }) => (
            <PassoOpcoes
              name="horario"
              opcoes={HORARIOS}
              valor={field.value ?? null}
              onChange={field.onChange}
              hasError={Boolean(errors.horario)}
              describedBy="triagem-horario-erro"
            />
          )}
        />
        <p id="triagem-horario-erro" role="alert" className="text-sm font-medium text-danger empty:hidden">
          {errors.horario?.message}
        </p>
      </fieldset>

      <div className="flex flex-col gap-2">
        <Controller
          name="consentimento"
          control={control}
          render={({ field }) => (
            <label
              className={cn(
                "flex cursor-pointer items-start gap-3.5 rounded-sm border-2 border-gold-800 bg-gold-50 p-4 text-[15px] leading-[1.5]",
                errors.consentimento && "border-danger",
              )}
            >
              <Checkbox
                checked={field.value}
                onCheckedChange={(marcado) => field.onChange(marcado)}
                onBlur={field.onBlur}
                aria-invalid={errors.consentimento ? true : undefined}
                aria-describedby="triagem-consentimento-erro"
                className="mt-0.5 size-5 shrink-0 rounded-[4px] border-gold-800 bg-white data-checked:border-navy-900 data-checked:bg-navy-900 data-checked:text-gold-300"
              />
              <span>
                {textos.consentimento} {siteConfig.privacyEmail}.{" "}
                <Link
                  href="/politica-de-privacidade"
                  target="_blank"
                  className="font-medium underline underline-offset-2"
                >
                  {textos.politica}
                </Link>
              </span>
            </label>
          )}
        />
        <p id="triagem-consentimento-erro" role="alert" className="text-sm font-medium text-danger empty:hidden">
          {errors.consentimento?.message}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {erroEnvio && (
          <p role="alert" className="text-sm font-medium text-danger">
            {erroEnvio}{" "}
            <a href={siteConfig.whatsapp.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {TRIAGEM_FLUXO.urgencia.avisoLink}
            </a>
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(buttonVariants({ variant: "navy", size: "cta" }), "w-full")}
        >
          {isSubmitting ? textos.enviando : textos.botao}
        </button>
        <button
          type="button"
          onClick={handleSemEnviar}
          className="min-h-11 text-[15px] font-medium text-navy-900 underline underline-offset-4"
        >
          {textos.semEnviar}
        </button>
        <button
          type="button"
          onClick={() => irPara(2)}
          className="min-h-11 text-[15px] font-medium text-graphite underline underline-offset-4"
        >
          {TRIAGEM_FLUXO.voltar}
        </button>
      </div>
    </form>
  );
}
