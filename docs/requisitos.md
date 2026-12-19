# Requisitos: Veritas & Aurum Advogados

Landing page 3 de 3. Escritório **fictício** (projeto de demonstração). Tipo: **vitrine**.

## Objetivos
1. Atrair clientes.
2. Fidelizar.
3. Mostrar autoridade.

## Decisões
- Nome: Veritas & Aurum Advogados (conferir no INPI antes de qualquer uso real).
- Visual: azul-marinho + dourado, títulos serifados, animações suaves ao rolar.
- Sem banco de dados e sem login. Stack: Next.js, TypeScript, Tailwind, shadcn, Resend, Vercel.
- Mobile first, acessível (contraste AA, teclado, `prefers-reduced-motion`).

## Diferencial: Triagem inteligente do caso
- Quiz de 4 passos + resultado: área do direito, urgência (com aviso se houver prazo), situação em uma frase, contato e melhor horário com consentimento.
- Resultado: área indicada, checklist "o que levar na consulta" e resumo pronto do caso.
- Saída: WhatsApp (`wa.me`) e, opcional, e-mail via Resend (Server Action).
- Proteções: consentimento LGPD, honeypot, validação no servidor, sem salvar nem logar dado pessoal.

## Seções da página (rota `/`)
1. Header fixo com botão "Fale com um advogado"
2. Hero com CTA para a triagem
3. Faixa de autoridade (valores marcados como "exemplo")
4. Áreas de atuação
5. Triagem do caso (destaque)
6. Método de atendimento em 4 passos
7. Equipe (placeholders)
8. Perguntas frequentes + JSON-LD `LegalService`
9. Contato, rodapé com aviso OAB e aviso de demonstração

## Regras de conteúdo (OAB)
Provimento 205/2021 e Código de Ética: informativo e sóbrio, sem promessa de resultado, sem valores de honorários, sem comparação, sem depoimento nem caso real. O texto vigente será lido na fonte da OAB antes de escrever; o que for específico fica "a confirmar".

## Fora do escopo
Banco de dados, login, área do cliente real, pagamentos, blog com CMS.

## Pendências do Bruno
- Número de WhatsApp e endereço (placeholders até lá).
- Conta grátis no Resend e `RESEND_API_KEY` (nunca no Git).
