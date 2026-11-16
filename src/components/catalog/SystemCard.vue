<script setup>
import { ref } from 'vue';

import EnvironmentLink from '@/components/catalog/EnvironmentLink.vue';
import { useCardTilt } from '@/composables/useCardTilt';
import { useDisponibilidade } from '@/composables/useDisponibilidade';
import { CATEGORIAS } from '@/data/systems';

const props = defineProps({
  sistema: { type: Object, required: true },
});

const cardEl = ref(null);
useCardTilt(cardEl);

const categoria = CATEGORIAS[props.sistema.category];
const links = Object.entries(props.sistema.links);
const statusPorUrl = useDisponibilidade(links.map(([, url]) => url));
</script>

<template>
  <article ref="cardEl" class="card">
    <div class="card-fita" aria-hidden="true"></div>

    <header class="card-topo">
      <div class="sigla" :style="{ background: categoria.color }">{{ sistema.code }}</div>
      <div class="card-info">
        <h3 class="card-nome">{{ sistema.name }}</h3>
        <span class="card-cat" :style="{ '--cor': categoria.color }">{{ categoria.label }}</span>
      </div>
    </header>

    <p v-if="sistema.description" class="card-desc">{{ sistema.description }}</p>

    <div class="card-links">
      <EnvironmentLink
        v-for="[tipo, url] in links"
        :key="tipo"
        :tipo="tipo"
        :url="url"
        :status="statusPorUrl[url]"
      />
    </div>
  </article>
</template>
