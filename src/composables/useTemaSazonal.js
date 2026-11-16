import { readonly, ref } from 'vue';

import { escolherTema, PARAMETRO_TEMA } from '@/utils/temaSazonal';

/** Tema ativo compartilhado entre os componentes (null = visual padrão). */
const temaAtivo = ref(null);

/** Escolhe o tema do dia e aplica `data-tema` no <html>. Chamar uma vez no boot. */
export function aplicarTemaSazonal(data = new Date()) {
  const forcado = new URLSearchParams(window.location.search).get(PARAMETRO_TEMA);
  temaAtivo.value = escolherTema(data, forcado);

  const raiz = document.documentElement;
  if (temaAtivo.value) raiz.dataset.tema = temaAtivo.value.id;
  else delete raiz.dataset.tema;

  return temaAtivo.value;
}

export function useTemaSazonal() {
  return { tema: readonly(temaAtivo) };
}
