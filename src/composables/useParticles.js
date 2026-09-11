import { ref } from 'vue';

/**
 * Ponte entre componentes e a camada de partículas (DOM imperativo).
 * A camada registra seus manipuladores ao montar; os consumidores chamam
 * `confete`/`chuvaDeCajus` sem conhecer a implementação.
 */
const manipuladores = ref({ confete: null, chuva: null });

export function useParticles() {
  function registrar({ confete, chuva }) {
    manipuladores.value = { confete, chuva };
  }

  function deregistrar() {
    manipuladores.value = { confete: null, chuva: null };
  }

  function confete(x, y, quantidade = 10) {
    manipuladores.value.confete?.(x, y, quantidade);
  }

  function chuvaDeCajus(duracao = 3500) {
    manipuladores.value.chuva?.(duracao);
  }

  return { registrar, deregistrar, confete, chuvaDeCajus };
}
