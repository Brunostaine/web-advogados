// Textos do site. Fonte: docs/textos-do-site.md (já conferido pelo Jurídico
// contra o Provimento 205/2021 da OAB). Nomes, números e registros são de exemplo.
// Qualquer mudança de texto deve passar pela revisão do Jurídico.

export interface NavLink {
  label: string;
  href: string;
}

export interface Indicador {
  valor: string;
  rotulo: string;
}

export interface Area {
  numero: string;
  titulo: string;
  descricao: string;
}

export interface Etapa {
  numero: string;
  titulo: string;
  descricao: string;
}

export interface Socio {
  iniciais: string;
  nome: string;
  funcao: string;
  registro: string;
}

export interface Pergunta {
  id: string;
  pergunta: string;
  resposta: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Áreas", href: "#areas" },
  { label: "Triagem", href: "#triagem" },
  { label: "Método", href: "#metodo" },
  { label: "Equipe", href: "#equipe" },
  { label: "Perguntas", href: "#perguntas" },
];

export const HERO = {
  eyebrow: "Advocacia consultiva e contenciosa",
  tituloAntes: "Orientação jurídica ",
  tituloDestaque: "clara",
  tituloDepois: ", do primeiro contato à decisão.",
  texto:
    "Atendimento próximo, linguagem simples e análise criteriosa em cada etapa. Se preferir, comece pela triagem e chegue à primeira conversa com as informações organizadas.",
  ctaPrincipal: "Organizar meu caso",
  ctaSecundario: "Ver áreas de atuação",
  microtexto: "Informativo. Não substitui a consulta com um advogado.",
};

export const HERO_PREVIA = {
  eyebrow: "Triagem do caso",
  pergunta: "Qual é a sua situação?",
  opcoes: [
    { area: "trabalhista", rotulo: "Questão trabalhista" },
    { area: "familia", rotulo: "Família e sucessões" },
    { area: "empresarial", rotulo: "Contrato ou empresa" },
  ] as const,
  passo: "Passo 1 de 4",
};

export const INDICADORES: Indicador[] = [
  { valor: "25+", rotulo: "anos de atuação*" },
  { valor: "5", rotulo: "áreas de atuação" },
  { valor: "3", rotulo: "sócios*" },
];

export const NOTA_INDICADORES =
  "*Dados ilustrativos de demonstração. Só publicar números reais que o escritório consiga comprovar.";

export const AREAS_TEXTO = {
  eyebrow: "Áreas de atuação",
  titulo: "Cinco áreas de atuação.",
  texto: "Conheça as áreas em que atuamos e como cada atendimento começa.",
  link: "Saiba mais",
  cardFinalTitulo: "Não sabe qual é a sua área?",
  cardFinalTexto:
    "Responda a quatro perguntas e organize as informações do seu caso.",
  cardFinalBotao: "Organizar meu caso",
};

export const AREAS: Area[] = [
  {
    numero: "01",
    titulo: "Direito do Trabalho",
    descricao:
      "Orientação a trabalhadores e empresas sobre vínculos, verbas e rotinas trabalhistas.",
  },
  {
    numero: "02",
    titulo: "Família e Sucessões",
    descricao:
      "Divórcio, guarda, pensão, inventário e planejamento sucessório, com sensibilidade.",
  },
  {
    numero: "03",
    titulo: "Direito Empresarial",
    descricao:
      "Contratos, societário e prevenção de conflitos para empresas.",
  },
  {
    numero: "04",
    titulo: "Direito do Consumidor",
    descricao:
      "Análise de cobranças, contratos e serviços que não saíram como combinado.",
  },
  {
    numero: "05",
    titulo: "Previdenciário",
    descricao:
      "Aposentadorias, benefícios e revisões, com leitura cuidadosa do histórico.",
  },
];

export const TRIAGEM_TEXTO = {
  eyebrow: "Triagem do caso",
  titulo: "Organize as informações do seu caso.",
  texto:
    "Responda a quatro perguntas rápidas. Indicamos a área mais próxima e listamos os documentos que costumam ser úteis na primeira conversa.",
  beneficios: [
    "Indicamos a área do direito mais próxima do seu caso",
    "Você vê a lista de documentos que costumam ser úteis",
    "O resumo só é enviado se você escolher e concordar",
  ],
  passo: "Passo 1 de 4",
  pergunta: "Qual área mais se aproxima da sua situação?",
  opcoes: [
    "Trabalhista",
    "Família e sucessões",
    "Empresarial e contratos",
    "Consumidor",
    "Previdenciário",
  ],
  botao: "Continuar",
  aviso:
    "Informativo. Não substitui a consulta com um advogado. Nada é enviado sem o seu consentimento.",
};

export const METODO_TEXTO = {
  eyebrow: "Como trabalhamos",
  titulo: "Um atendimento em quatro etapas.",
};

export const METODO: Etapa[] = [
  {
    numero: "01",
    titulo: "Escuta",
    descricao:
      "Conversamos sem pressa para entender os fatos, seus objetivos e o que é mais importante para você.",
  },
  {
    numero: "02",
    titulo: "Análise",
    descricao:
      "Estudamos documentos e riscos e explicamos, em linguagem simples, os caminhos possíveis.",
  },
  {
    numero: "03",
    titulo: "Estratégia",
    descricao:
      "Definimos juntos a abordagem e os próximos passos, com prazos e responsabilidades claros.",
  },
  {
    numero: "04",
    titulo: "Acompanhamento",
    descricao:
      "Você é informado a cada etapa relevante, pelo canal que preferir.",
  },
];

export const EQUIPE_TEXTO = {
  eyebrow: "Nossa equipe",
  titulo: "Nossa equipe.",
  texto: "Perfis ilustrativos. Nomes, fotos e registros serão substituídos pelos reais.",
};

