<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue';

import imagemPremio from '@/assets/images/caju-surpreso-natal.png';
import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { TEXTO } from '@/data/texts';
import { useCajusStore } from '@/stores/cajus';

/* 0 = domingo, 1 = segunda... Os presentes só aparecem nestes dias. */
const DIAS_COM_PRESENTE = [1];
const ESPERA_MIN = 8000;
const ESPERA_MAX = 25000;
const TEMPO_NA_TELA = 7000;
/* Chance de cada prêmio principal, na ordem de TEXTO.premiosPrincipais.
 * O que sobra é dividido entre as outras recompensas. */
const CHANCES_PRINCIPAIS = [0.15, 0.2];

const { tema } = useTemaSazonal();
const cajus = useCajusStore();

const presente = ref(null);
const premio = ref(null);
const botaoFechar = ref(null);
let temporizador;

function agendar() {
  clearTimeout(temporizador);
  const espera = ESPERA_MIN + Math.random() * (ESPERA_MAX - ESPERA_MIN);
  temporizador = setTimeout(aparecer, espera);
}

function aparecer() {
  // Posição em %, com margem para o presente não sair da tela.
  presente.value = { x: 5 + Math.random() * 85, y: 15 + Math.random() * 70 };
  temporizador = setTimeout(sumir, TEMPO_NA_TELA);
}

function sumir() {
  presente.value = null;
  agendar();
}

function sortearPremio() {
  let sorteio = Math.random();
  for (const [i, chance] of CHANCES_PRINCIPAIS.entries()) {
    if (sorteio < chance) return TEXTO.premiosPrincipais[i];
    sorteio -= chance;
  }
  const lista = TEXTO.recompensasPresente;
  return lista[Math.floor(Math.random() * lista.length)];
}

async function abrir() {
  clearTimeout(temporizador);
  presente.value = null;
  premio.value = sortearPremio();
  cajus.coletar('presente');
  await nextTick();
  botaoFechar.value?.focus();
}

// O próximo presente só é agendado depois que a pessoa lê e fecha o prêmio.
function fechar() {
  premio.value = null;
  agendar();
}

onMounted(() => {
  if (tema.value?.id !== 'natal') return;
  // `?presente=sempre` libera o teste em qualquer dia da semana.
  const forcado = new URLSearchParams(window.location.search).get('presente') === 'sempre';
  if (forcado || DIAS_COM_PRESENTE.includes(new Date().getDay())) agendar();
});
onUnmounted(() => clearTimeout(temporizador));
</script>

<template>
  <button
    v-if="presente"
    type="button"
    class="presente-surpresa"
    :style="{ left: `${presente.x}%`, top: `${presente.y}%` }"
    aria-label="Abrir presente de Natal"
    @click="abrir"
  >
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <g stroke="#3a2a16" stroke-width="3" stroke-linejoin="round">
        <rect x="10" y="28" width="44" height="30" rx="3" fill="#c9322b" />
        <rect x="6" y="19" width="52" height="12" rx="3" fill="#e53935" />
        <rect x="27" y="19" width="10" height="39" fill="#fbc531" />
        <path d="M32 19C20 20 12 12 18 7s13 3 14 12c1-9 8-17 14-12s-2 13-14 12z" fill="#fbc531" />
      </g>
    </svg>
  </button>

  <div v-if="premio" class="premio-fundo" @click.self="fechar" @keydown.esc="fechar">
    <div class="premio-cartao" role="dialog" aria-modal="true" aria-labelledby="premio-texto">
      <img class="premio-img" :src="imagemPremio" alt="Caju surpreso com gorro de Natal" />
      <p id="premio-texto" class="premio-texto">{{ premio }}</p>
      <button ref="botaoFechar" type="button" class="premio-fechar" @click="fechar">
        Aceito meu prêmio
      </button>
    </div>
  </div>
</template>
