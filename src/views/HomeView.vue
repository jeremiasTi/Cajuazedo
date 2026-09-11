<script setup>
import { onMounted } from 'vue';

import FilterBar from '@/components/catalog/FilterBar.vue';
import SystemSection from '@/components/catalog/SystemSection.vue';
import HeroSection from '@/components/hero/HeroSection.vue';
import { useSystemsStore } from '@/stores/systems';

const systems = useSystemsStore();

onMounted(() => systems.carregarSistemas());
</script>

<template>
  <HeroSection />

  <main class="conteudo">
    <div v-if="systems.carregando" class="aviso-geral" role="status">Carregando sistemas...</div>

    <div v-else-if="systems.erro" class="aviso-geral" role="alert">
      {{ systems.erro }}
      <button class="pill" type="button" @click="systems.carregarSistemas()">
        Tentar novamente
      </button>
    </div>

    <div v-else-if="systems.total === 0" class="aviso-geral">
      Nenhum sistema cadastrado ainda.
    </div>

    <template v-else>
      <FilterBar />

      <SystemSection
        v-for="chave in systems.secoesVisiveis"
        :key="chave"
        :chave="chave"
      />
    </template>
  </main>
</template>
