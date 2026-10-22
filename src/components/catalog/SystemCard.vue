<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

import EnvironmentLink from '@/components/catalog/EnvironmentLink.vue';
import { useCardTilt } from '@/composables/useCardTilt';
import { CATEGORIAS } from '@/data/systems';

const props = defineProps({
  sistema: { type: Object, required: true },
});

const cardEl = ref(null);
useCardTilt(cardEl);

const categoria = CATEGORIAS[props.sistema.category];
const links = Object.entries(props.sistema.links);
const status = ref('checking');
let timer;

async function verificarDisponibilidade() {
  const resultados = await Promise.all(
    links.map(async ([, url]) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        await fetch(url, { mode: 'no-cors', signal: controller.signal, cache: 'no-store' });
        return true;
      } catch {
        return false;
      } finally {
        clearTimeout(timeout);
      }
    }),
  );
  status.value = resultados.some(Boolean) ? 'online' : 'offline';
}

onMounted(() => {
  verificarDisponibilidade();
  timer = setInterval(verificarDisponibilidade, 60000);
});
onUnmounted(() => clearInterval(timer));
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
      <span class="system-status" :class="`is-${status}`" :aria-label="`Sistema ${status === 'checking' ? 'em verificação' : status}`" :title="status === 'checking' ? 'Verificando disponibilidade' : status === 'online' ? 'Sistema respondendo' : 'Sistema indisponível'">
        <span class="dot"></span>
      </span>
    </header>

    <p v-if="sistema.description" class="card-desc">{{ sistema.description }}</p>

    <div class="card-links">
      <EnvironmentLink v-for="[tipo, url] in links" :key="tipo" :tipo="tipo" :url="url" />
    </div>
  </article>
</template>
