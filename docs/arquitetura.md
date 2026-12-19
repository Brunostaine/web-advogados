# Arquitetura: Veritas & Aurum Advogados

Responsável: Arquiteto. Etapa 4. **Proposta aguardando aprovação.** Nada foi instalado nem alterado no código.
Entradas: `requisitos.md`, protótipo aprovado (Figma), `textos-do-site.md`, `governanca-lgpd.md`, `juridico-oab.md`.
Leituras feitas em 2026-12-18: `package.json`, `next.config.ts`, `tsconfig.json` do projeto; guia de Server Actions do Next instalado (`node_modules/next/dist/docs/app/guides/server-actions.md`); limites atuais de Vercel e Resend nas páginas oficiais deles.

## Problema
Landing page **vitrine** de um escritório fictício, sem banco e sem login, com um diferencial: a **triagem do caso**, que organiza as informações do visitante e as envia por WhatsApp ou e-mail, só com consentimento. Tudo no plano grátis. Premium: animação alta, mas sem piorar velocidade.
Suposições: demonstração para o portfólio; volume baixo (dezenas de visitas por dia); um único idioma (pt-BR); o escritório real, se vier, troca os dados em um só arquivo.

## Solução

```
Visitante (navegador)
   │  página estática (Next, Vercel)
   │  triagem roda no navegador (estado em React, nada salvo)
   ├── WhatsApp: abre wa.me com o resumo (sai do nosso site, nada passa por nós)
   └── E-mail: Server Action `enviarTriagem`
          valida (Zod) → confere campo-isca → Resend → caixa do escritório
```

Só o envio por e-mail toca o servidor. A página em si é estática e rápida.

### Estrutura de pastas (padrão do Bruno, sem a parte de painel)
```
src/
  app/
    layout.tsx  globals.css  sitemap.ts  robots.ts  opengraph-image.tsx
    (public)/
      page.tsx                      # só compõe as seções
      politica-de-privacidade/page.tsx
      _components/
        _common/ (header, footer)
        secoes/ (hero, faixa-autoridade, areas, triagem, metodo, equipe, faq, contato)
        triagem/ (triagem-provider, triagem-dialog, passo-area, passo-urgencia,
                  passo-situacao, passo-contato, resultado, sucesso)
      _actions/enviar-triagem.ts    # "use server"
  components/ui/                    # shadcn
  components/shared/                # Reveal, SectionHeader, Logo (usados em 2+ lugares)
  config/site.ts                    # nome, URL, WhatsApp, e-mail, endereço (placeholders)
  config/conteudo.ts                # textos das seções (fonte: textos-do-site.md)
  lib/triagem/                      # áreas, urgências, checklist por área, montagem do resumo
  lib/validators/triagem.ts         # schema Zod (cliente e servidor usam o mesmo)
  lib/email.ts                      # cliente Resend + template
  lib/motion.ts                     # variantes e easing padrão
  lib/utils.ts                      # cn()
  utils/ (link-whatsapp.ts, funções puras)
.env.example                        # só nomes das variáveis, sem valores
```

## Dados
**Sem banco.** Não instalar Prisma, Neon nem Better Auth: não há o que guardar nem quem logar. Isso é consequência direta da decisão de LGPD (não armazenar). Se um dia precisar de histórico de leads, a decisão volta para esta etapa.

## Decisões

