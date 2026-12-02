<script setup>
import AppFooter from '@/components/layout/AppFooter.vue';
import AppHeader from '@/components/layout/AppHeader.vue';
import DoodleBackground from '@/components/ui/DoodleBackground.vue';
import ParticlesLayer from '@/components/ui/ParticlesLayer.vue';
import SantaSleigh from '@/components/ui/SantaSleigh.vue';
import SeasonalDecoration from '@/components/ui/SeasonalDecoration.vue';
import ToastContainer from '@/components/ui/ToastContainer.vue';
import { useEasterEgg } from '@/composables/useEasterEgg';

useEasterEgg();
</script>

<template>
  <DoodleBackground />
  <SeasonalDecoration />
  <SantaSleigh />
  <AppHeader />
  <RouterView />
  <AppFooter />
  <ToastContainer />
  <ParticlesLayer />
</template>
