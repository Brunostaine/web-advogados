# Histórico

## 2026-12-18: Etapa 1, fundação e requisitos
- Escolhidos: nome Veritas & Aurum Advogados, diferencial "Triagem inteligente do caso", visual azul-marinho + dourado com títulos serifados.
- Criados `docs/requisitos.md`, `docs/etapas.md` e `docs/historico.md`.
- Branch: `etapa-01-fundacao-docs`. Sem commit ainda (aguardando validação do Bruno).
- Próximo passo: Etapa 2, protótipo.

## 2026-12-18: Etapa 2, protótipo (aguardando aprovação)
- Rota escolhida: Figma. Animação: premium. Branch: `etapa-02-prototipo`.
- Arquivo: https://www.figma.com/design/1OBpNgQNZMTvZN9aCcqXkv (rascunhos do Bruno).
- Fontes: Cormorant Garamond (títulos) e DM Sans (texto). Cores como variáveis na coleção "Marca".
- Entregue: página inicial em 390, 768 e 1440 (9 seções); triagem com 4 passos + resultado (celular com 6 estados, tablet e desktop com passo 1 e resultado); quadro de notas com mapa de animações e acessibilidade.
- Não verificado: o quadro de notas não foi conferido visualmente (limite de chamadas do Figma no plano grátis); tablet da página inicial e tela de "sucesso" não foram vistos em captura; contraste não foi medido com ferramenta.
- Aprovado pelo Bruno em 2026-12-18 (página inicial nos 3 tamanhos, triagem, animação premium). O protótipo vira referência visual; mudança grande volta ao protótipo.
- Próximo passo: Etapa 3, Governança + Jurídico + textos do site.

## 2026-12-18: Etapa 3, Governança + Jurídico + textos do site
- Entregues: `governanca-lgpd.md`, `juridico-oab.md`, `textos-do-site.md`, `politica-de-privacidade-minuta.md`.
- Decisões: base legal da triagem é o consentimento; retenção sugerida de 6 meses para mensagens sem contratação; Termos de uso completos só se o modelo for vendido a um escritório real. Ajustes de texto aprovados pelo Bruno (só redação, layout igual). As duas últimas decisões seguiram a recomendação, aceitas pelo "seguir" do Bruno.
- Pendente: atualizar as frases no Figma (limite de chamadas do plano grátis); até lá `textos-do-site.md` é a fonte dos textos.
- A confirmar antes do deploy: se há norma da OAB mais nova que o Provimento 205/2021; arts. 11, 33, 37, 41, 46 e 48 da LGPD; Código de Ética da OAB; retenção de logs do Resend.
- Branch: `etapa-03-governanca-juridico`. Próximo passo: Etapa 4, arquitetura.

## 2026-12-18: Etapa 4, arquitetura (aguardando aprovação)
- Entregue: `docs/arquitetura.md` (solução, estrutura de pastas, decisões, custo e riscos).
- Principais decisões propostas: sem banco; Motion como única biblioteca de animação; triagem em provider + diálogo; envio por Server Action + Resend; modo demonstração com noindex.
- Custo: nada cobra. Atenção: Vercel Hobby é para uso não comercial (zona cinza na demo); Resend sem domínio só envia para o e-mail da própria conta.
- Branch: `etapa-04-arquitetura`. Pendente: aprovação do Bruno. Sem ela não começa a Etapa 5.
- Aprovada pelo Bruno em 2026-12-18 (o "começar a etapa 5" foi tomado como aprovação das 5 decisões recomendadas: sem GSAP/Lenis/cursor/botão magnético; e-mail da demo só para o Bruno; Vercel Hobby na demo; noindex na demo).

## 2026-12-18: Etapa 5, Código A (aguardando validação)
- Entregue: tema (cores da marca em `@theme`), fontes Cormorant Garamond e DM Sans, layout `pt-BR`, `config/site.ts` e `config/conteudo.ts`, componentes shared, header com menu mobile, footer, as 8 seções estáticas e a página `/politica-de-privacidade`. shadcn instalado (estilo base-nova, Accordion).
- Modo demonstração (`NEXT_PUBLIC_DEMO`): `noindex` e aviso de escritório fictício.
- Conferido: `npm run lint` e `npm run build` passam (rotas `/`, `/politica-de-privacidade`, estáticas). Capturas em 390, 768 e 1440 conferidas a olho; o layout segue o protótipo.
- De propósito inerte: botão "Continuar" do cartão da triagem (o fluxo real é da Etapa 6); "Saiba mais" das áreas aponta para `#triagem`.
- Não verificado: comparação lado a lado com o Figma, contraste com ferramenta, navegação só por teclado, menu mobile aberto. Nenhum teste escrito (só quando o Bruno pedir). WhatsApp e endereço são placeholders.
- Branch: `etapa-05-codigo-a`. Próximo passo: Etapa 6, animações e triagem completa.

