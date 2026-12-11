<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue';

import { useParticles } from '@/composables/useParticles';
import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { TEXTO } from '@/data/texts';
import { useCajusStore } from '@/stores/cajus';
import { anoComemorado } from '@/utils/anoNovo';
import { sorteio } from '@/utils/rng';

const cajus = useCajusStore();
const { confete } = useParticles();
const { tema } = useTemaSazonal();

/** Frases do tema sazonal entram junto com as de sempre. */
const comGorro = computed(() => tema.value?.id === 'natal');
const comChapeu = computed(() => tema.value?.id === 'anonovo');
const ano = anoComemorado();
const frasesIdle = () => [
  ...TEXTO.balaoIdle,
  ...(tema.value?.frasesMascote ?? []),
  ...(comGorro.value ? [TEXTO.perguntaBolo] : []),
];

/* Braços (do corpo até a mão). As duas mãos acenam, e acenam mais rápido ("festa") ao clicar. */
const BRACOS = ['M46 140 C 32 134 24 122 25 108', 'M154 140 C 168 134 176 122 175 108'];
/* Luvas sempre brancas; o punho acompanha o tema (vermelho no Natal). */
const corPunho = computed(() => (comGorro.value ? '#c62828' : '#f09000'));

/* No Natal o caju oferece um bolo de chocolate (ou a pendência, se preferir). */
const rotuloMascote = computed(() =>
  comGorro.value
    ? `Mascote caju segurando um bolo de chocolate: ${TEXTO.perguntaBolo} — clique para coletar`
    : 'Mascote caju — clique para coletar'
);

const balaoVisivel = ref(false);
const balaoTexto = ref(TEXTO.balaoIdle[0]);
const pulando = ref(false);
const festa = ref(false);
let temporizadorFesta = null;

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

/* No Natal a primeira fala é sempre a pergunta do bolo. */
let primeiraFala = true;

function cicloIdle() {
  if (!balaoVisivel.value) {
    falar(primeiraFala && comGorro.value ? TEXTO.perguntaBolo : fraseAleatoria(frasesIdle()));
    primeiraFala = false;
  }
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
  festa.value = true;
  clearTimeout(temporizadorFesta);
  temporizadorFesta = setTimeout(() => (festa.value = false), 1200);
  cajus.coletar('mascote');
  falar(fraseAleatoria(TEXTO.balaoClique));
}

function aoPassarMouse() {
  falar(comGorro.value ? TEXTO.perguntaBolo : 'Oi! Clica em mim! +1 caju!');
}

onMounted(() => {
  temporizadorIdle = setTimeout(cicloIdle, 1500);
});

