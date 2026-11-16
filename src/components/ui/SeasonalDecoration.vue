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
</script>

<template>
  <div v-if="tema?.id === 'natal'" class="tema-neve" aria-hidden="true">
    <span v-for="(estilo, i) in flocos" :key="i" class="tema-floco" :style="estilo"></span>
  </div>
</template>
