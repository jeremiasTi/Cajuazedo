import { onMounted, onUnmounted } from 'vue';

import { useParticles } from './useParticles';
import { useToasts } from './useToasts';

/**
 * Easter egg: digitar "caju" em qualquer lugar dispara a chuva de cajus.
 */
export function useEasterEgg() {
  const { chuvaDeCajus } = useParticles();
  const { toast } = useToasts();

  let digitado = '';

  function aoTeclar(evento) {
    if (evento.key.length !== 1) return;
    digitado = (digitado + evento.key.toLowerCase()).slice(-4);
    if (digitado === 'caju') {
      digitado = '';
      chuvaDeCajus();
      toast('Você encontrou o segredo! Chuva de cajus!', 'conquista');
    }
  }

  onMounted(() => document.addEventListener('keydown', aoTeclar));
  onUnmounted(() => document.removeEventListener('keydown', aoTeclar));
}