onUnmounted(() => {
  clearTimeout(temporizadorIdle);
  clearTimeout(temporizadorOcultar);
  clearTimeout(temporizadorFesta);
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
      :aria-label="rotuloMascote"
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

          <!-- luvas gordinhas, no estilo do mascote: mão aberta (o punho é desenhado à parte) -->
          <g id="mao-aberta">
            <!-- polegar e três dedos em cápsula, levemente abertos em leque -->
            <rect
              x="-4.5"
              y="-12"
              width="9"
              height="15"
              rx="4.5"
              transform="translate(-10 3) rotate(-52)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <rect
              x="-4"
              y="-16"
              width="8"
              height="18"
              rx="4"
              transform="translate(-6.5 -4) rotate(-17)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <rect
              x="-4"
              y="-19"
              width="8"
              height="21"
              rx="4"
              transform="translate(0 -5)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <rect
              x="-4"
              y="-16"
              width="8"
              height="18"
              rx="4"
              transform="translate(6.5 -4) rotate(17)"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3"
            />
            <ellipse
              cx="0"
              cy="1"
              rx="11.5"
              ry="10"
              fill="#fff"
              stroke="#3a2a16"
              stroke-width="3.5"
            />
            <path
              d="M-3.4 -7 V -2 M 3.4 -7 V -2"
              fill="none"
              stroke="#c9c2b6"
              stroke-width="2"
              stroke-linecap="round"
            />
            <ellipse cx="-4.5" cy="-1" rx="3" ry="2.2" fill="#ece8de" />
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

        <g>
          <!-- castanha (fica escondida debaixo do gorro no Natal) -->
          <g v-if="!comGorro && !comChapeu" class="mascote-castanha">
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

          <g v-if="comChapeu" class="cabeca-anonovo" stroke="#3a2a16" stroke-linejoin="round">
            <!-- cartola de gala: copa alargada no alto, faixa com o ano, broche e pena -->
            <!-- pena presa atrás da faixa -->
            <path
              d="M140 62 C 150 34 166 20 184 14 C 184 34 170 58 146 70 Z"
              fill="#e8467c"
              stroke-width="3.5"
            />
            <path d="M144 66 Q 160 42 178 21" fill="none" stroke="#fff" stroke-width="2" />
            <path
              d="M52 12 Q 100 -2 148 12 C 138 36 138 62 146 86 L 54 86 C 62 62 62 36 52 12 Z"
              fill="#1b1f3b"
              stroke-width="4"
            />
            <ellipse cx="100" cy="12" rx="48" ry="8" fill="#2e3563" stroke-width="3.5" />
            <path
              d="M68 24 C 73 36 73 46 71 54"
              fill="none"
              stroke="#fff"
              stroke-opacity=".35"
              stroke-width="6"
              stroke-linecap="round"
            />
            <!-- brilhos dourados na copa -->
            <path
              d="M86 28 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z M122 34 l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5 Z"
              fill="#fbc531"
              stroke="none"
            />
            <path d="M59 57 Q 100 63 141 57 L 145 83 L 55 83 Z" fill="#fbc531" stroke-width="3.5" />
            <text
              class="chapeu-ano"
              x="100"
              y="78"
              text-anchor="middle"
              fill="#1b1f3b"
              stroke="none"
            >
              {{ ano }}
            </text>
            <!-- aba curvada -->
            <path
              d="M30 80 Q 44 90 100 86 Q 156 90 170 80 Q 176 96 150 99 Q 100 104 50 99 Q 24 96 30 80 Z"
              fill="#1b1f3b"
              stroke-width="4"
            />
            <path d="M44 93 Q 100 99 156 93" fill="none" stroke="#fbc531" stroke-width="3" />
            <!-- broche de castanha na faixa -->
            <path
              d="M139 60 C 132 56 132 46 141 44 C 150 43 156 49 153 55 C 151 59 147 57 146 61 C 144 64 141 62 139 60 Z"
              fill="#9a9160"
              stroke-width="3"
            />
            <!-- óculos de festa: lentes escuras arredondadas com armação dourada -->
            <path
              d="M62 109 L 48 104 M138 109 L 152 104 M95 113 Q 100 108 105 113"
              fill="none"
              stroke-width="5"
              stroke-linecap="round"
            />
            <g v-for="x in [62, 105]" :key="x" :transform="`translate(${x} 103)`">
              <path
                d="M4 2 Q 17 -3 30 2 Q 35 4 33 14 Q 29 28 17 28 Q 5 28 1 14 Q -1 4 4 2 Z"
                fill="#1f2a5c"
                stroke="#fbc531"
                stroke-width="4.5"
              />
              <path
                d="M8 9 L 15 7 M 8 15 L 24 8"
                stroke="#fff"
                stroke-opacity=".75"
                stroke-width="2.5"
                stroke-linecap="round"
              />
            </g>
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
            <!-- as duas mãos acenam, mais rápido quando o mascote é clicado -->
            <g transform="translate(25 100)">
              <g
                v-if="!comGorro"
                class="mascote-mao"
                :class="{ 'mascote-festa': festa }"
                style="animation-delay: 0.45s"
              >
                <use href="#mao-aberta" />
                <rect
                  x="-9.5"
                  y="6"
                  width="19"
                  height="9"
                  rx="4.5"
                  :fill="corPunho"
                  stroke="#3a2a16"
                  stroke-width="3.5"
                />
              </g>

              <!--
                No Natal a mão esquerda vira mão de garçom: dedos por baixo do prato,
                polegar prendendo a borda da frente. Mão, prato e bolo se movem juntos
                (nada flutua); no clique o braço sente o tranco e o bolo amassa com atraso.
              -->
              <g v-else class="mao-com-bolo">
                <g class="mao-balanco" :class="{ 'mao-tranco': festa }">
                  <path
                    class="bolo-espanto"
                    d="M-22 -50 L -18 -42 M -12 -56 L -12 -47"
                    stroke="#f5a623"
                    stroke-width="4"
                    stroke-linecap="round"
                  />

                  <!-- dedos abertos em leque, apoiando o fundo do prato -->
                  <g fill="#fff" stroke="#3a2a16" stroke-width="3">
                    <rect
                      x="-4"
                      y="-17"
                      width="8"
                      height="17"
                      rx="4"
                      transform="translate(-6 -2) rotate(-24)"
                    />
                    <rect x="-4" y="-18" width="8" height="18" rx="4" transform="translate(0 -3)" />
                    <rect
                      x="-4"
                      y="-17"
                      width="8"
                      height="17"
                      rx="4"
                      transform="translate(6.5 -2) rotate(24)"
                    />
                  </g>
                  <!-- palma levemente achatada pelo peso -->
                  <ellipse
                    cx="0"
                    cy="1"
                    rx="12"
                    ry="9.5"
                    fill="#fff"
                    stroke="#3a2a16"
                    stroke-width="3.5"
                  />
                  <ellipse cx="-4.5" cy="-1" rx="3" ry="2.2" fill="#ece8de" />
                  <rect
                    x="-9.5"
                    y="6"
                    width="19"
                    height="9"
                    rx="4.5"
                    :fill="corPunho"
                    stroke="#3a2a16"
                    stroke-width="3.5"
                  />

                  <!-- sombra do prato nas pontas dos dedos (é onde encosta) -->
                  <ellipse cx="0" cy="-10.5" rx="10" ry="2" fill="#3a2a16" opacity=".22" />

                  <!-- prato: fundo (espessura) + face de cima -->
                  <ellipse
                    cx="0"
                    cy="-17"
                    rx="18"
                    ry="5.5"
                    fill="#ddd6ca"
                    stroke="#3a2a16"
                    stroke-width="2.4"
                  />
                  <ellipse
                    cx="0"
                    cy="-19"
                    rx="18"
                    ry="5.5"
                    fill="#fff"
                    stroke="#3a2a16"
                    stroke-width="2.4"
                  />
                  <ellipse
                    cx="0"
                    cy="-19"
                    rx="13"
                    ry="3.5"
                    fill="none"
                    stroke="#e6e0d6"
                    stroke-width="1.4"
                  />
                  <!-- sombra do bolo sobre o prato -->
                  <ellipse cx="1" cy="-18.5" rx="14" ry="2.4" fill="#3a2a16" opacity=".16" />

                  <!-- bolo, assentado no centro do prato; amassa um pouco no tranco -->
                  <g transform="translate(0 2.8) scale(0.85)">
                    <g class="bolo-massa" :class="{ 'bolo-amassa': festa }">
                      <path
                        d="M-18 -46 V -28 Q 0 -22 18 -28 V -46 Z"
                        fill="#6b3a1e"
                        stroke="#3a2a16"
                        stroke-width="3.5"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M-17 -36 Q 0 -31 17 -36"
                        fill="none"
                        stroke="#a5683a"
                        stroke-width="3"
                      />
                      <!-- cobertura escorrendo -->
                      <path
                        d="M-18 -46 Q 0 -54 18 -46 V -42 Q 15 -36 12 -42 Q 8 -35 4 -41 Q -1 -34 -5 -41 Q -10 -36 -13 -42 Q -16 -37 -18 -41 Z"
                        fill="#3d1d0c"
                        stroke="#3a2a16"
                        stroke-width="3"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M-11 -48 h4 M-2 -50 h4 M8 -48 h4 M-7 -45 h3 M4 -45 h3"
                        stroke="#c98a4b"
                        stroke-width="2.2"
                        stroke-linecap="round"
                      />
                      <!-- cereja -->
                      <path
                        d="M1 -56 Q 3 -64 9 -67"
                        fill="none"
                        stroke="#3a2a16"
                        stroke-width="2.5"
                      />
                      <circle
                        cx="0"
                        cy="-54"
                        r="5"
                        fill="#d62828"
                        stroke="#3a2a16"
                        stroke-width="2.5"
                      />
                      <circle cx="-1.5" cy="-55.5" r="1.4" fill="#fff" />
                    </g>
                  </g>

                  <!-- polegar por cima da borda da frente, prendendo o prato -->
                  <rect
                    x="-3.5"
                    y="-13"
                    width="7"
                    height="14"
                    rx="3.5"
                    transform="translate(-8 -4) rotate(-14)"
                    fill="#fff"
                    stroke="#3a2a16"
                    stroke-width="2.6"
                  />
                </g>
              </g>
            </g>
            <g transform="translate(175 100) scale(-1 1)">
              <g class="mascote-mao" :class="{ 'mascote-festa': festa }">
                <use href="#mao-aberta" />
                <rect
                  x="-9.5"
                  y="6"
                  width="19"
                  height="9"
                  rx="4.5"
                  :fill="corPunho"
                  stroke="#3a2a16"
                  stroke-width="3.5"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </button>

    <span class="mascote-dica">clique em mim! +1 caju</span>
  </div>
</template>
