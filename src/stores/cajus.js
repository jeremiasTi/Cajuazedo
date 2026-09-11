import { defineStore } from 'pinia';

import { useToasts } from '@/composables/useToasts';
import { TEXTO } from '@/data/texts';

const CHAVE_LOCAL_STORAGE = 'cajutec_cajus';

function lerTotalSalvo() {
  return Number(localStorage.getItem(CHAVE_LOCAL_STORAGE) || 0);
}

function indiceInicial(total) {
  return TEXTO.conquistas.filter((conquista) => conquista.min <= total).length;
}

/**
 * Coletor de cajus: contador persistido, progresso e conquistas.
 * Estado compartilhado entre o contador do cabeçalho, o mascote e os
 * links de ambiente — por isso vive numa store Pinia.
 */
export const useCajusStore = defineStore('cajus', {
  state: () => {
    const total = lerTotalSalvo();
    return {
      total,
      /* Calculado no carregamento para não reexibir conquistas já atingidas. */
      indiceConquista: indiceInicial(total),
    };
  },

  getters: {
    conquistaAtual: (state) => TEXTO.conquistas[state.indiceConquista],

    progressoPct: (state) => {
      const proxima = TEXTO.conquistas[state.indiceConquista];
      if (!proxima) return 100;
      const anterior = TEXTO.conquistas[state.indiceConquista - 1] || { min: 0 };
      return Math.min(100, ((state.total - anterior.min) / (proxima.min - anterior.min)) * 100);
    },

    titulo: (state) => {
      const proxima = TEXTO.conquistas[state.indiceConquista];
      if (!proxima) return `${state.total} cajus — coleção completa, você é uma lenda!`;
      return `${state.total} cajus — faltam ${proxima.min - state.total} para: ${proxima.txt}`;
    },
  },

  actions: {
    coletar(origem = 'link') {
      this.total += 1;
      localStorage.setItem(CHAVE_LOCAL_STORAGE, this.total);

      while (this.conquistaAtual && this.total >= this.conquistaAtual.min) {
        useToasts().toast(this.conquistaAtual.txt, 'conquista');
        this.indiceConquista += 1;
      }

      if (origem === 'link' && this.total % 5 === 0) {
        useToasts().toast(TEXTO.toastColeta);
      }
    },
  },
});
