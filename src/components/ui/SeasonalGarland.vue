<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';

import { useTemaSazonal } from '@/composables/useTemaSazonal';

const { tema } = useTemaSazonal();

/* Cores de caju maduro: vermelho, laranja, amarelo e vermelho escuro. */
const CORES = ['#e2543e', '#f59a23', '#fbc531', '#c0392b'];
const POSICOES = [
  { x: 30, y: 13, giro: -12 },
  { x: 60, y: 17, giro: 0 },
  { x: 90, y: 13, giro: 12 },
];

/* Cada trecho tem ~120px; a quantidade acompanha a largura da tela para o
   fio começar e terminar exatamente nas bordas (sem trecho cortado). */
const LARGURA_TRECHO = 120;
const el = ref(null);
const quantidade = ref(12);

function trechoComLampadas(i) {
  return POSICOES.map((pos, j) => {
    const n = i * POSICOES.length + j;
    return { ...pos, cor: CORES[n % CORES.length], atraso: `${(n % 4) * 0.35}s` };
  });
}

const trechos = computed(() =>
  Array.from({ length: quantidade.value }, (_, i) => trechoComLampadas(i))
);

let observador;
function medir() {
  const largura = el.value?.clientWidth || window.innerWidth;
  quantidade.value = Math.max(3, Math.round(largura / LARGURA_TRECHO));
}

onMounted(() => {
  medir();
  if (typeof ResizeObserver !== 'undefined' && el.value) {
    observador = new ResizeObserver(medir);
    observador.observe(el.value);
  }
});
onUnmounted(() => observador?.disconnect());
</script>

<template>
  <div v-if="tema?.id === 'natal'" ref="el" class="guirlanda" aria-hidden="true">
    <svg v-for="(lampadas, i) in trechos" :key="i" viewBox="0 0 120 40" preserveAspectRatio="none">
      <path
        d="M0 3 Q 60 30 120 3"
        fill="none"
        stroke="#3a2a16"
        stroke-width="2"
        stroke-linecap="round"
      />
      <circle cx="0" cy="3" r="2.6" fill="#3a2a16" />
      <circle cx="120" cy="3" r="2.6" fill="#3a2a16" />
      <g
        v-for="(l, j) in lampadas"
        :key="j"
        :transform="`translate(${l.x} ${l.y}) rotate(${l.giro})`"
      >
        <!-- castanha: o "soquete" preso no fio -->
        <path
          d="M-1 6 C -6 5 -6.5 -1 -2 -2 C 2 -3 5.5 -1.5 5 1.5 C 4.6 3.6 2.6 3.6 1.8 5 C 1 6.4 0 6.2 -1 6 Z"
          fill="#9a9160"
          stroke="#3a2a16"
          stroke-width="1.5"
          stroke-linejoin="round"
        />
        <!-- caju: a "lâmpada" que pisca -->
        <path
          class="guirlanda-lampada"
          :style="{ '--cor': l.cor, animationDelay: l.atraso }"
          d="M0 5 C 4 5 6 7 6.8 10 C 7.8 13 8.4 15.5 7.8 18 C 7 21 3.5 22 0 22 C -3.5 22 -7 21 -7.8 18 C -8.4 15.5 -7.8 13 -6.8 10 C -6 7 -4 5 0 5 Z"
          :fill="l.cor"
          stroke="#3a2a16"
          stroke-width="1.6"
          stroke-linejoin="round"
        />
        <path
          d="M-3.6 10 C -4.4 12.5 -4.6 15 -4 17.5"
          fill="none"
          stroke="#fff"
          stroke-opacity=".6"
          stroke-width="1.6"
          stroke-linecap="round"
        />
      </g>
    </svg>
  </div>
</template>
