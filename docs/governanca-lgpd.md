# Governança e LGPD: levantamento de dados da triagem

Responsável: Governança de TI. Texto jurídico final: Jurídico (ver `politica-de-privacidade-minuta.md`).
Fontes lidas em 2026-12-18: Lei 13.709/2018 (LGPD), texto compilado do Planalto, arts. 5 a 9, 14 a 16 e 18 lidos no trecho verbatim.
**Não lidos no texto** (a confirmar antes de publicar): arts. 33, 37, 41, 46 e 48. A página compilada também indica alterações recentes (Lei 15.352/2026 no art. 5), então o texto deve ser reconferido na época do deploy.
Esta orientação não substitui um advogado. Para uso real (escritório de verdade), vale revisão de um advogado de proteção de dados.

## Contexto
Landing page de **demonstração**, sem banco de dados e sem login. O único tratamento de dados pessoais é a **triagem do caso**, que o visitante escolhe enviar por WhatsApp ou e-mail.

## Dados tratados

| Dado | Onde nasce | Obrigatório? | Observação |
|---|---|---|---|
| Nome | Passo 4 | Sim | Para o retorno |
| WhatsApp ou e-mail | Passo 4 | Sim | Só para responder à triagem |
| Melhor horário | Passo 4 | Não | Preferência |
| Área do direito | Passo 1 | Sim | Escolha de lista |
| Urgência (prazo/audiência) | Passo 2 | Sim | Escolha de lista |
| Situação em uma frase | Passo 3 | Sim | **Texto livre**: pode trazer dado sensível (art. 5, II: saúde, religião etc.) ou de terceiros |
| IP e dados técnicos | Hospedagem (Vercel) | Automático | Logs de acesso do provedor |

## Finalidade e base legal (art. 6, I, e art. 7)
- **Finalidade única:** organizar o contato e responder à solicitação do visitante.
- **Base legal recomendada: consentimento (art. 7, I)**, porque o envio é uma escolha ativa do titular.
- Exigências do consentimento que o protótipo já atende ou deve atender (art. 8): cláusula **destacada** (checkbox próprio, art. 8, §1), **finalidade determinada** (sem autorização genérica, §4), **revogável** de forma gratuita e fácil (§5) e **prova guardada** pelo controlador (§2).
- Alternativa possível: art. 7, V (procedimentos preliminares de contrato). Decisão final do Jurídico, **a confirmar**.
- **Dado sensível no texto livre:** o campo orienta a **não** informar CPF, processo nem dados de terceiros e o texto de ajuda deve acrescentar "nem dados de saúde". O tratamento de dado sensível tem regras próprias (art. 11, **não lido**, a confirmar).

## Minimização e retenção (art. 6, III)
- O site **não guarda** nada (sem banco). Só envia o que o titular mandar enviar.
- Texto livre limitado a 280 caracteres.
- **Sem cookies de rastreamento e sem analytics** na primeira versão: não há banner de cookies. Se algum dia entrar Analytics, rever esta página e a política.
- **WhatsApp:** o navegador do visitante abre a conversa com o resumo (`wa.me`). O dado passa a ser tratado no WhatsApp e no aparelho do escritório. Informar isso na política.
- **E-mail (Resend):** o servidor envia o resumo ao escritório e uma confirmação ao visitante. O Resend guarda registros do envio por um período que **precisa ser conferido na documentação e no painel** antes do deploy. Não registrar o conteúdo da triagem em nenhum log do nosso código.
- Retenção na caixa de entrada do escritório: **a definir** pelo escritório (sugestão: apagar triagens sem retorno em até 6 meses, **a confirmar**).

## Papéis
- **Controlador:** o escritório (fictício: [RAZÃO SOCIAL]). Quem decide o tratamento.
- **Operadores:** Vercel (hospedagem), Resend (envio de e-mail). WhatsApp/Meta atua quando o visitante escolhe esse canal.
- **Encarregado (art. 41, não lido, a confirmar):** indicar uma pessoa e um e-mail público. No protótipo: [E-MAIL DO ENCARREGADO].
- **Transferência internacional (art. 33, não lido):** Vercel e Resend podem operar fora do Brasil. **A confirmar** com o Jurídico e nos termos dos fornecedores.

## Direitos do titular (art. 18)
O canal precisa existir de verdade: e-mail do encarregado na política e no rodapé. Pedidos atendidos: confirmação do tratamento, acesso, correção, eliminação de dados tratados com consentimento, informação sobre compartilhamento, informação sobre a possibilidade de não consentir e revogação (arts. 8, §5, e 18, I a IX). Prazo e forma de resposta: **a confirmar** (regulamentação da ANPD).

## Menores (art. 14)
A triagem se destina a **maiores de 18 anos**. Colocar o aviso na política. Tratamento de dado de criança ou adolescente exige consentimento específico dos responsáveis (art. 14, §1).

## Segurança (art. 6, VII, e art. 46, este último não lido)
- HTTPS (Vercel) e chave do Resend só em variável de ambiente, nunca no Git.
- Server Action com validação de tamanho e formato, campo-isca anti-robô e limite de envios por IP.
- Nenhum dado pessoal em log do aplicativo. Revisão de segurança antes do deploy (Etapa 8).
- **Incidente (art. 48, não lido):** se houver vazamento, o escritório precisa comunicar a ANPD e os titulares. Plano mínimo: quem decide, quem avisa, prazo **a confirmar** na norma vigente.

## Riscos (do maior para o menor)
1. **Texto livre com dado sensível ou de terceiros** (chance média, impacto alto). Mitigação: aviso, limite de caracteres, nada armazenado no site.
2. **Consentimento mal registrado** (chance média, impacto médio). Mitigação: checkbox destacado e texto claro; o e-mail ao escritório inclui data e hora do consentimento.
3. **Chave de e-mail exposta** (baixa, alto). Mitigação: variável de ambiente, revisão de segurança.
4. **Abuso do formulário** (spam de e-mails) (média, baixo). Mitigação: honeypot e limite por IP.
5. **Política desatualizada em relação ao que o site faz** (média, médio). Mitigação: revisar a política a cada mudança no formulário.

## Fazer agora (obrigatório antes do deploy)
- Política de privacidade publicada e linkada no rodapé e no passo 4 (minuta em `politica-de-privacidade-minuta.md`).
- Checkbox de consentimento destacado, com finalidade e como revogar.
- Aviso "não inclua CPF, número de processo, dados de saúde nem de outras pessoas".
- Conferir arts. 11, 33, 41, 46 e 48 e a retenção do Resend.

## Fazer depois
- Registro das operações (art. 37) caso o escritório vire real. Gatilho: sair da demonstração.
- Analytics com banner de cookies. Gatilho: querer medir visitas.

## Decisões que são do Bruno
1. Manter o consentimento como base legal da triagem (recomendado)?
2. Quem será o encarregado e qual e-mail público usar (placeholder na demonstração)?
3. Prazo de retenção sugerido (6 meses) serve?
