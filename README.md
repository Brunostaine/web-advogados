# Veritas & Aurum Advogados

Landing page de **demonstração** para um escritório de advocacia **fictício**. O destaque é a **triagem do caso**: a pessoa responde 4 perguntas, vê a área do direito mais próxima, a lista de documentos úteis e pode enviar o resumo (só se concordar).

> Todos os dados do escritório (nome, endereço, telefone, indicadores, equipe, textos jurídicos) são de exemplo. Troque por dados reais e peça revisão de advogado(a) antes de qualquer uso real.

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui, Motion (animações), React Hook Form + Zod (formulário e validação). Sem banco de dados e sem login.

## Como rodar

```bash
npm install
cp .env.example .env.local   # preencha os valores (opcional na demo)
npm run dev                  # http://localhost:3000
```

Outros comandos: `npm run lint`, `npm run build`, `npm start` (serve o build).

## Variáveis de ambiente

Veja [.env.example](.env.example). Nunca coloque valores reais no Git.

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Endereço público (canonical, sitemap, imagem de compartilhamento) |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp do escritório, só dígitos com DDI e DDD |
| `NEXT_PUBLIC_DEMO` | `true` (padrão) mantém `noindex` e bloqueia o `robots`; `false` só com escritório e domínio reais |

## Como funciona

- **Triagem:** 4 passos em um diálogo (área, urgência, situação, contato) e uma tela de resultado. As respostas ficam só na memória do navegador.
- **Envio:** pelo WhatsApp (link `wa.me` com o resumo pronto) ou pelo botão do último passo. Esse botão chama uma Server Action que valida tudo no servidor, confere um campo-isca contra robôs e limita tentativas por IP. **O envio é simulado: nenhum e-mail é enviado e nada é guardado.** Para enviar de verdade, o Resend entra no fim de `src/app/(public)/_actions/enviar-triagem.ts`.
- **Animações:** só `transform` e `opacity`, carregadas sob demanda e desligadas quando o sistema pede "reduzir movimento".
- **SEO:** metadados, Open Graph, sitemap, robots e JSON-LD (este só com a demo desligada).
- **Segurança:** cabeçalhos (CSP, anti-iframe, nosniff, referrer e permissions policy) em `next.config.ts`, sem segredos no código e dependências sem vulnerabilidades conhecidas.

## Estrutura

```
src/app/(public)/        página inicial, política de privacidade, componentes e Server Action
src/components/          ui (shadcn) e shared (componentes reutilizados)
src/config/              dados do site (site.ts) e textos (conteudo.ts)
src/lib/                 dados e resumo da triagem, validadores (Zod), animações
docs/                    requisitos, arquitetura, etapas, histórico, LGPD e jurídico
```

## Documentação e andamento

O passo a passo do projeto está em [docs/etapas.md](docs/etapas.md) e o registro do que foi feito em [docs/historico.md](docs/historico.md). A arquitetura e as decisões ficam em [docs/arquitetura.md](docs/arquitetura.md).

Falta a etapa 9 (deploy na Vercel), que só acontece com autorização específica.

## Antes de usar de verdade

1. Dados reais do escritório e revisão jurídica (OAB, LGPD, política de privacidade).
2. Ligar o envio real (e-mail com Resend ou outro canal) e remover o texto de envio simulado.
3. `NEXT_PUBLIC_DEMO=false`, domínio próprio e `NEXT_PUBLIC_SITE_URL` correto.
4. Regra de rate limit na Vercel e verificação em duas etapas nas contas.
