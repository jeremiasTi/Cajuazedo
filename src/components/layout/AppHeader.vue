<script setup>
import { computed } from 'vue';

import CajuCounter from '@/components/ui/CajuCounter.vue';
import MusicaNatalToggle from '@/components/ui/MusicaNatalToggle.vue';
import SeasonalGarland from '@/components/ui/SeasonalGarland.vue';
import { useSystemsStore } from '@/stores/systems';
import logo from '@/assets/images/logo.png';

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
        <img class="logo" :src="logo" alt="" />
        <span class="marca-txt">caju<em>TEC</em><small>Central de Acessos</small></span>
      </a>

      <div class="nav-espaco"></div>

      <MusicaNatalToggle />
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
    <SeasonalGarland />
  </header>
</template>
