# Caju TEC — Central de Acessos

Repositório oficial dos ambientes de **produção**, **homologação** e **desenvolvimento**
dos sistemas de gestão escolar da Caju TEC (e-public, e-institucional e internos).

Migrado do HTML/JS puro para **Vue 3** (Composition API + `<script setup>`), com Vite,
Vue Router, Pinia e Axios, preparado para conectar a um backend (provavelmente Laravel).

## Stack

| Camada      | Tecnologia                          |
| ----------- | ----------------------------------- |
| UI          | Vue 3 (Composition API, `<script setup>`) |
| Build       | Vite                                |
| Roteamento  | Vue Router (lazy loading)           |
| Estado      | Pinia                               |
| HTTP        | Axios (instância central + interceptors) |
| Qualidade   | ESLint, Prettier, Vitest + Vue Test Utils |

## Comandos

```bash
npm install        # instala as dependências
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção (dist/)
npm run preview    # serve o build de produção
npm run lint       # ESLint
npm run lint:fix   # ESLint com correção automática
npm run format     # Prettier
npm test           # Vitest (uma execução)
npm run test:watch # Vitest em modo watch
```

## Estrutura de pastas

```
src/
├── assets/css/style.css      # identidade visual original preservada
├── components/
│   ├── catalog/              # filtros, seções, cards e links de ambiente
│   │   ├── EnvironmentLink.vue
│   │   ├── FilterBar.vue
│   │   ├── SystemCard.vue
│   │   └── SystemSection.vue
│   ├── hero/                 # hero: seção, estatísticas e mascote
│   │   ├── HeroSection.vue
│   │   ├── HeroStats.vue
│   │   └── MascotWidget.vue
│   ├── layout/               # cabeçalho e rodapé
│   │   ├── AppFooter.vue
│   │   └── AppHeader.vue
│   └── ui/                   # camadas visuais globais
│       ├── CajuCounter.vue
│       ├── DoodleBackground.vue
│       ├── ParticlesLayer.vue
│       └── ToastContainer.vue
├── composables/              # lógica reutilizável
│   ├── useCardTilt.js
│   ├── useEasterEgg.js
│   ├── useParticles.js
│   └── useToasts.js
├── data/                     # dados estáticos (mock até existir API)
│   ├── systems.js
│   └── texts.js
├── layouts/DefaultLayout.vue # casca da aplicação (header/footer/camadas)
├── router/index.js           # rotas + estrutura para auth futura
├── services/                 # única porta de saída para HTTP
│   ├── api.js                # instância Axios + interceptors
│   └── systemService.js      # mock atual, trocável por chamada real
├── stores/                   # estado global (Pinia)
│   ├── cajus.js              # contador, progresso, conquistas, persistência
│   └── systems.js            # dados, busca e filtro de categoria
├── utils/
│   ├── errors.js             # normalização de erros do Axios
│   ├── rng.js                # RNG com semente + sorteio
│   └── textSearch.js         # texto de busca e filtragem
├── views/HomeView.vue        # página única da central
├── App.vue
└── main.js
```

## Arquitetura e fluxo de dados

- **Componente → Store → Service → Axios → API**
  Componentes não fazem chamadas HTTP. `HomeView` chama
  `systems.carregarSistemas()` (store), que chama `systemService.listarSistemas()`
  (service), que hoje devolve o mock local e amanhã chamará a API via `api.js`.
- **Estado global apenas quando compartilhado:**
  - `systems`: busca (header) + filtro/lista (conteúdo) + stats (hero).
  - `cajus`: contador (header) + coleta (mascote/links) + conquistas, com persistência
    em `localStorage`.
  - Toasts e partículas são camadas de UI: composables com estado module-level.
- **Busca/filtro** são `computed` derivados do estado — sem estado duplicado.
- **Rotas com lazy loading**, layout padrão via rotas aninhadas e guard comentado
  no router pronto para autenticação.
- **Estados de interface** (loading / erro / vazio) tratados na `HomeView`, com
  mensagens amigáveis e botão de "tentar novamente".

## Como conectar ao backend (futuro Laravel)

1. Crie o `.env` a partir de `.env.example` e defina a URL base:

   ```
   VITE_API_BASE_URL=https://api.cajutec.com.br
   ```

2. Em `src/services/systemService.js`, troque o mock pela chamada real mantendo o
   contrato de retorno `{ sistemas, categorias, ordemCategorias }`:

   ```js
   import api from './api';

   export async function listarSistemas() {
     const { data } = await api.get('/sistemas');
     return data;
   }
   ```

   Nada muda em stores, componentes ou views.

3. Autenticação (quando existir):
   - o token salvo em `localStorage` na chave `cajutec_token` é anexado
     automaticamente como `Bearer` pelo interceptor de `services/api.js`;
   - erros já chegam normalizados como mensagens amigáveis (`utils/errors.js`);
   - o interceptor de resposta já tem o ponto preparado para refresh token / logout;
   - no `router/index.js`, marque as rotas com `requiresAuth` e ative o guard
     comentado.

4. `src/data/systems.js` e `src/data/texts.js` podem ser removidos quando a API
   fornecer os dados (os textos estáticos podem virar i18n).

## Variáveis de ambiente

| Variável              | Descrição                                   |
| --------------------- | ------------------------------------------- |
| `VITE_API_BASE_URL`   | URL base da API (vazia = mesma origem)      |

Nunca coloque tokens, senhas ou segredos no código — use variáveis de ambiente
(`VITE_*` ficam expostas no bundle; segredos reais ficam no backend).

## Migração para TypeScript

O código foi escrito em JavaScript com padrões simples de migrar: props tipadas
com `defineProps`, stores com contratos claros e nenhuma magia de tipos. Para migrar,
basta adicionar `vue-tsc`/`typescript`, renomear os arquivos para `.ts`/`.vue` com
`lang="ts"` e anotar os contratos de `data/` e `services/` primeiro.
