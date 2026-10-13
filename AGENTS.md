# AGENTS.md — Cajuá (Central de Acessos)

## Comandos

- Instalar dependências: `npm install`
- Rodar em desenvolvimento: `npm run dev`
- **Build de produção: `npm run build`**
- Pré-visualizar build: `npm run preview`
- Lint: `npm run lint` — corrigir: `npm run lint:fix`
- Formatar: `npm run format` — verificar: `npm run format:check`
- Testes: `npm test` — em watch: `npm run test:watch`

## Regras

- Antes de finalizar qualquer tarefa, rodar `npm run lint` e `npm test`.
- Stack: Vue 3 + Vite + Pinia + Vue Router; testes com Vitest + jsdom.
- Não commitar sem pedido explícito.
