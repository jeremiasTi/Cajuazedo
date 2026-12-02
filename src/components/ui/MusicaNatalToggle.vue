<script setup>
import { computed, onMounted, onUnmounted } from 'vue';

import { useMusicaNatal } from '@/composables/useMusicaNatal';
import { useTemaSazonal } from '@/composables/useTemaSazonal';

const { tema } = useTemaSazonal();
const { silenciada, alternar, iniciarNaPrimeiraInteracao } = useMusicaNatal();

const rotulo = computed(() =>
  silenciada.value ? 'Ativar música de Natal' : 'Silenciar música de Natal'
);

let cancelar = () => {};
onMounted(() => {
  if (tema.value?.id === 'natal') cancelar = iniciarNaPrimeiraInteracao();
});
onUnmounted(() => cancelar());
</script>

<template>
  <button
    v-if="tema?.id === 'natal'"
    class="musica-toggle"
    :class="{ 'musica-off': silenciada }"
    type="button"
    :title="rotulo"
    :aria-label="rotulo"
    :aria-pressed="!silenciada"
    @click="alternar"
  >
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linejoin="round"
      />
      <g
        v-if="!silenciada"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M15.5 9.5a4 4 0 0 1 0 5" />
        <path d="M18.3 7a7.5 7.5 0 0 1 0 10" />
      </g>
      <path
        v-else
        d="m15.5 9.5 5 5m0-5-5 5"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  </button>
</template>
