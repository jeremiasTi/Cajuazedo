<script setup>
import { AMBIENTES } from '@/data/systems';
import { useParticles } from '@/composables/useParticles';
import { useCajusStore } from '@/stores/cajus';
import { classeStatus, ROTULOS_STATUS } from '@/utils/statusLabels';

const props = defineProps({
  tipo: { type: String, required: true },
  url: { type: String, required: true },
  status: { type: String, default: 'checking' },
});

const cajus = useCajusStore();
const { confete } = useParticles();

const ambiente = AMBIENTES[props.tipo];

const host = props.url.replace(/^https?:\/\//, '');

const estilos = {
  '--cor': ambiente.color,
  '--fundo': ambiente.background,
  '--borda': ambiente.border,
};

function aoAbrir(evento) {
  cajus.coletar('link');
  confete(evento.clientX, evento.clientY, 8);
}
</script>

<template>
  <a
    class="env"
    :class="tipo"
    :href="url"
    target="_blank"
    rel="noopener"
    :style="estilos"
    @click="aoAbrir"
  >
    <span class="env-tag" :style="{ background: ambiente.color }">{{ ambiente.label }}</span>
    <span class="env-url">{{ host }}</span>
    <span
      class="env-status"
      :class="classeStatus(status)"
      role="img"
      :aria-label="ROTULOS_STATUS[status]"
      :title="ROTULOS_STATUS[status]"
    ></span>
    <svg
      class="env-seta"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  </a>
</template>
