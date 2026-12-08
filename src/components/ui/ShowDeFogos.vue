<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

defineProps({ texto: { type: String, required: true } });
const emit = defineEmits(['fechar']);

/* Tempo do foguete subindo (o mesmo da animação `subir-foguete` no CSS). */
const SUBIDA_MS = 1300;

/* Explosões: a primeira é a do foguete; as outras vêm em volta, logo depois. */
const EXPLOSOES = [
  { x: 50, y: 30, cor: '#fbc531', atraso: 0 },
  { x: 20, y: 24, cor: '#ff5c8a', atraso: 0.35 },
  { x: 80, y: 22, cor: '#4fd1ff', atraso: 0.6 },
  { x: 14, y: 68, cor: '#7dde6a', atraso: 0.9 },
  { x: 86, y: 70, cor: '#c58bff', atraso: 1.2 },
];
const FAISCAS = 24;

const explodiu = ref(false);
const botao = ref(null);
let temporizador = null;

async function explodir() {
  explodiu.value = true;
  await nextTick();
  botao.value?.focus();
}

onMounted(() => {
  // Quem pediu menos movimento vê a frase direto.
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) explodir();
  else temporizador = setTimeout(explodir, SUBIDA_MS);
});
onUnmounted(() => clearTimeout(temporizador));
</script>

<template>
  <Teleport to="body">
    <div class="show-fogos" @click.self="emit('fechar')" @keydown.esc="emit('fechar')">
      <span v-if="!explodiu" class="foguete" aria-hidden="true"></span>

      <template v-else>
        <span
          v-for="(e, i) in EXPLOSOES"
          :key="i"
          class="explosao"
          aria-hidden="true"
          :style="{ left: `${e.x}%`, top: `${e.y}%`, '--cor': e.cor, '--atraso': `${e.atraso}s` }"
        >
          <i
            v-for="n in FAISCAS"
            :key="n"
            :style="{
              '--angulo': `${(360 / FAISCAS) * n}deg`,
              '--alcance': n % 2 ? '150px' : '95px',
            }"
          ></i>
        </span>

        <div class="show-cartao" role="dialog" aria-modal="true" aria-labelledby="show-texto">
          <p id="show-texto">{{ texto }}</p>
          <button ref="botao" type="button" class="frase-botao" @click="emit('fechar')">
            Fechar
          </button>
        </div>
      </template>
    </div>
  </Teleport>
</template>
