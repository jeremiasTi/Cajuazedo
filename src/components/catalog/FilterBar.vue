<script setup>
import { computed } from 'vue';

import { useSystemsStore } from '@/stores/systems';

const systems = useSystemsStore();

const pills = computed(() => systems.pills);
const filtroAtivo = computed(() => systems.filtro);
</script>

<template>
  <div class="filtros" role="group" aria-label="Filtrar categorias">
    <button
      v-for="pill in pills"
      :key="pill.id"
      class="pill"
      :class="{ active: filtroAtivo === pill.id }"
      type="button"
      :aria-pressed="filtroAtivo === pill.id"
      @click="systems.definirFiltro(pill.id)"
    >
      {{ pill.rotulo }} <span class="pill-cnt">{{ pill.cnt }}</span>
    </button>
  </div>
</template>
