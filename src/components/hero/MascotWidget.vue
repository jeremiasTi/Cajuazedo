<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';

import { useParticles } from '@/composables/useParticles';
import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { TEXTO } from '@/data/texts';
import { useCajusStore } from '@/stores/cajus';
import { sorteio } from '@/utils/rng';

const cajus = useCajusStore();
const { confete } = useParticles();
const { tema } = useTemaSazonal();

/** Frases do tema sazonal entram junto com as de sempre. */
const comGorro = computed(() => tema.value?.id === 'natal');
const frasesIdle = () => [...TEXTO.balaoIdle, ...(tema.value?.frasesMascote ?? [])];

/* Braços (do corpo até a mão). A mão da esquerda aponta para o conteúdo; a da direita acena
   e faz um "joinha" quando o mascote é clicado. */
const BRACOS = ['M46 144 C 40 143 35 141 31 139', 'M154 140 C 168 134 176 122 175 108'];
/* Luvas sempre brancas; o punho acompanha o tema (vermelho no Natal). */
const corPunho = computed(() => (comGorro.value ? '#c62828' : '#f09000'));

const balaoVisivel = ref(false);
const balaoTexto = ref(TEXTO.balaoIdle[0]);
const pulando = ref(false);
const joinha = ref(false);
let temporizadorJoinha = null;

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
  temporizadorOcultar = setTimeout(() => (balaoVisivel.value = false), 6200);
}

function cicloIdle() {
  if (!balaoVisivel.value) falar(fraseAleatoria(frasesIdle()));
  temporizadorIdle = setTimeout(cicloIdle, sorteio(8000, 14000));
}

/* Intervalo mínimo entre coletas: segurar Enter (ou clicar sem parar) não vira farm de cajus. */
const INTERVALO_COLETA_MS = 700;
let ultimaColeta = 0;

/** Enter mantido pressionado dispara cliques repetidos no botão: ignora a repetição. */
function aoPressionarTecla(evento) {
  if (evento.repeat) evento.preventDefault();
}

