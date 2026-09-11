<script setup>
import { computed } from 'vue';

import { useCajusStore } from '@/stores/cajus';

const cajus = useCajusStore();

const progresso = computed(() => `${cajus.progressoPct}%`);
</script>

<template>
  <button class="contador" type="button" :title="cajus.titulo" :aria-label="cajus.titulo">
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M32 8C20 8 12 20 12 33c0 8 4 12 7 15 2-1 3-2.5 3-5 0-2.5-1.5-5-1.5-7.5C20.5 32 24 29.5 27 29.5s8 3.5 8 6.5c0 3-1.5 5.5-1.5 9 0 2.5 1.5 4 3 5 3-3 6.5-7 6.5-13 0-13-6-29-11-29z"
        fill="#f09000"
        stroke="#3a2a16"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
    </svg>
    <span class="contador-num">{{ cajus.total }}</span>
    <span class="contador-barra" aria-hidden="true">
      <span :style="{ width: progresso }"></span>
    </span>
  </button>
</template>
