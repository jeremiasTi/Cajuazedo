<script setup>
import { computed } from 'vue';

import SystemCard from '@/components/catalog/SystemCard.vue';
import { TEXTO } from '@/data/texts';
import { useSystemsStore } from '@/stores/systems';
import { filtrarPorBusca } from '@/utils/textSearch';

const props = defineProps({
  chave: { type: String, required: true },
});

const systems = useSystemsStore();

const categoria = computed(() => systems.categorias[props.chave] || {});
const busca = computed(() => systems.busca);
const sistemas = computed(() =>
  filtrarPorBusca(
    systems.sistemas.filter((s) => s.category === props.chave),
    busca.value
  )
);
const semResultados = computed(() => sistemas.value.length === 0);
</script>

<template>
  <section class="secao" :class="{ 'secao-interna': props.chave === 'interno' }">
    <div class="secao-titulo">
      <span class="secao-icone" :style="{ background: categoria.color }">{{ categoria.icon }}</span>
      <div>
        <h2>{{ categoria.title }}</h2>
        <span class="secao-sub">{{ categoria.subtitle }}</span>
      </div>
      <svg
        class="secao-risco"
        viewBox="0 0 120 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 6 Q 25 2 50 6 T 118 5"
          fill="none"
          :stroke="categoria.color"
          stroke-width="3"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <div class="grid">
      <SystemCard v-for="sistema in sistemas" :key="sistema.code" :sistema="sistema" />

      <div v-if="semResultados" class="vazio">
        <template v-if="busca">Nada por aqui para <b>“{{ busca }}”</b>... tenta outra busca!</template>
        <template v-else>{{ TEXTO.categoriaVazia }}</template>
      </div>
    </div>
  </section>
</template>
