<script setup>
import { useTemaSazonal } from '@/composables/useTemaSazonal';

const { tema } = useTemaSazonal();

/* Posições pseudoaleatórias fixas: a neve fica igual a cada render. */
const flocos = Array.from({ length: 40 }, (_, i) => ({
  '--x': `${(i * 37) % 100}%`,
  '--tamanho': `${4 + ((i * 7) % 5)}px`,
  '--duracao': `${9 + ((i * 13) % 9)}s`,
  '--atraso': `-${(i * 11) % 17}s`,
  '--deriva': `${((i * 17) % 60) - 30}px`,
}));

/* Fogos: posição, cor e atraso de cada explosão (ficam mais nas laterais e no alto). */
const FOGOS = [
  { x: 8, y: 22, cor: '#e0a100', atraso: 0 },
  { x: 90, y: 18, cor: '#212ad2', atraso: 0.9 },
  { x: 24, y: 12, cor: '#e2543e', atraso: 1.7 },
  { x: 76, y: 36, cor: '#e0a100', atraso: 2.4 },
  { x: 5, y: 62, cor: '#3e7c4f', atraso: 3.1 },
  { x: 94, y: 68, cor: '#a03bb5', atraso: 3.8 },
];
const RAIOS = 12;
</script>

<template>
  <div v-if="tema?.id === 'natal'" class="tema-neve" aria-hidden="true">
    <span v-for="(estilo, i) in flocos" :key="i" class="tema-floco" :style="estilo"></span>
  </div>
  <div v-else-if="tema?.id === 'anonovo'" class="tema-fogos" aria-hidden="true">
    <span
      v-for="(f, i) in FOGOS"
      :key="i"
      class="tema-fogo"
      :style="{ left: `${f.x}%`, top: `${f.y}%`, '--cor': f.cor, '--atraso': `${f.atraso}s` }"
    >
      <i v-for="r in RAIOS" :key="r" :style="{ '--angulo': `${(360 / RAIOS) * r}deg` }"></i>
    </span>
  </div>
</template>