| # | Decisão | Por quê | O que se perde |
|---|---|---|---|
| 1 | Next.js 16 (já instalado) + React Compiler (já ligado) + Tailwind 4 | Padrão do Bruno e do projeto | Nada |
| 2 | Tokens de cor do Figma em `globals.css` (`@theme`): navy 900/800/700/600, gold 500/300/800, ivory, ivory2, textos, linhas, erro, selecionado | Protótipo e código usam os mesmos valores; sem hex solto no JSX | Nada |
| 3 | Fontes pelo `next/font/google`: **Cormorant Garamond** (títulos) e **DM Sans** (texto), `display: swap`, só subset latin | Sem requisição externa em tempo de execução; bom para LCP | Nada |
| 4 | shadcn só do necessário: `button`, `dialog`, `accordion`, `input`, `textarea`, `label`, `checkbox`, `radio-group` | Já trazem foco e teclado acessíveis; adaptar por tokens, não editar o núcleo | Um pouco de peso; compensado por importar só o usado |
| 5 | Animação premium só com **Motion** (`motion`), usando `LazyMotion` + `domAnimation`, `MotionConfig reducedMotion="user"` e `viewport once` | Cobre tudo do mapa aprovado (entrada, cascata, paralaxe, contagem, troca de passo, acordeão). Anima só `transform` e `opacity`. Carrega só nos componentes que animam | **Sem GSAP, Lenis, cursor personalizado ou botão magnético**: não estão no protótipo aprovado e pesariam. Se quiser, entram como extra depois |
| 6 | Estado da triagem num **provider** compartilhado: a seção mostra o passo 1 e, ao escolher, abre o **diálogo** já no passo 2 | O protótipo mostra o fluxo como diálogo com "Fechar", e a seção como porta de entrada. Um só código para os dois | Um pouco mais de estado; mantém a escolha se o visitante fechar e voltar |
| 7 | Formulário: `react-hook-form` + `zod` + `@hookform/resolvers` (padrão do Bruno). O mesmo schema valida no navegador e na Server Action | Erro perto do campo, igual ao protótipo; servidor nunca confia no cliente | Duas libs a mais, pequenas |
| 8 | Envio por e-mail via **Server Action** (`enviarTriagem`), não rota de API | Recomendado pelo guia do Next instalado; o framework já confere `Origin` e limita o corpo a 1 MB | Rate limit precisa ser feito à parte (ver Riscos) |
| 9 | WhatsApp por link `wa.me` montado no navegador (função pura em `utils/`) | Nada trafega pelo nosso servidor; o texto é montado por `lib/triagem` | O resumo vai codificado na URL, então fica com limite de tamanho (já limitamos a 280 caracteres) |
| 10 | E-mail do resumo: **React Email** (texto + versão simples) | Padrão do Bruno; acessível | Pacote extra pequeno |
| 11 | **Modo demonstração**: variável `NEXT_PUBLIC_DEMO=true` liga `noindex` e o aviso de "escritório fictício" | Um escritório inventado **não deve ser indexado** como se fosse real | Nenhum SEO real na demo. Para um cliente real, desliga a variável |
| 12 | Textos de seção em `config/conteudo.ts`, dados do escritório em `config/site.ts` | O Jurídico revisa um arquivo só; trocar de escritório é trocar dois arquivos | Nada |
| 13 | Variáveis de ambiente: `RESEND_API_KEY`, `TRIAGEM_EMAIL_DESTINO`, `TRIAGEM_EMAIL_FROM`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_DEMO`. `.env.example` vai ao Git; `.env.local` nunca | Regra do Bruno: segredo fora do código | Nada |

## Custo e limites grátis
Tudo cabe no grátis. **Nada cobra** nesta proposta. Os pontos que pesam:

1. **Vercel Hobby é para uso pessoal ou não comercial** ([termos](https://vercel.com/legal/terms), [fair use](https://vercel.com/docs/limits/fair-use-guidelines)). Os limites de uso (ex.: 100 GB de transferência e 1 milhão de execuções de função por mês) são folgados para esta página. **O risco é de regra, não de tamanho:** uma landing de demonstração para o portfólio da Staine é uma zona cinza (divulga serviços de uma empresa). Para um escritório real, o uso é comercial e o caminho oficial seria o plano Pro (pago). **Não vou assinar nada.** Recomendação: publicar a demo no Hobby e, se for virar projeto de cliente, o cliente hospeda no plano dele.
2. **Resend grátis:** 3.000 e-mails/mês e **100/dia**, com envio acima disso rejeitado, sem fila ([limites](https://resend.com/docs/knowledge-base/account-quotas-and-limits)). Cada triagem por e-mail gasta 1 e-mail (para o escritório). Cabe com folga, mas **um ataque de robôs poderia gastar os 100 do dia** e travar o canal.
3. **Resend sem domínio verificado só envia para o e-mail da própria conta** ([explicação oficial](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain)). Domínio é compra e **você proibiu comprar sem mandar**. Consequência de projeto: na demo, o e-mail vai **só para o seu endereço** (o do escritório fictício) e a **confirmação ao visitante fica desligada** (flag). O WhatsApp continua sendo o canal principal da demonstração. Com domínio verificado no futuro, liga a confirmação.
4. **Rate limit da Vercel (WAF):** o Hobby inclui **1 regra de limite por projeto**, chave por IP, janela de 10 s a 10 min, 1 milhão de requisições permitidas por mês ([doc](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)). Vai ser a regra para o envio da triagem (a Server Action faz POST na própria página).

## Riscos
- **Abuso do formulário esgota os 100 e-mails/dia:** mitigação em 3 camadas: campo-isca, regra de rate limit na Vercel e limite simples por IP no servidor (não é durável em ambiente serverless, serve só de reforço). Se mesmo assim travar, o visitante vê "tente de novo ou use o WhatsApp".
- **Dado pessoal em log:** o código não registra o conteúdo da triagem em log; erro do Resend registra só o código do erro.
- **Configuração de Tailwind do projeto é incomum:** `next.config.ts` usa uma regra do Turbopack com `@tailwindcss/turbopack`, em vez do `@tailwindcss/postcss` mais comum, e `shadcn init` espera encontrar a configuração padrão. **Primeira tarefa da Etapa 5:** instalar o shadcn e confirmar que `npm run build` passa; se a configuração atual atrapalhar, troco por `@tailwindcss/postcss` (decisão a mostrar a você antes).
- **Ação de servidor muda de ID entre deploys:** quem estiver com a página aberta durante um deploy pode ver "Failed to find Server Action". A tela de erro de envio já oferece "tentar de novo".
- **Dependência da norma da OAB:** os textos podem mudar se a OAB publicar atualização. Por isso ficam em um arquivo só (decisão 12).
- **Texto jurídico e LGPD ainda com itens "a confirmar"** (ver `governanca-lgpd.md` e `juridico-oab.md`): não bloqueiam o código, bloqueiam o deploy.

## Etapas de implementação (cada uma só começa quando você mandar)
- **5. Código A:** instalar dependências e shadcn, confirmar o build, tokens, fontes, `layout.tsx`, `config/`, todas as seções **estáticas** em 3 tamanhos, política de privacidade a partir da minuta.
- **6. Código B:** provider e diálogo da triagem, validação, resultado, WhatsApp, Server Action + Resend, animações do mapa aprovado.
- **7. SEO e performance:** metadados, `sitemap.ts`, `robots.ts`, imagem de compartilhamento, JSON-LD (desligado na demo), medição de velocidade.
- **8. Revisão de segurança** antes de publicar.
- **9. Deploy** na Vercel só com o seu "ok" específico, e a regra de rate limit.
- Testes unitários (`lib/triagem`, `utils/link-whatsapp`) só quando você pedir, depois de validar o código.

## Decisões que são do Bruno
1. Aprovar a proposta (ou pedir ajustes).
2. Confirmar que **não** entram GSAP, Lenis, cursor personalizado e botão magnético (fora do protótipo aprovado).
3. Aceitar que, **sem domínio**, o e-mail da demo vai só para o seu endereço e a confirmação ao visitante fica desligada.
4. Vercel Hobby para a demonstração, sabendo da zona cinza de uso comercial.
5. Modo demonstração com `noindex` (a demo não aparece no Google).
