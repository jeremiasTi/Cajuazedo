import { ref } from 'vue';

const DURACAO_VISIVEL = 5100;

/* Estado module-level: os toasts são exibidos num único container global. */
const toasts = ref([]);
let proximoId = 0;

export function useToasts() {
  function toast(mensagem, tipo = 'padrao') {
    const id = ++proximoId;
    toasts.value.push({ id, mensagem, tipo });
    setTimeout(() => remover(id), DURACAO_VISIVEL);
  }

  function remover(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  return { toasts, toast };
}
