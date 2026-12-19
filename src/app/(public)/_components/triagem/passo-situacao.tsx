"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TRIAGEM_FLUXO } from "@/config/conteudo";
import { SITUACAO_MAX, situacaoSchema, type SituacaoValores } from "@/lib/validators/triagem";
import { cn } from "@/lib/utils";
import { useTriagem } from "./triagem-provider";

export function PassoSituacao() {
  const { respostas, atualizar, irPara } = useTriagem();
  const textos = TRIAGEM_FLUXO.situacao;
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SituacaoValores>({
    resolver: zodResolver(situacaoSchema),
    defaultValues: { situacao: respostas.situacao },
  });
  const tamanho = useWatch({ control, name: "situacao" })?.length ?? 0;

  function onSubmit(valores: SituacaoValores) {
    atualizar({ situacao: valores.situacao });
    irPara(3);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor="triagem-situacao" className="text-[15px] text-navy-900">
          {textos.rotulo}
        </Label>
        <Textarea
          id="triagem-situacao"
          rows={4}
          maxLength={SITUACAO_MAX}
          placeholder={textos.exemplo}
          aria-invalid={errors.situacao ? true : undefined}
          aria-describedby="triagem-situacao-ajuda triagem-situacao-erro"
          className="min-h-28 rounded-sm border-rule-light bg-white px-3.5 py-3 text-base text-navy-900 placeholder:text-graphite/75"
          {...register("situacao")}
        />
        <div className="flex items-start justify-between gap-4 text-[13px] leading-[1.45] text-graphite">
          <p id="triagem-situacao-ajuda">{textos.ajuda}</p>
          <p aria-live="off" className="shrink-0 tabular-nums">
            {tamanho}/{SITUACAO_MAX}
          </p>
        </div>
        <p id="triagem-situacao-erro" role="alert" className="text-sm font-medium text-danger empty:hidden">
          {errors.situacao?.message}
        </p>
      </div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => irPara(1)}
          className={cn(buttonVariants({ variant: "outline-gold", size: "cta" }), "text-navy-900")}
        >
          {TRIAGEM_FLUXO.voltar}
        </button>
        <button type="submit" className={cn(buttonVariants({ variant: "navy", size: "cta" }))}>
          {TRIAGEM_FLUXO.continuar}
        </button>
      </div>
    </form>
  );
}
