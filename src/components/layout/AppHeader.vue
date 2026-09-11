<script setup>
import { computed } from 'vue';

import CajuCounter from '@/components/ui/CajuCounter.vue';
import { useSystemsStore } from '@/stores/systems';

const systems = useSystemsStore();

const busca = computed(() => systems.busca);

function aoBuscar(evento) {
  systems.definirBusca(evento.target.value);
}
</script>

<template>
  <header class="topo">
    <nav class="nav" aria-label="Navegação principal">
      <a class="marca" href="#topo" aria-label="Caju TEC — voltar ao topo">
        <svg class="logo" viewBox="0 0 64 64" aria-hidden="true">
          <path
            d="M33 7C20 7 9 21 9 37c0 9 5 15 10 19 2-1 4-3 4-6 0-3-2-6-2-9 0-4 4-7 8-7s10 4 10 8c0 4-2 7-2 11 0 3 2 5 4 6 4-3 8-8 8-16 0-16-8-36-18-36z"
            fill="#f09000"
            stroke="#3a2a16"
            stroke-width="2.5"
            stroke-linejoin="round"
          />
          <path
            d="M24 34c1.5 3 3.5 5 6 6"
            fill="none"
            stroke="#3a2a16"
            stroke-width="2.5"
            stroke-linecap="round"
          />
          <path
            d="M38 34c-1.5 3-3.5 5-6 6"
            fill="none"
            stroke="#3a2a16"
            stroke-width="2.5"
            stroke-linecap="round"
          />
          <circle cx="28" cy="28" r="2.2" fill="#3a2a16" />
          <circle cx="38" cy="28" r="2.2" fill="#3a2a16" />
        </svg>
        <span class="marca-txt">caju<em>TEC</em><small>Central de Acessos</small></span>
      </a>

      <div class="nav-espaco"></div>

      <CajuCounter />

      <label class="busca">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="text"
          placeholder="Buscar sistema ou cidade..."
          autocomplete="off"
          aria-label="Buscar sistema ou cidade"
          :value="busca"
          @input="aoBuscar"
        />
      </label>
    </nav>
  </header>
</template>
