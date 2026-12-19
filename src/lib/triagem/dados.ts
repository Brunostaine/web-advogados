// Dados da triagem: áreas, urgências, horários e a lista "o que levar".
// Textos de apoio: docs/textos-do-site.md. Listas por área são de caráter informativo
// e devem passar pela revisão do Jurídico antes de qualquer uso real.

export type AreaId = "trabalhista" | "familia" | "empresarial" | "consumidor" | "previdenciario";
export type UrgenciaId = "prazo" | "semanas" | "informar";
export type HorarioId = "manha" | "tarde" | "noite";

export interface Area {
  id: AreaId;
  rotulo: string;
  // Nome usado no título do resultado.
  nomeResultado: string;
  oQueLevar: string[];
}

export interface OpcaoSimples<T extends string> {
  id: T;
  rotulo: string;
}

export const AREAS_TRIAGEM: Area[] = [
  {
    id: "trabalhista",
    rotulo: "Trabalhista",
    nomeResultado: "Direito do Trabalho",
    oQueLevar: [
      "Documento pessoal com foto e CPF",
      "Carteira de trabalho (física ou digital)",
      "Contrato de trabalho, holerites e comprovantes de pagamento",
      "Termo de rescisão ou comunicado de desligamento, se houver",
      "Mensagens, e-mails e papéis ligados ao caso",
    ],
  },
  {
    id: "familia",
    rotulo: "Família e sucessões",
    nomeResultado: "Família e Sucessões",
    oQueLevar: [
      "Documento pessoal com foto",
      "Certidões de casamento e de nascimento dos filhos",
      "Comprovantes de renda e despesas",
      "Documentos de bens (imóveis e veículos)",
      "Mensagens e papéis ligados ao caso",
    ],
  },
  {
    id: "empresarial",
    rotulo: "Empresarial e contratos",
    nomeResultado: "Direito Empresarial",
    oQueLevar: [
      "Documento pessoal com foto dos sócios ou do representante",
      "Contrato social e alterações, se houver",
      "Contratos, propostas e aditivos ligados ao caso",
      "Notas fiscais, comprovantes e cobranças",
      "E-mails e mensagens trocados com a outra parte",
    ],
  },
  {
    id: "consumidor",
    rotulo: "Consumidor",
    nomeResultado: "Direito do Consumidor",
    oQueLevar: [
      "Documento pessoal com foto e CPF",
      "Contrato, proposta ou termo de adesão do serviço ou produto",
      "Notas fiscais, faturas e comprovantes de pagamento",
      "Protocolos de atendimento, e-mails e prints de conversas",
      "Fotos ou laudos do problema, se houver",
    ],
  },
  {
    id: "previdenciario",
    rotulo: "Previdenciário",
    nomeResultado: "Previdenciário",
    oQueLevar: [
      "Documento pessoal com foto e CPF",
      "Extrato do CNIS e carteiras de trabalho",
      "Carta de concessão ou de indeferimento do benefício, se houver",
      "Laudos, exames e receitas médicas, quando o caso envolver saúde",
      "Comprovantes de contribuição e de tempo de serviço",
    ],
  },
];

export const URGENCIAS: OpcaoSimples<UrgenciaId>[] = [
  { id: "prazo", rotulo: "Sim, já existe um prazo ou audiência" },
  { id: "semanas", rotulo: "Sim, nas próximas semanas" },
  { id: "informar", rotulo: "Não, quero me informar primeiro" },
];

export const HORARIOS: OpcaoSimples<HorarioId>[] = [
  { id: "manha", rotulo: "Manhã" },
  { id: "tarde", rotulo: "Tarde" },
  { id: "noite", rotulo: "Noite" },
];

export function buscarArea(id: AreaId): Area {
  const area = AREAS_TRIAGEM.find((item) => item.id === id);
  if (!area) throw new Error(`Área desconhecida: ${id}`);
  return area;
}

export function buscarRotulo<T extends string>(lista: OpcaoSimples<T>[], id: T): string {
  return lista.find((item) => item.id === id)?.rotulo ?? "";
}
