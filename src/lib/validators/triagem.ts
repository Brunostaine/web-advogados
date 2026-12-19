import { z } from "zod";
import { HORARIOS } from "@/lib/triagem/dados";

export const SITUACAO_MAX = 280;

const horarioIds = HORARIOS.map((horario) => horario.id) as [string, ...string[]];

export const situacaoSchema = z.object({
  situacao: z
    .string()
    .trim()
    .min(10, "Escreva ao menos uma frase para continuarmos.")
    .max(SITUACAO_MAX, `Use no máximo ${SITUACAO_MAX} caracteres.`),
});

function contatoValido(valor: string): boolean {
  if (valor.includes("@")) return z.email().safeParse(valor).success;
  const digitos = valor.replace(/\D/g, "");
  return digitos.length === 10 || digitos.length === 11;
}

export const contatoSchema = z.object({
  nome: z.string().trim().min(2, "Informe o seu nome.").max(80, "Use no máximo 80 caracteres."),
  contato: z
    .string()
    .trim()
    .refine(contatoValido, "Informe um WhatsApp com DDD ou um e-mail válido."),
  horario: z.enum(horarioIds, "Escolha o melhor horário."),
  consentimento: z.boolean().refine((valor) => valor, {
    message: "Para enviar, precisamos do seu consentimento. Se preferir, você pode ver o resultado sem enviar nada.",
  }),
});

export type SituacaoValores = z.infer<typeof situacaoSchema>;
export type ContatoValores = z.infer<typeof contatoSchema>;
