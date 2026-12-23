# Veritas & Aurum Advogados

Landing page de demonstração para um escritório de advocacia fictício, com uma **triagem do caso**: a pessoa responde 4 perguntas, vê a área do direito mais próxima e pode enviar o resumo pelo WhatsApp.

![Tela inicial](docs/imagens/tela-inicial.png)

Todos os dados (nome, telefone, equipe, textos) são de exemplo.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Tecnologias

Next.js, TypeScript, Tailwind CSS, shadcn/ui e Motion.

## Observações

- O envio do último passo da triagem é **simulado**: nada é enviado nem guardado.
- Variáveis de ambiente: veja o arquivo `.env.example`.
- Andamento do projeto: `docs/etapas.md`.