## 2026-12-18: Etapa 6A, triagem funcionando (aguardando validação)
- Entregue: provider e diálogo da triagem, 4 passos + resultado, validação com react-hook-form + Zod, lista "o que levar" por área, resumo e link do WhatsApp (wa.me). Opção "ver o resultado sem enviar nada": nome, contato e consentimento não são guardados e o botão de WhatsApp some.
- Resend, honeypot, rate limit, tela de sucesso e de falha ficaram para a 6C (decisão do Bruno: deixar para outro dia). Animações ficaram para a 6B.
- Conferido: lint, tsc e build passam. Fluxo completo percorrido no Edge por script (erros de cada passo, aviso de prazo, resultado, link do WhatsApp) em 1280 e 390 px, com capturas conferidas. Bug achado e corrigido: ids dos campos duplicavam o id da seção "Contato"; agora têm prefixo `triagem-`.
- Não verificado: navegação só por teclado e leitor de tela (foco dentro do diálogo e ao trocar de passo), contraste medido, comparação lado a lado com o Figma. Nenhum teste escrito.
- Atenção: as listas "o que levar" das áreas Trabalhista, Empresarial, Consumidor e Previdenciário foram escritas por mim (só Família veio dos textos aprovados) e precisam de revisão do Jurídico. WhatsApp segue com número placeholder.
- Branch: `etapa-06-codigo-b`.

## 2026-12-18: Etapa 6B, animações premium (aguardando validação)
- Entregue com Motion 15 (MIT, grátis), carregado sob demanda (`LazyMotion` + `MotionConfig reducedMotion="user"`): entrada ao rolar em todos os cabeçalhos e blocos, cascata nos cards de áreas, etapas do método e equipe, linha dourada do método que "desenha", entrada em sequência no hero, paralaxe do § do hero, contagem dos indicadores, troca de passo da triagem (entrada deslizando) e barra de progresso por `transform`. Hover sutil nos cards de áreas.
- Decisões: o título do hero (maior elemento da tela) não anima, para não atrasar o carregamento. A contagem usa IntersectionObserver sem biblioteca; o HTML já nasce com o número final.
- Bug achado e corrigido: com `AnimatePresence` (animação de saída) o diálogo travava no passo anterior. Trocado por animação só de entrada.
- Conferido: lint, tsc e build passam. No Edge: antes de rolar 23 blocos escondidos, depois de rolar tudo 0 (nada fica invisível); contagem 0, 9, 16 e 25 na amostragem; fluxo da triagem completo OK; com movimento reduzido ligado os blocos só aparecem em fade e os números ficam finais.
- Não verificado: fluidez em celular real, impacto em LCP/CLS e peso do pacote (medir na Etapa 7), animação do acordeão (feita pela biblioteca do shadcn, anima altura), teclado e leitor de tela. Nenhum teste escrito.
- Branch: `etapa-06-codigo-b`. Falta a 6C (e-mail com Resend), prevista para outro dia.

## 2026-12-22: Paralaxe premium (aguardando validação)
- Novo componente `Paralaxe` (`src/components/shared/paralaxe.tsx`): move o bloco em `y` conforme ele cruza a tela; sem movimento quando o sistema pede "reduzir movimento".
- Aplicado em: brilho dourado e cartão da prévia no hero (o `h1` continua parado), § de fundo na faixa de autoridade e no contato (só a partir de `md`), e iniciais do retrato na equipe.
- Só Motion, sem biblioteca nova. Conferido: `tsc` e `eslint` sem erros. Não verificado: aparência no navegador, fluidez em celular real, LCP/CLS.
- Branch: `etapa-paralaxe-premium`.
- Prévia do hero agora é clicável (`hero-previa.tsx`): cada opção escolhe a área e abre a triagem real no passo de urgência. Nenhuma opção vem marcada de início.

