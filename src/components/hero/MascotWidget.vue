<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

import { useParticles } from '@/composables/useParticles';
import { TEXTO } from '@/data/texts';
import { useCajusStore } from '@/stores/cajus';
import { sorteio } from '@/utils/rng';

const cajus = useCajusStore();
const { confete } = useParticles();

const balaoVisivel = ref(false);
const balaoTexto = ref(TEXTO.balaoIdle[0]);
const pulando = ref(false);

let temporizadorOcultar = null;
let temporizadorIdle = null;

function fraseAleatoria(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

async function falar(texto) {
  balaoTexto.value = texto;
  balaoVisivel.value = false;
  await nextTick();
  balaoVisivel.value = true;
  clearTimeout(temporizadorOcultar);
  temporizadorOcultar = setTimeout(() => (balaoVisivel.value = false), 4200);
}

function cicloIdle() {
  if (!balaoVisivel.value) falar(fraseAleatoria(TEXTO.balaoIdle));
  temporizadorIdle = setTimeout(cicloIdle, sorteio(8000, 14000));
}

async function aoClicar(evento) {
  const el = evento.currentTarget;
  const rect = el.getBoundingClientRect();
  confete(rect.left + rect.width / 2, rect.top + rect.height / 3, 14);
  pulando.value = false;
  await nextTick();
  pulando.value = true;
  cajus.coletar('mascote');
  falar(fraseAleatoria(TEXTO.balaoClique));
}

function aoPassarMouse() {
  falar('Oi! Clica em mim! +1 caju!');
}

onMounted(() => {
  temporizadorIdle = setTimeout(cicloIdle, 1500);
});

onUnmounted(() => {
  clearTimeout(temporizadorIdle);
  clearTimeout(temporizadorOcultar);
});
</script>

<template>
  <div class="hero-mascote">
    <div class="balao" :class="{ visivel: balaoVisivel }" role="status">
      <span>{{ balaoTexto }}</span>
      <svg class="balao-bico" viewBox="0 0 24 14" aria-hidden="true">
        <path d="M2 0 C 10 14 16 14 22 2 Z" fill="#fff" />
      </svg>
    </div>

    <button
      class="mascote"
      :class="{ pulo: pulando }"
      type="button"
      aria-label="Mascote caju — clique para coletar"
      @click="aoClicar"
      @mouseenter="aoPassarMouse"
    >
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <g id="mascoteCorpo">
          <path
            d="M118 30 C 80 8 40 30 32 66 C 24 102 46 138 86 158 C 108 170 126 164 130 148 C 133 135 124 124 118 112 C 113 103 118 96 124 92 C 148 78 160 54 148 38 C 145 33 138 31 118 30 Z"
            fill="#f0a800"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linejoin="round"
          />
          <path
            d="M62 70 C 56 74 54 80 55 86"
            fill="none"
            stroke="#3a2a16"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <path
            d="M100 88 C 96 92 94 97 95 102"
            fill="none"
            stroke="#3a2a16"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <path
            d="M52 128 C 64 142 86 148 108 138"
            fill="none"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linecap="round"
          />
          <circle cx="66" cy="52" r="5" fill="#3a2a16" />
          <circle cx="92" cy="48" r="5" fill="#3a2a16" />
          <circle cx="67.5" cy="53.5" r="1.6" fill="#fff" />
          <circle cx="93.5" cy="49.5" r="1.6" fill="#fff" />
          <path
            d="M84 36 C 92 26 108 24 118 30"
            fill="none"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linecap="round"
          />
          <path
            d="M120 30 C 132 22 148 26 152 40"
            fill="none"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linecap="round"
          />
        </g>
        <g id="mascoteBracos">
          <path
            d="M36 96 C 22 88 16 74 18 62"
            fill="none"
            stroke="#3a2a16"
            stroke-width="6"
            stroke-linecap="round"
          />
          <path
            d="M132 116 C 148 112 158 100 160 88"
            fill="none"
            stroke="#3a2a16"
            stroke-width="6"
            stroke-linecap="round"
          />
        </g>
      </svg>
    </button>

    <span class="mascote-dica">clique em mim! +1 caju</span>
  </div>
</template>
