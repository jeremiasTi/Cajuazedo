import { defineStore } from 'pinia';

import { listarSistemas } from '@/services/systemService';

/**
 * Estado global dos sistemas: dados carregados, busca e filtro de categoria.
 * A busca vive no cabeçalho e o resultado no conteúdo — por isso é estado
 * compartilhado (Pinia), e não estado local de componente.
 */
export const useSystemsStore = defineStore('systems', {
  state: () => ({
    sistemas: [],
    categorias: {},
    ordemCategorias: [],
    filtro: 'all',
    busca: '',
    carregando: false,
    erro: null,
  }),

  getters: {
    total: (state) => state.sistemas.length,

    stats: (state) => ({
      total: state.sistemas.length,
      epub: state.sistemas.filter((s) => s.category === 'epub').length,
      einst: state.sistemas.filter((s) => s.category === 'einst').length,
    }),

    /* Pills de filtro: "Todos" + uma por categoria, com contagem. */
    pills: (state) => [
      { id: 'all', rotulo: 'Todos', cnt: state.sistemas.length },
      ...state.ordemCategorias.map((chave) => ({
        id: chave,
        rotulo: state.categorias[chave]?.pill ?? chave,
        cnt: state.sistemas.filter((s) => s.category === chave).length,
      })),
    ],

    /* Categorias visíveis de acordo com o filtro ativo. */
    secoesVisiveis: (state) =>
      state.ordemCategorias.filter((chave) => state.filtro === 'all' || chave === state.filtro),
  },

  actions: {
    async carregarSistemas() {
      this.carregando = true;
      this.erro = null;
      try {
        const dados = await listarSistemas();
        this.sistemas = dados.sistemas;
        this.categorias = dados.categorias;
        this.ordemCategorias = dados.ordemCategorias;
      } catch (erro) {
        this.erro = erro.message || 'Não foi possível carregar os sistemas.';
      } finally {
        this.carregando = false;
      }
    },

    definirBusca(valor) {
      this.busca = valor.trim().toLowerCase();
    },

    definirFiltro(filtro) {
      this.filtro = filtro;
    },
  },
});
