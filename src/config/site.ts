// Dados do escritório. Tudo aqui é de exemplo (escritório fictício) e deve ser
// trocado por dados reais e verificáveis antes de qualquer uso real.

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP ?? "5500000000000";

export const siteConfig = {
  name: "Veritas & Aurum Advogados",
  shortName: "Veritas & Aurum",
  monogram: "V&A",
  tagline: "Advocacia consultiva e contenciosa",
  title:
    "Veritas & Aurum Advogados | Direito do Trabalho, Família, Empresarial, Consumidor e Previdenciário",
  description:
    "Projeto de demonstração de landing page para escritório de advocacia, com triagem do caso e conteúdo informativo.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Modo demonstração: ligado por padrão. Só desliga com NEXT_PUBLIC_DEMO=false.
  isDemo: process.env.NEXT_PUBLIC_DEMO !== "false",
  whatsapp: {
    number: whatsappNumber,
    display: "(00) 00000-0000",
    href: `https://wa.me/${whatsappNumber}`,
  },
  email: "contato@exemplo.com.br",
  privacyEmail: "privacidade@exemplo.com.br",
  address: "Rua Exemplo, 000 — Cidade/UF",
  legalName: "[RAZÃO SOCIAL]",
  year: 2026,
} as const;
