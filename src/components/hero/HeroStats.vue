<script setup>
import { computed } from 'vue';

import { useSystemsStore } from '@/stores/systems';

const systems = useSystemsStore();
const stats = computed(() => systems.stats);
</script>

<template>
  <div class="hero-stats">
    <div class="notinha nota-1">
      <b>{{ stats.total }}</b>
      <span>sistemas no ar</span>
    </div>
    <div class="notinha nota-2">
      <b>{{ stats.epub }}</b>
      <span>municípios · e-public</span>
    </div>
    <div class="notinha nota-3">
      <b>{{ stats.einst }}</b>
      <span>instituições · e-institucional</span>
    </div>
  </div>
</template>