async function aoClicar(evento) {
  const agora = Date.now();
  if (agora - ultimaColeta < INTERVALO_COLETA_MS) return;
  ultimaColeta = agora;

  const el = evento.currentTarget;
  const rect = el.getBoundingClientRect();
  confete(rect.left + rect.width / 2, rect.top + rect.height / 3, 14);
  pulando.value = false;
  await nextTick();
  pulando.value = true;
  joinha.value = true;
  clearTimeout(temporizadorJoinha);
  temporizadorJoinha = setTimeout(() => (joinha.value = false), 1400);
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
  clearTimeout(temporizadorJoinha);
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
      @keydown="aoPressionarTecla"
      @mouseenter="aoPassarMouse"
    >
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="mascote-grad-corpo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffd54a" />
            <stop offset=".55" stop-color="#ffa62b" />
            <stop offset="1" stop-color="#f2603a" />
          </linearGradient>
          <linearGradient id="mascote-grad-castanha" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#b3aa72" />
            <stop offset="1" stop-color="#7d7447" />
          </linearGradient>
          <linearGradient id="mascote-grad-gorro" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ef4b43" />
            <stop offset="1" stop-color="#b71c1c" />
          </linearGradient>

          <!-- gestos da luva (sem o punho): mão aberta, joinha e indicador apontando -->
          <g id="mao-aberta">
            <rect
              x="-9"
              y="-19"
              width="6.4"
              height="15"
              rx="3.2"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <rect
              x="-3.2"
              y="-23"
              width="6.4"
              height="19"
              rx="3.2"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <rect
              x="2.6"
              y="-19"
              width="6.4"
              height="15"
              rx="3.2"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="-10.5"
              cy="0"
              rx="4.2"
              ry="6.6"
              transform="rotate(-38 -10.5 0)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="0"
              cy="2"
              rx="10.5"
              ry="9"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3.5"
            />
            <path
              d="M-4 -3 V -8 M 3 -3 V -9 M -1 -1 V 2"
              fill="none"
              stroke="#b9b2a6"
              stroke-width="2"
              stroke-linecap="round"
            />
          </g>
          <g id="mao-joinha">
            <rect
              x="-9.5"
              y="-21"
              width="8"
              height="21"
              rx="4"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="0"
              cy="3"
              rx="11.5"
              ry="9.5"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3.5"
            />
            <path
              d="M-2 -1 H 9 M-2 3.5 H 9.5 M-2 8 H 8"
              fill="none"
              stroke="#b9b2a6"
              stroke-width="2"
              stroke-linecap="round"
            />
          </g>
          <g id="mao-aponta">
            <rect
              x="-3.4"
              y="-29"
              width="6.8"
              height="26"
              rx="3.4"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="-9.5"
              cy="2"
              rx="4.2"
              ry="6"
              transform="rotate(-20 -9.5 2)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="0"
              cy="3"
              rx="10.5"
              ry="9"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3.5"
            />
            <path
              d="M3 -1 C 8 -1 10 2 9 6 M3 3.5 C 7 3.5 8.5 6 7.5 9"
              fill="none"
              stroke="#b9b2a6"
              stroke-width="2"
              stroke-linecap="round"
            />
          </g>
        </defs>

        <ellipse
          class="mascote-sombra"
          cx="100"
          cy="194"
          rx="46"
          ry="5"
          fill="#3a2a16"
          opacity=".12"
        />

        <!-- castanha (fica escondida debaixo do gorro no Natal) -->
        <g v-if="!comGorro" class="mascote-castanha">
          <path
            d="M86 56 C 70 46 70 20 92 12 C 112 6 130 16 128 32 C 127 41 118 42 113 48 C 107 56 96 62 86 56 Z"
            fill="url(#mascote-grad-castanha)"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linejoin="round"
          />
          <path
            d="M90 22 C 96 17 106 16 112 19"
            fill="none"
            stroke="#fff"
            stroke-opacity=".45"
            stroke-width="3.5"
            stroke-linecap="round"
          />
          <path
            d="M118 14 C 124 2 140 0 148 6 C 142 16 128 20 118 14 Z"
            fill="#6aa84f"
            stroke="#3a2a16"
            stroke-width="3.5"
            stroke-linejoin="round"
          />
          <path
            d="M120 13 C 128 9 136 7 144 7"
            fill="none"
            stroke="#3a2a16"
            stroke-width="2"
            stroke-linecap="round"
            opacity=".6"
          />
        </g>

        <g class="mascote-pes">
          <ellipse
            cx="80"
            cy="186"
            rx="13"
            ry="7.5"
            fill="#6b4226"
            stroke="#3a2a16"
            stroke-width="3.5"
          />
          <ellipse
            cx="120"
            cy="186"
            rx="13"
            ry="7.5"
            fill="#6b4226"
            stroke="#3a2a16"
            stroke-width="3.5"
          />
        </g>

        <g id="mascoteCorpo">
          <path
            d="M100 52 C 126 52 140 64 146 84 C 153 106 162 126 159 150 C 155 176 130 188 100 188 C 70 188 45 176 41 150 C 38 126 47 106 54 84 C 60 64 74 52 100 52 Z"
            fill="url(#mascote-grad-corpo)"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linejoin="round"
          />
          <path
            d="M146 84 C 153 106 162 126 159 150 C 155 176 130 188 100 188 C 128 180 146 160 146 134 C 146 116 142 98 146 84 Z"
            fill="#d9481f"
            opacity=".22"
          />
          <path
            d="M62 96 C 58 108 56 122 58 134"
            fill="none"
            stroke="#fff"
            stroke-opacity=".5"
            stroke-width="6"
            stroke-linecap="round"
          />
          <circle cx="128" cy="160" r="2.2" fill="#c8431f" opacity=".35" />
          <circle cx="138" cy="150" r="1.8" fill="#c8431f" opacity=".35" />
          <circle cx="70" cy="166" r="2" fill="#c8431f" opacity=".3" />
        </g>

        <g v-if="comGorro" class="gorro-natal">
          <path
            d="M60 70 C 62 36 90 16 122 18 C 150 20 170 38 175 62 C 165 58 154 58 143 64 L 141 70 Z"
            fill="url(#mascote-grad-gorro)"
            stroke="#3a2a16"
            stroke-width="4"
            stroke-linejoin="round"
          />
          <path
            d="M78 46 C 92 30 112 24 132 26"
            fill="none"
            stroke="#fff"
            stroke-opacity=".3"
            stroke-width="4"
            stroke-linecap="round"
          />
          <rect
            x="52"
            y="60"
            width="96"
            height="20"
            rx="10"
            fill="#fff"
            stroke="#3a2a16"
            stroke-width="4"
          />
          <path
            d="M62 70 h4 M76 66 h4 M90 72 h4 M104 66 h4 M118 72 h4 M132 67 h4"
            stroke="#d9d4cc"
            stroke-width="3"
            stroke-linecap="round"
          />
          <circle cx="177" cy="66" r="10" fill="#fff" stroke="#3a2a16" stroke-width="4" />
          <circle cx="174" cy="63" r="2.6" fill="#ece7df" />
        </g>

        <g class="mascote-rosto">
          <g class="mascote-olhos">
            <ellipse cx="82" cy="116" rx="7.5" ry="9.5" fill="#3a2a16" />
            <ellipse cx="118" cy="116" rx="7.5" ry="9.5" fill="#3a2a16" />
            <circle cx="84.5" cy="112" r="3" fill="#fff" />
            <circle cx="120.5" cy="112" r="3" fill="#fff" />
          </g>
          <path
            d="M74 101 Q 81 97 88 100"
            fill="none"
            stroke="#3a2a16"
            stroke-width="3"
            stroke-linecap="round"
          />
          <path
            d="M112 100 Q 119 97 126 101"
            fill="none"
            stroke="#3a2a16"
            stroke-width="3"
            stroke-linecap="round"
          />
          <ellipse cx="66" cy="134" rx="9" ry="5.5" fill="#ff5a5f" opacity=".35" />
          <ellipse cx="134" cy="134" rx="9" ry="5.5" fill="#ff5a5f" opacity=".35" />
          <path
            d="M89 134 Q 100 150 111 134 Z"
            fill="#7a2614"
            stroke="#3a2a16"
            stroke-width="3"
            stroke-linejoin="round"
          />
          <path d="M95 141 Q 100 137 105 141 Q 100 146 95 141 Z" fill="#ff8a80" />
        </g>

        <g id="mascoteBracos">
          <!-- braços: tubo com contorno, na cor do corpo -->
          <path
            v-for="(braco, i) in BRACOS"
            :key="`b${i}`"
            :d="braco"
            fill="none"
            stroke="#3a2a16"
            stroke-width="13"
            stroke-linecap="round"
          />
          <path
            v-for="(braco, i) in BRACOS"
            :key="`c${i}`"
            :d="braco"
            fill="none"
            stroke="#ffae33"
            stroke-width="6.5"
            stroke-linecap="round"
          />
          <!-- esquerda: aponta (indicador esticado) para o conteúdo ao lado -->
          <g transform="translate(22 138) rotate(-100)">
            <g class="mascote-aponta">
              <use href="#mao-aponta" />
              <rect
                x="-11.5"
                y="7"
                width="23"
                height="10"
                rx="5"
                :fill="corPunho"
                stroke="#3a2a16"
                stroke-width="3.5"
              />
            </g>
          </g>
          <!-- direita: acena e vira "joinha" ao clicar -->
          <g transform="translate(175 100) scale(-1 1)">
            <g class="mascote-mao" :class="{ 'mascote-joinha': joinha }">
              <use :href="joinha ? '#mao-joinha' : '#mao-aberta'" />
              <rect
                x="-11.5"
                y="7"
                width="23"
                height="10"
                rx="5"
                :fill="corPunho"
                stroke="#3a2a16"
                stroke-width="3.5"
              />
            </g>
          </g>
        </g>
      </svg>
    </button>

    <span class="mascote-dica">clique em mim! +1 caju</span>
  </div>
</template>
