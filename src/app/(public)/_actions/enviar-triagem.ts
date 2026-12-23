"use server";

import { headers } from "next/headers";
import { envioSchema } from "@/lib/validators/triagem";

export type ResultadoEnvio = { ok: true } | { ok: false; erro: string };

const LIMITE = 5;
const JANELA_MS = 10 * 60 * 1000;
// shortcut: contador em memória, não é durável em serverless (cada instância tem o seu); trocar por regra do WAF da Vercel no deploy.
const tentativas = new Map<string, number[]>();

function passouDoLimite(ip: string): boolean {
  const agora = Date.now();
  // Limpa quem já saiu da janela, para o mapa não crescer sem fim.
  for (const [chave, marcas] of tentativas) {
    if (marcas.every((t) => agora - t >= JANELA_MS)) tentativas.delete(chave);
  }
  const recentes = (tentativas.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  recentes.push(agora);
  tentativas.set(ip, recentes);
  return recentes.length > LIMITE;
}

// Envio simulado: valida tudo no servidor e responde sucesso. Nada é enviado, guardado nem registrado em log.
// Para enviar de verdade, o e-mail (Resend) entra no lugar do comentário abaixo.
export async function enviarTriagem(dados: unknown, campoIsca: string): Promise<ResultadoEnvio> {
  // Robôs preenchem o campo escondido: respondemos "ok" sem fazer nada, para não dar pista.
  if (campoIsca) return { ok: true };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  if (passouDoLimite(ip)) {
    return { ok: false, erro: "Muitas tentativas seguidas. Aguarde alguns minutos ou fale pelo WhatsApp." };
  }

  const resultado = envioSchema.safeParse(dados);
  if (!resultado.success) {
    return { ok: false, erro: "Não conseguimos validar os dados. Revise as respostas e tente de novo." };
  }

  // Aqui entraria o envio do e-mail (Resend) com resultado.data.
  return { ok: true };
}