export const EQUIPE: Socio[] = [
  {
    iniciais: "HA",
    nome: "Dra. Helena Aurélio",
    funcao: "Sócia · Direito do Trabalho",
    registro: "OAB/UF 00.000 (exemplo)",
  },
  {
    iniciais: "MV",
    nome: "Dr. Marcos Vasconcelos",
    funcao: "Sócio · Direito Empresarial",
    registro: "OAB/UF 00.000 (exemplo)",
  },
  {
    iniciais: "LR",
    nome: "Dra. Letícia Ribeiro",
    funcao: "Sócia · Família e Sucessões",
    registro: "OAB/UF 00.000 (exemplo)",
  },
];

export const FAQ_TEXTO = {
  eyebrow: "Perguntas frequentes",
  titulo: "O que costuma ser perguntado.",
};

export const FAQ: Pergunta[] = [
  {
    id: "triagem-substitui-consulta",
    pergunta: "A triagem substitui uma consulta?",
    resposta:
      "Não. A triagem é informativa: organiza as informações do seu caso e indica a área mais próxima. A análise jurídica é feita por um advogado, em consulta.",
  },
  {
    id: "dados-armazenados",
    pergunta: "Meus dados ficam armazenados?",
    resposta:
      "O site não guarda as respostas da triagem. Elas só são enviadas se você escolher o WhatsApp ou o e-mail e concordar com o uso, conforme a Política de Privacidade.",
  },
  {
    id: "primeiro-atendimento",
    pergunta: "Como funciona o primeiro atendimento?",
    resposta:
      "Você escolhe o canal e o horário. Na conversa inicial ouvimos o seu caso e explicamos os próximos passos possíveis.",
  },
  {
    id: "regioes",
    pergunta: "Em quais regiões vocês atendem?",
    resposta: "[Informar a abrangência real do escritório.]",
  },
  {
    id: "retirar-consentimento",
    pergunta: "Posso retirar o meu consentimento?",
    resposta:
      "Sim, a qualquer momento, escrevendo para o e-mail de privacidade informado na Política de Privacidade.",
  },
];

export const CONTATO_TEXTO = {
  eyebrow: "Contato",
  titulo: "Fale com a nossa equipe.",
  texto: "Comece pela triagem ou entre em contato diretamente.",
  ctaPrincipal: "Organizar meu caso",
  ctaWhatsapp: "Falar pelo WhatsApp",
  notaDados: "(dados de exemplo)",
};

export const HEADER_CTA = "Entrar em contato";

export const RODAPE = {
  linkPrivacidade: "Política de privacidade",
  aviso:
    "Este site tem caráter informativo e não constitui promessa de resultado. [Redação final a confirmar pelo Jurídico, após checar se há norma da OAB mais nova que o Provimento 205/2021.]",
  demonstracao:
    "Projeto de demonstração, escritório fictício.",
};

// Textos do fluxo completo da triagem (passos 2 a 4 e resultado). Fonte: docs/textos-do-site.md.
export const TRIAGEM_FLUXO = {
  total: 4,
  erroOpcao: "Escolha uma opção para continuar.",
  voltar: "Voltar",
  continuar: "Continuar",
  urgencia: {
    pergunta: "Existe algum prazo ou audiência marcada?",
    aviso:
      "Se há prazo correndo, o ideal é falar com um advogado o quanto antes. Você também pode falar direto com a nossa equipe pelo WhatsApp.",
    avisoLink: "Falar pelo WhatsApp",
  },
  situacao: {
    pergunta: "Conte, em uma frase, o que aconteceu.",
    rotulo: "Sua situação",
    exemplo: "ex.: fui desligado e não recebi as verbas da rescisão",
    ajuda: "Não inclua CPF, número de processo, dados de saúde nem dados de outras pessoas.",
  },
  contato: {
    pergunta: "Como prefere ser contatado?",
    nome: "Nome",
    nomeExemplo: "ex.: Ana Souza",
    contato: "WhatsApp ou e-mail",
    contatoExemplo: "ex.: (11) 91234-5678 ou ana@email.com",
    contatoAjuda: "Usamos só para responder a esta triagem.",
    horario: "Melhor horário",
    consentimento:
      "Autorizo o escritório a usar meu nome, meu contato e o resumo que informei apenas para responder a este contato. Posso retirar a autorização a qualquer momento escrevendo para",
    politica: "Saiba mais na Política de Privacidade.",
    botao: "Ver o resultado",
    semEnviar: "Ver o resultado sem enviar nada",
    enviando: "Enviando…",
    erroEnvio: "Não conseguimos enviar agora. Tente de novo ou fale direto pelo WhatsApp.",
  },
  resultado: {
    eyebrow: "Resultado da triagem",
    tituloPrefixo: "Área mais próxima:",
    texto:
      "Com base nas suas respostas, esta é a área mais próxima do seu caso. A confirmação é feita por um advogado, em consulta.",
    levarTitulo: "O que levar à consulta",
    resumoTitulo: "Resumo do seu caso",
    enviadoTitulo: "Mensagem enviada",
    enviadoTexto: "Recebemos o seu resumo. Nossa equipe responde no horário que você escolheu.",
    whatsapp: "Enviar pelo WhatsApp",
    refazer: "Refazer a triagem",
    avisoWhatsapp:
      "Ao enviar pelo WhatsApp, abrimos a sua conversa com o resumo pronto. Nada fica salvo neste site.",
    avisoSemEnvio:
      "Você escolheu não enviar nada. Nome e contato não foram guardados. Se quiser enviar o resumo, refaça a triagem e concorde no último passo.",
  },
} as const;
