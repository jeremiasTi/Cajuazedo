<script setup>
import { rngComSemente, sorteio } from '@/utils/rng';

const TIPOS = ['caju', 'estrela', 'espiral', 'folha', 'coracao'];
const CORES = ['#f0a800', '#fbb232', '#212ad2', '#3e7c4f', '#e2543e', '#8a7a66'];

/* Gerado uma única vez, com semente fixa: mesma composição em todo carregamento. */
const itens = (() => {
  const rng = rngComSemente(20260909);
  return Array.from({ length: 26 }, (_, i) => ({
    id: i,
    tipo: TIPOS[i % TIPOS.length],
    cor: CORES[Math.floor(rng() * CORES.length)],
    x: rng() * 100,
    y: rng() * 100,
    tam: sorteio(18, 44),
    rot: sorteio(-25, 25),
    opac: sorteio(0.05, 0.13),
  }));
})();

function estilo(item) {
  return {
    left: `${item.x.toFixed(2)}%`,
    top: `${item.y.toFixed(2)}%`,
    width: `${item.tam.toFixed(0)}px`,
    transform: `rotate(${item.rot.toFixed(0)}deg)`,
    opacity: item.opac.toFixed(2),
    color: item.cor,
  };
}
</script>

<template>
  <div class="fundo" aria-hidden="true">
    <span v-for="item in itens" :key="item.id" class="fundo-item" :style="estilo(item)">
      <svg v-if="item.tipo === 'caju'" viewBox="0 0 64 64">
        <path
          d="M32 8C20 8 12 20 12 33c0 8 4 12 7 15 2-1 3-2.5 3-5 0-2.5-1.5-5-1.5-7.5C20.5 32 24 29.5 27 29.5s8 3.5 8 6.5c0 3-1.5 5.5-1.5 9 0 2.5 1.5 4 3 5 3-3 6.5-7 6.5-13 0-13-6-29-11-29z"
          fill="currentColor"
        />
      </svg>
      <svg v-else-if="item.tipo === 'estrela'" viewBox="0 0 40 40">
        <path
          d="M20 3c1.5 7 4 10 8 12-4 2.5-6.5 5-8 12-1.5-7-4-9.5-8-12 4-2 6.5-5 8-12z"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linejoin="round"
        />
      </svg>
      <svg v-else-if="item.tipo === 'espiral'" viewBox="0 0 48 48">
        <path
          d="M24 6c7 0 13 5 13 12 0 6-4 9-8 12-5 4-8 8-8 14"
          fill="none"
          stroke="currentColor"
          stroke-width="2.6"
          stroke-linecap="round"
        />
      </svg>
      <svg v-else-if="item.tipo === 'folha'" viewBox="0 0 48 48">
        <path
          d="M8 40C14 22 28 12 42 6c0 18-12 32-34 34z"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linejoin="round"
        />
        <path
          d="M8 40C20 28 30 20 42 6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
      <svg v-else viewBox="0 0 48 48">
        <path
          d="M24 40S8 30 8 18c0-6 5-10 10-10 4 0 6 2 6 2s2-2 6-2c5 0 10 4 10 10 0 12-16 22-16 22z"
          fill="none"
          stroke="currentColor"
          stroke-width="2.6"
          stroke-linejoin="round"
        />
      </svg>
    </span>
  </div>
</template>
