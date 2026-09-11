import { onMounted, onUnmounted } from 'vue';

/**
 * Efeito 3D sutil nos cards ao mover o mouse.
 * Respeita: apenas desktop com mouse (hover: hover) e
 * preferência de redução de movimento do usuário.
 */
export function useCardTilt(elemento) {
  let ativo = false;

  function podeTilt() {
    return (
      window.matchMedia('(hover: hover)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function aoMover(evento) {
    if (!ativo) return;
    const el = elemento.value;
    const rect = el.getBoundingClientRect();
    const rx = ((evento.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((evento.clientX - rect.left) / rect.width - 0.5) * 6;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  }

  onMounted(() => {
    ativo = podeTilt();
    if (ativo) elemento.value.addEventListener('mousemove', aoMover);
  });

  onUnmounted(() => {
    elemento.value?.removeEventListener('mousemove', aoMover);
  });
}
