<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

import imagemChuvaNatal from '@/assets/images/caju-assustado-natal.png';
import { useParticles } from '@/composables/useParticles';
import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { sorteio } from '@/utils/rng';

const camada = ref(null);
const { registrar, deregistrar } = useParticles();
const { tema } = useTemaSazonal();

/* SVG constante e interno — nunca recebe conteúdo do usuário. */
const SVG_CAJU =
  '<svg viewBox="0 0 64 64"><path d="M32 8C20 8 12 20 12 33c0 8 4 12 7 15 2-1 3-2.5 3-5 0-2.5-1.5-5-1.5-7.5C20.5 32 24 29.5 27 29.5s8 3.5 8 6.5c0 3-1.5 5.5-1.5 9 0 2.5 1.5 4 3 5 3-3 6.5-7 6.5-13 0-13-6-29-11-29z" fill="currentColor"/></svg>';

const CORES = ['#f09000', '#fbb232', '#212ad2', '#3e7c4f', '#e2543e'];

let chuvaAtiva = false;
let intervaloChuva = null;

function confete(x, y, quantidade = 10) {
  if (!camada.value) return;
  for (let i = 0; i < quantidade; i++) {
    const el = document.createElement('span');
    el.className = 'particula';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = CORES[i % CORES.length];
    el.style.setProperty('--dx', `${sorteio(-140, 140)}px`);
    el.style.setProperty('--dy', `${sorteio(-180, 20)}px`);
    el.style.setProperty('--rot', `${sorteio(-540, 540)}deg`);
    el.style.animationDuration = `${sorteio(0.55, 0.95)}s`;
    el.innerHTML = SVG_CAJU;
    camada.value.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

function chuva(duracao = 3500) {
  if (chuvaAtiva || !camada.value) return;
  chuvaAtiva = true;
  const fim = Date.now() + duracao;

  intervaloChuva = setInterval(() => {
    if (Date.now() > fim) {
      clearInterval(intervaloChuva);
      intervaloChuva = null;
      chuvaAtiva = false;
      return;
    }
    const el = document.createElement('span');
    el.className = 'chuva';
    el.style.left = `${sorteio(0, 100)}vw`;
    el.style.top = '-6vh';
    el.style.color = CORES[Math.floor(Math.random() * CORES.length)];
    el.style.setProperty('--rot', `${sorteio(-360, 360)}deg`);
    el.style.setProperty('--duracao', `${sorteio(2.2, 4)}s`);
    // No Natal cai o caju assustado, um pouco maior para dar para ver a cara dele.
    const natal = tema.value?.id === 'natal';
    el.style.setProperty('--tam', `${natal ? sorteio(40, 72) : sorteio(22, 44)}px`);
    el.innerHTML = natal ? `<img src="${imagemChuvaNatal}" alt="" />` : SVG_CAJU;
    camada.value.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }, 90);
}

onMounted(() => registrar({ confete, chuva }));

onUnmounted(() => {
  deregistrar();
  if (intervaloChuva) clearInterval(intervaloChuva);
});
</script>

<template>
  <div ref="camada" class="particulas" aria-hidden="true"></div>
</template>
