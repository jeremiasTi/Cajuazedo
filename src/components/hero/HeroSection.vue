<script setup>
import PainelAnoNovo from '@/components/ui/PainelAnoNovo.vue';
import HeroStats from '@/components/hero/HeroStats.vue';
import MascotWidget from '@/components/hero/MascotWidget.vue';
import { useTemaSazonal } from '@/composables/useTemaSazonal';

const { tema } = useTemaSazonal();
</script>

<template>
  <section id="topo" class="hero">
    <div class="hero-inner">
      <div class="hero-texto">
        <span class="hero-selo">{{
          tema?.selo ?? 'Central oficial · status atualizado em cada sistema'
        }}</span>

        <h1 class="hero-titulo">
          Todos os sistemas <span class="destaque">Caju TEC</span>{{ ' ' }}
          <span class="riscado">num só lugar</span>
          <svg
            class="rabisco"
            viewBox="0 0 220 14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M4 9 Q 30 3 58 7 T 118 8 T 174 5 T 214 7"
              fill="none"
              stroke="#f09000"
              stroke-width="4"
              stroke-linecap="round"
            />
          </svg>
        </h1>

        <p class="hero-sub">
          Repositório oficial dos ambientes de <strong>produção</strong>,
          <strong>homologação</strong> e <strong>desenvolvimento</strong> dos sistemas de gestão
          escolar da Caju TEC.
        </p>

        <div class="hero-anotacao">
          <svg viewBox="0 0 90 60" aria-hidden="true">
            <path
              d="M78 4 C 60 18 34 22 8 16"
              fill="none"
              stroke="#3a2a16"
              stroke-width="2.5"
              stroke-linecap="round"
            />
            <path
              d="M12 20 L 6 14 M12 20 L 14 10"
              fill="none"
              stroke="#3a2a16"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>
          <span class="anotacao-txt">100% atualizado<br />com caju e café</span>
        </div>

        <PainelAnoNovo />
        <HeroStats />
      </div>

      <MascotWidget />

      <div class="hero-carimbo" aria-hidden="true">
        <span>Castanha</span>
        <small>CAJU TEC</small>
      </div>
    </div>
  </section>
</template>