## 2026-12-22: Etapa 6C, envio simulado (aguardando validação)
- Por escolha do Bruno, **sem Resend**: a Server Action `enviarTriagem` (`_actions/enviar-triagem.ts`) valida tudo no servidor (Zod, mesmo schema do cliente), confere o campo-isca e limita 5 tentativas por IP em 10 min, e responde sucesso. **Nenhum e-mail é enviado, nada é guardado nem registrado em log.**
- Tela de sucesso "Mensagem enviada" no resultado (sem aviso de demonstração, decisão do Bruno); falha mostra o erro no passo 4 com link para o WhatsApp e permite tentar de novo.
- Limite conhecido: o contador por IP fica em memória (não é durável em serverless); no deploy, a regra de rate limit da Vercel cobre isso.
- Para enviar de verdade depois: trocar o comentário no fim da action por uma chamada ao Resend (`RESEND_API_KEY`, `TRIAGEM_EMAIL_DESTINO`).
- Conferido: `tsc`, `eslint` e `next build` sem erros. Não testado no navegador; nenhum teste escrito.

## 2026-12-22: Etapa 7, SEO e performance (aguardando validação)
- **Medição** (build de produção, Lighthouse em modo celular, mediana de 3 rodadas; o "antes" foi 1 rodada): TBT 700 ms → 391 a 445 ms; JS não usado ~120 KB → ~50 KB; nota de performance 83 → 89 a 94 (varia entre rodadas); LCP 0,8 a 1,1 s e CLS 0 a 0,016, ambos dentro da meta.
- **Performance:** o diálogo da triagem (formulário, Zod, Radix) agora carrega sob demanda (`next/dynamic`), só depois do primeiro clique em abrir.
- **SEO:** `sitemap.ts`, `robots.ts` (na demo bloqueia tudo), `opengraph-image.tsx` (gerada pelo Next), Open Graph, canonical, Twitter card e JSON-LD `LegalService` (só quando a demo é desligada).
- **Acessibilidade:** link do logo no header sem `aria-label` divergente do texto visível (item `label-content-name-mismatch` do Lighthouse).
- **SEO 60 no Lighthouse é esperado:** a demo tem `noindex` de propósito. Com `NEXT_PUBLIC_DEMO=false` e domínio real, o `robots` libera e o sitemap é anunciado.
- Não medido: dados reais de campo (Search Console), celular real, acessibilidade depois da correção do header (não rodei de novo), JSON-LD em validador do Google. Nenhum teste escrito.

## 2026-12-22: Etapa 8, revisão de segurança, parte básica (aguardando validação)
- **Revisão** de todo o código, configuração e histórico do Git: sem segredos, `npm audit` com 0 vulnerabilidades, links externos com `noopener`, sem log de dado pessoal, consentimento validado no servidor. Nada crítico nem alto.
- **Corrigido hoje:** cabeçalhos de segurança no `next.config.ts` (CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`) e `X-Powered-By` desligado; `contato` limitado a 120 caracteres; limpeza do mapa do limite por IP; criado `.env.example`; criado o `README.md`.
- **Fica para depois (baixo):** limite por IP não é durável em serverless (a regra de rate limit da Vercel cobre, etapa 9); mover o pacote `shadcn` para `devDependencies`; conferir `NEXT_PUBLIC_SITE_URL` no deploy.
- Conferido: `tsc`, `eslint`, `build`; cabeçalhos presentes via `curl -I`; Lighthouse sem erros de console (CSP não bloqueou nada no carregamento). Não testado: abrir a triagem sob a CSP no navegador, ambiente da Vercel. Nenhum teste escrito.

## 2026-12-22: Etapa 9, deploy na Vercel (projeto finalizado como demonstração)
- O projeto já estava ligado ao GitHub na Vercel (plano Hobby, grátis): cada merge na `main` gera deploy de produção. Último deploy: commit `e89fc52`.
- Criadas na Vercel, só em produção, `NEXT_PUBLIC_SITE_URL=https://web-advogados.vercel.app` e `NEXT_PUBLIC_WHATSAPP` (número de exemplo), e feito redeploy, porque variáveis `NEXT_PUBLIC_` entram no build. Antes, o canonical e a imagem de compartilhamento apontavam para `localhost`.
- Conferido no ar: canonical e imagem de compartilhamento corretos, cabeçalhos de segurança presentes, `noindex` e `robots` bloqueando tudo (demo ligada). `NEXT_PUBLIC_DEMO` não foi alterada de propósito: o escritório é fictício e não deve aparecer no Google.
- **Pendente (decisão do Bruno):** regra de rate limit na Vercel (o Hobby inclui 1), verificação em duas etapas no GitHub e na Vercel. Divulgação não feita.
- **Antes de usar com um escritório real:** dados e textos reais com revisão jurídica, envio real (hoje simulado), `NEXT_PUBLIC_DEMO=false`, domínio próprio e URL atualizada, mover o pacote `shadcn` para `devDependencies`.
