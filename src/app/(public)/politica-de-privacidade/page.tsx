import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { Footer } from "../_components/_common/footer";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${siteConfig.shortName}`,
  description: `Como a ${siteConfig.name} trata os dados pessoais informados na triagem do caso.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

interface BlocoPolitica {
  titulo: string;
  paragrafos?: string[];
  lista?: string[];
  fecho?: string[];
}

// Fonte: docs/politica-de-privacidade-minuta.md. Minuta de demonstração: precisa de
// revisão de advogado(a) antes de qualquer uso real. Placeholders ficam entre colchetes.
const BLOCOS: BlocoPolitica[] = [
  {
    titulo: "1. Quem somos (controlador)",
    paragrafos: [
      `${siteConfig.legalName}, ${siteConfig.name}, [CNPJ], ${siteConfig.address}. Somos responsáveis pelas decisões sobre o tratamento dos dados descritos aqui.`,
      `Contato do encarregado pelo tratamento de dados: [Nome], ${siteConfig.privacyEmail}.`,
    ],
  },
  {
    titulo: "2. Que dados coletamos",
    paragrafos: ["Só coletamos dados quando você usa a triagem do caso e escolhe enviá-la:"],
    lista: [
      "nome;",
      "WhatsApp ou e-mail;",
      "melhor horário para contato (opcional);",
      "área do direito, urgência e uma frase descrevendo a sua situação.",
    ],
    fecho: [
      "Pedimos que você não informe CPF, número de processo, dados de saúde ou dados de outras pessoas. Este site não coleta dados de cartão ou pagamento.",
    ],
  },
  {
    titulo: "3. Para que usamos (finalidade)",
    paragrafos: [
      "Usamos esses dados apenas para responder ao seu contato e organizar a primeira conversa. Não usamos para publicidade, não vendemos e não enviamos mensagens em massa.",
    ],
  },
  {
    titulo: "4. Base legal",
    paragrafos: [
      "O tratamento se baseia no seu consentimento (Lei Geral de Proteção de Dados, art. 7, inciso I), dado ao marcar a caixa de autorização na última etapa da triagem.",
    ],
  },
  {
    titulo: "5. Como os dados chegam até nós",
    lista: [
      "Se você escolher o WhatsApp: abrimos uma conversa no seu aparelho com o resumo preenchido. O envio só acontece quando você aperta \"enviar\". A partir daí, o WhatsApp também trata os dados, conforme a política dele.",
      "Se você escolher o e-mail: nosso site envia o resumo para o escritório, usando um serviço de envio de e-mails (Resend).",
      "Este site não guarda as respostas da triagem em banco de dados.",
    ],
  },
  {
    titulo: "6. Com quem compartilhamos",
    lista: [
      "Hospedagem do site: Vercel.",
      "Envio de e-mails: Resend.",
      "WhatsApp (Meta), se você escolher esse canal.",
    ],
    fecho: [
      "Esses fornecedores atuam em nosso nome ou a pedido seu. Alguns podem tratar dados fora do Brasil.",
    ],
  },
  {
    titulo: "7. Por quanto tempo guardamos",
    lista: [
      "No site: não guardamos as respostas.",
      "Mensagens que chegam ao escritório (e-mail ou WhatsApp): [prazo a definir pelo escritório]. Depois disso, são eliminadas, salvo obrigação legal de guarda.",
      "Registros técnicos do provedor (como o IP de acesso) seguem a política do fornecedor.",
    ],
  },
  {
    titulo: "8. Seus direitos",
    paragrafos: [
      `Você pode pedir, a qualquer momento e de graça, escrevendo para ${siteConfig.privacyEmail}: confirmação de que tratamos seus dados; acesso; correção; anonimização, bloqueio ou eliminação de dados desnecessários ou tratados fora da lei; portabilidade; eliminação dos dados tratados com o seu consentimento; informação sobre com quem compartilhamos; informação sobre a possibilidade de não consentir e suas consequências; e revogação do consentimento.`,
      "Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
      "Não consentir não impede você de ver o resultado da triagem: apenas não poderemos receber o seu resumo.",
    ],
  },
  {
    titulo: "9. Segurança",
    paragrafos: [
      "Usamos conexão segura (HTTPS), validação dos dados enviados, proteção contra robôs e limite de envios. Chaves de acesso ficam fora do código. Nenhum sistema é totalmente imune e, se houver incidente que traga risco a você, comunicaremos conforme a lei.",
    ],
  },
  {
    titulo: "10. Cookies",
    paragrafos: [
      "A primeira versão deste site não usa cookies de rastreamento nem ferramentas de análise. Se isso mudar, esta política será atualizada e pediremos o seu consentimento quando necessário.",
    ],
  },
  {
    titulo: "11. Crianças e adolescentes",
    paragrafos: [
      "A triagem é destinada a maiores de 18 anos. Dados de crianças e adolescentes exigem consentimento específico de um dos pais ou do responsável.",
    ],
  },
  {
    titulo: "12. Mudanças nesta política",
    paragrafos: [
      "Podemos atualizar este texto. A data da última atualização aparece abaixo.",
      "Última atualização: [data].",
    ],
  },
];

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <main data-tone="light" className="bg-ivory text-navy-900">
        <Container className="flex max-w-[820px] flex-col gap-8 py-12 md:py-20">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-[15px] font-medium text-navy-900 underline"
          >
            Voltar ao início
          </Link>

          <header className="flex flex-col gap-4">
            <h1 className="font-serif text-[42px] leading-[1.05] font-medium md:text-6xl">
              Política de Privacidade
            </h1>
            {siteConfig.isDemo ? (
              <p className="rounded-sm bg-gold-50 px-4 py-3 text-sm leading-[1.5] text-navy-900">
                Minuta de demonstração, de um escritório fictício. Não é texto final e
                precisa de revisão de advogado(a) antes de qualquer uso real.
              </p>
            ) : null}
          </header>

          {BLOCOS.map((bloco) => (
            <section key={bloco.titulo} className="flex flex-col gap-3">
              <h2 className="font-serif text-[28px] leading-[1.15] font-medium">{bloco.titulo}</h2>
              {bloco.paragrafos?.map((paragrafo) => (
                <p key={paragrafo} className="text-base leading-[1.7] text-graphite">
                  {paragrafo}
                </p>
              ))}
              {bloco.lista ? (
                <ul className="flex list-disc flex-col gap-2 pl-6 text-base leading-[1.7] text-graphite">
                  {bloco.lista.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {bloco.fecho?.map((paragrafo) => (
                <p key={paragrafo} className="text-base leading-[1.7] text-graphite">
                  {paragrafo}
                </p>
              ))}
            </section>
          ))}
        </Container>
      </main>
      <Footer />
    </>
  );
}
