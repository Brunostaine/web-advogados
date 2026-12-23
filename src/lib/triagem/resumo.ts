import {
  HORARIOS,
  URGENCIAS,
  buscarArea,
  buscarRotulo,
  type AreaId,
  type HorarioId,
  type UrgenciaId,
} from "./dados";

export interface RespostasTriagem {
  area: AreaId | null;
  urgencia: UrgenciaId | null;
  situacao: string;
  nome: string;
  contato: string;
  horario: HorarioId | null;
  // Só vira true quando a pessoa marca o consentimento no passo 4.
  consentimento: boolean;
  // true só depois que o envio do passo 4 deu certo.
  enviado: boolean;
}

export const RESPOSTAS_INICIAIS: RespostasTriagem = {
  area: null,
  urgencia: null,
  situacao: "",
  nome: "",
  contato: "",
  horario: null,
  consentimento: false,
  enviado: false,
};

export interface LinhaResumo {
  rotulo: string;
  valor: string;
}

// Linhas do resumo mostrado na tela. Sem consentimento, nome, contato e horário ficam de fora.
export function montarLinhasResumo(respostas: RespostasTriagem): LinhaResumo[] {
  const linhas: LinhaResumo[] = [];
  if (respostas.area) linhas.push({ rotulo: "Área", valor: buscarArea(respostas.area).nomeResultado });
  if (respostas.urgencia) {
    linhas.push({ rotulo: "Urgência", valor: buscarRotulo(URGENCIAS, respostas.urgencia) });
  }
  if (respostas.situacao) linhas.push({ rotulo: "Situação", valor: respostas.situacao });
  if (respostas.consentimento) {
    linhas.push({ rotulo: "Nome", valor: respostas.nome });
    linhas.push({ rotulo: "Contato", valor: respostas.contato });
    if (respostas.horario) {
      linhas.push({ rotulo: "Melhor horário", valor: buscarRotulo(HORARIOS, respostas.horario) });
    }
  }
  return linhas;
}

// Texto que vai na mensagem do WhatsApp.
export function montarTextoWhatsapp(respostas: RespostasTriagem): string {
  const corpo = montarLinhasResumo(respostas)
    .map((linha) => `${linha.rotulo}: ${linha.valor}`)
    .join("\n");
  return `Olá! Fiz a triagem pelo site e gostaria de conversar.\n\n${corpo}`;
}

