<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { deveMostrarTreno, marcarTrenoVisto, PARAMETRO_TRENO } from '@/utils/trenoNatal';

const { tema } = useTemaSazonal();
const visivel = ref(false);

/* Uma fala de meme sorteada a cada passagem do trenó. */
const FALAS = [
  'Deploy na sexta? Bora!',
  'Na minha máquina funciona',
  'Foi só um hotfix...',
  'Quem mexeu na produção?',
  'Sem testes, sem medo',
];
const fala = FALAS[Math.floor(Math.random() * FALAS.length)];
const larguraFala = Math.round(fala.length * 8.6 + 28);

/* Três renas em formação: x, y, escala, atraso do galope e brilho do nariz. */
const RENAS = [
  { x: 0, y: 34, escala: 1, atraso: '0s', lider: true },
  { x: 112, y: 46, escala: 1, atraso: '-0.25s', lider: false },
  { x: 224, y: 38, escala: 1, atraso: '-0.12s', lider: false },
];

/* Pernas em dois tempos do galope (ombro/quadril, joelho, casco). `longe` = perna do outro lado. */
const PERNAS = [
  { longe: true, a: [60, 76, 48, 92, 54, 102], b: [60, 76, 46, 86, 30, 92] },
  { longe: true, a: [92, 76, 86, 94, 76, 104], b: [92, 76, 106, 90, 122, 96] },
  { longe: false, a: [54, 76, 40, 88, 22, 90], b: [54, 76, 50, 94, 60, 104] },
  { longe: false, a: [98, 76, 112, 90, 128, 96], b: [98, 76, 92, 94, 82, 104] },
];
const perna = ([x1, y1, x2, y2, x3, y3]) => `M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;

/* Poeira mágica que fica para trás do trenó. */
const POEIRA = Array.from({ length: 9 }, (_, i) => ({
  x: 720 + ((i * 29) % 90),
  y: 70 + ((i * 41) % 90),
  r: 2 + (i % 3),
  atraso: `${(i * 0.23).toFixed(2)}s`,
}));
let temporizador;

onMounted(() => {
  if (tema.value?.id !== 'natal') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const ano = new Date().getFullYear();
  const forcado = new URLSearchParams(window.location.search).get(PARAMETRO_TRENO);
  if (!deveMostrarTreno({ ano, forcado })) return;

  // Pequena pausa para a página aparecer antes do trenó cruzar a tela.
  temporizador = setTimeout(() => {
    marcarTrenoVisto(ano);
    visivel.value = true;
  }, 1500);
});
onUnmounted(() => clearTimeout(temporizador));
</script>

<template>
  <div v-if="visivel" class="treno" aria-hidden="true" @animationend.self="visivel = false">
    <svg class="treno-svg" viewBox="0 0 820 220">
      <!-- poeira mágica -->
      <g class="treno-poeira">
        <path
          v-for="(p, i) in POEIRA"
          :key="i"
          class="treno-brilho"
          :style="{ animationDelay: p.atraso }"
          :d="`M${p.x} ${p.y - p.r * 2.2} l${p.r * 0.6} ${p.r * 1.6} ${p.r * 1.6} ${p.r * 0.6} -${p.r * 1.6} ${p.r * 0.6} -${p.r * 0.6} ${p.r * 1.6} -${p.r * 0.6} -${p.r * 1.6} -${p.r * 1.6} -${p.r * 0.6} ${p.r * 1.6} -${p.r * 0.6}z`"
          fill="#fbc531"
          stroke="#3a2a16"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </g>

      <!-- rédeas e arreio, por trás das renas -->
      <path
        d="M70 104 C 140 112 190 112 238 104 C 300 98 340 110 400 128"
        fill="none"
        stroke="#3a2a16"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M70 104 C 140 112 190 112 238 104 C 300 98 340 110 400 128"
        fill="none"
        stroke="#fbc531"
        stroke-width="1.4"
        stroke-dasharray="2 7"
        stroke-linecap="round"
      />

      <!-- renas -->
      <g
        v-for="(r, i) in RENAS"
        :key="i"
        :transform="`translate(${r.x} ${r.y}) scale(${r.escala})`"
      >
        <g v-for="(l, k) in PERNAS" :key="k">
          <path
            v-for="(largura, m) in [11, 6]"
            :key="m"
            :d="perna(l.a)"
            fill="none"
            :stroke="m === 0 ? '#3a2a16' : l.longe ? '#8a5a2c' : '#b7773a'"
            :stroke-width="largura"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <animate
              attributeName="d"
              :values="`${perna(l.a)};${perna(l.b)};${perna(l.a)}`"
              dur="0.5s"
              :begin="r.atraso"
              repeatCount="indefinite"
            />
          </path>
          <circle :cx="l.a[4]" :cy="l.a[5]" r="4.2" fill="#2b2118">
            <animate
              attributeName="cx"
              :values="`${l.a[4]};${l.b[4]};${l.a[4]}`"
              dur="0.5s"
              :begin="r.atraso"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              :values="`${l.a[5]};${l.b[5]};${l.a[5]}`"
              dur="0.5s"
              :begin="r.atraso"
              repeatCount="indefinite"
            />
          </circle>
        </g>
        <path
          d="M108 60 C 120 54 126 62 124 70"
          fill="none"
          stroke="#3a2a16"
          stroke-width="9"
          stroke-linecap="round"
        />
        <path
          d="M108 60 C 120 54 126 62 124 70"
          fill="none"
          stroke="#fff"
          stroke-width="4"
          stroke-linecap="round"
        />
        <ellipse
          cx="76"
          cy="64"
          rx="40"
          ry="19"
          fill="#b7773a"
          stroke="#3a2a16"
          stroke-width="3.5"
        />
        <ellipse cx="74" cy="74" rx="26" ry="7" fill="#f4dcb4" opacity=".7" />
        <path
          d="M48 60 C 44 46 36 42 30 38"
          fill="none"
          stroke="#3a2a16"
          stroke-width="17"
          stroke-linecap="round"
        />
        <path
          d="M48 60 C 44 46 36 42 30 38"
          fill="none"
          stroke="#b97a3f"
          stroke-width="10"
          stroke-linecap="round"
        />
        <path
          d="M42 56 C 40 62 46 68 52 66"
          fill="none"
          stroke="#fff"
          stroke-width="7"
          stroke-linecap="round"
        />
        <ellipse
          cx="22"
          cy="38"
          rx="16"
          ry="11"
          transform="rotate(-12 22 38)"
          fill="#b7773a"
          stroke="#3a2a16"
          stroke-width="3.5"
        />
        <path
          d="M30 30 C 36 22 42 24 40 32 C 36 34 32 34 30 30 Z"
          fill="#a86a34"
          stroke="#3a2a16"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <circle
          cx="7"
          cy="42"
          r="6"
          :fill="r.lider ? '#ff3b30' : '#6b4226'"
          stroke="#3a2a16"
          stroke-width="2.5"
          :class="{ 'treno-nariz': r.lider }"
        />
        <circle cx="24" cy="35" r="2.6" fill="#3a2a16" />
        <circle cx="25" cy="34" r="0.9" fill="#fff" />
        <path
          d="M30 28 C 30 16 26 8 18 2 M28 18 C 36 16 40 10 38 4 M30 22 C 42 22 48 16 48 8 M24 10 C 20 8 14 8 12 12"
          fill="none"
          stroke="#3a2a16"
          stroke-width="4.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M30 28 C 30 16 26 8 18 2 M28 18 C 36 16 40 10 38 4 M30 22 C 42 22 48 16 48 8 M24 10 C 20 8 14 8 12 12"
          fill="none"
          stroke="#d9b98a"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <path
          d="M40 50 C 44 56 50 56 54 52"
          fill="none"
          stroke="#c62828"
          stroke-width="4"
          stroke-linecap="round"
        />
        <circle cx="46" cy="58" r="4.5" fill="#fbc531" stroke="#3a2a16" stroke-width="2.2" />
      </g>

      <!-- patins do trenó (curvos na frente e atrás) -->
      <path
        d="M404 192 L 700 192 C 730 192 746 176 744 156"
        fill="none"
        stroke="#3a2a16"
        stroke-width="8"
        stroke-linecap="round"
      />
      <path
        d="M404 192 L 700 192 C 730 192 746 176 744 156"
        fill="none"
        stroke="#fbc531"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M404 192 C 378 192 366 176 370 160 C 372 150 384 150 386 158 C 387 164 380 166 378 162"
        fill="none"
        stroke="#3a2a16"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M404 192 C 378 192 366 176 370 160 C 372 150 384 150 386 158 C 387 164 380 166 378 162"
        fill="none"
        stroke="#fbc531"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M440 170 V 192 M650 170 V 192"
        stroke="#3a2a16"
        stroke-width="6"
        stroke-linecap="round"
      />

      <!-- saco de presentes, com um cajuzinho espiando -->
      <g>
        <g transform="rotate(-6 690 62)">
          <path
            d="M689 76 C 676 76 674 52 688 46 C 702 42 712 58 706 76 Z"
            fill="#f5a623"
            stroke="#3a2a16"
            stroke-width="3.5"
            stroke-linejoin="round"
          />
          <circle cx="686" cy="62" r="2" fill="#3a2a16" />
          <circle cx="697" cy="63" r="2" fill="#3a2a16" />
          <path
            d="M688 68 q4 3 8 0"
            fill="none"
            stroke="#3a2a16"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M680 48 C 684 36 700 36 708 46 C 700 44 690 46 680 48 Z"
            fill="#c9322b"
            stroke="#3a2a16"
            stroke-width="3"
            stroke-linejoin="round"
          />
          <circle cx="709" cy="45" r="4" fill="#fff" stroke="#3a2a16" stroke-width="2.5" />
        </g>
        <path
          d="M646 132 C 634 102 648 78 676 74 C 704 78 718 104 706 132 Z"
          fill="#a8713a"
          stroke="#3a2a16"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <path
          d="M648 112 C 658 118 664 130 664 132 M700 108 C 694 118 692 126 694 132"
          fill="none"
          stroke="#7a4f24"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          d="M656 82 C 666 72 690 72 698 82"
          fill="none"
          stroke="#3a2a16"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path
          d="M662 78 l-9 -10 M692 78 l10 -9"
          stroke="#2f8f4e"
          stroke-width="4"
          stroke-linecap="round"
        />
        <rect
          x="652"
          y="58"
          width="22"
          height="19"
          rx="3"
          fill="#2f8f4e"
          stroke="#3a2a16"
          stroke-width="3"
          transform="rotate(-8 663 67)"
        />
        <path
          d="M663 58 V 77 M652 67 H 674"
          stroke="#fbc531"
          stroke-width="3"
          transform="rotate(-8 663 67)"
        />
      </g>

      <!-- Papai Noel -->
      <g class="treno-noel">
        <!-- tronco inclinado para a frente, segurando as rédeas -->
        <path
          d="M512 152 C 506 118 516 92 542 84 C 570 78 598 90 606 118 L 612 152 Z"
          fill="#c9322b"
          stroke="#3a2a16"
          stroke-width="4.5"
          stroke-linejoin="round"
        />
        <path
          d="M580 96 C 596 100 604 114 606 130"
          fill="none"
          stroke="#9e2420"
          stroke-width="7"
          stroke-linecap="round"
        />
        <path
          d="M509 128 L 610 122 L 611 134 L 509 141 Z"
          fill="#2b2118"
          stroke="#3a2a16"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <rect
          x="503"
          y="122"
          width="16"
          height="22"
          rx="3.5"
          fill="#f5b82e"
          stroke="#3a2a16"
          stroke-width="3"
        />
        <rect x="508" y="128" width="6" height="10" rx="1.5" fill="#2b2118" />
        <!-- braço esticado até as rédeas -->
        <path
          d="M546 98 C 528 104 508 112 490 118"
          fill="none"
          stroke="#3a2a16"
          stroke-width="22"
          stroke-linecap="round"
        />
        <path
          d="M546 98 C 528 104 508 112 490 118"
          fill="none"
          stroke="#c9322b"
          stroke-width="14"
          stroke-linecap="round"
        />
        <path d="M498 113 L 488 125" stroke="#3a2a16" stroke-width="16" stroke-linecap="round" />
        <path d="M498 113 L 488 125" stroke="#fff" stroke-width="9" stroke-linecap="round" />
        <circle cx="482" cy="124" r="9" fill="#2b2118" stroke="#3a2a16" stroke-width="3" />
        <!-- cabeça de perfil, olhando para onde o trenó voa -->
        <ellipse
          cx="548"
          cy="64"
          rx="21"
          ry="22"
          fill="#f1bf94"
          stroke="#3a2a16"
          stroke-width="4"
        />
        <ellipse
          cx="562"
          cy="67"
          rx="4"
          ry="6.5"
          fill="#f1bf94"
          stroke="#3a2a16"
          stroke-width="3"
        />
        <ellipse cx="541" cy="72" rx="6" ry="4" fill="#e98e7a" opacity=".6" />
        <circle cx="526" cy="67" r="6.5" fill="#e87a6a" stroke="#3a2a16" stroke-width="3.5" />
        <!-- máscara de diabo de perfil, olhando para a frente (brincadeira da firma) -->
        <path
          d="M568 58 C 575 58 579 63 582 69"
          fill="none"
          stroke="#3a2a16"
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <path
          d="M527 48 C 540 42 562 44 568 56 C 572 72 566 86 550 91 C 540 94 528 93 521 88 C 517 84 517 79 516 75 C 513 75 509 74 507 70 C 513 66 521 62 524 56 Z"
          fill="#d3262b"
          stroke="#3a2a16"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
        <!-- sombra na bochecha e detalhes dourados -->
        <path d="M554 62 C 562 70 560 82 550 88 C 560 86 568 78 568 66 Z" fill="#9e1d22" />
        <path
          d="M537 49 C 550 47 561 51 565 59"
          fill="none"
          stroke="#f5b82e"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M549 68 C 556 66 560 70 556 75"
          fill="none"
          stroke="#f5b82e"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <!-- olho bravo no focinho da máscara, mirando adiante -->
        <path
          d="M526 63 L 542 55 L 543 62 L 530 67 Z"
          fill="#ffd54a"
          stroke="#3a2a16"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <ellipse cx="533.5" cy="61.5" rx="1.8" ry="3" fill="#3a2a16" />
        <path
          d="M547 48 L 523 58"
          fill="none"
          stroke="#3a2a16"
          stroke-width="5.5"
          stroke-linecap="round"
        />
        <circle cx="512" cy="72" r="1.3" fill="#7a1414" />
        <!-- sorriso cheio de dentes, na frente do rosto -->
        <path
          d="M519 79 C 528 77 538 78 548 82 C 543 90 530 92 522 87 C 519 85 519 82 519 79 Z"
          fill="#3a1010"
          stroke="#3a2a16"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          d="M522 80 l3 5.5 l3 -5 l3 5.5 l3 -5 l3 5.5 l3 -4.5 l3 4"
          fill="none"
          stroke="#fff"
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <!-- gorro com a ponta voando para trás -->
        <path
          d="M526 54 C 524 30 546 20 568 26 C 592 32 612 50 632 66 C 618 70 604 62 592 56 C 580 52 566 50 552 54 Z"
          fill="#c9322b"
          stroke="#3a2a16"
          stroke-width="4.5"
          stroke-linejoin="round"
        />
        <path
          d="M540 36 C 552 28 566 28 578 34"
          fill="none"
          stroke="#e2574c"
          stroke-width="4"
          stroke-linecap="round"
        />
        <circle cx="636" cy="68" r="9" fill="#fff" stroke="#3a2a16" stroke-width="4" />
        <path
          d="M522 58 C 536 46 556 44 574 50"
          fill="none"
          stroke="#3a2a16"
          stroke-width="19"
          stroke-linecap="round"
        />
        <path
          d="M522 58 C 536 46 556 44 574 50"
          fill="none"
          stroke="#fff"
          stroke-width="12"
          stroke-linecap="round"
        />
        <!-- chifres saindo do gorro -->
        <path
          d="M545 34 C 538 24 542 14 551 9 C 551 19 555 26 558 34 Z"
          fill="#7a1414"
          stroke="#3a2a16"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
        <path
          d="M568 36 C 566 24 572 14 583 11 C 580 21 580 30 580 38 Z"
          fill="#7a1414"
          stroke="#3a2a16"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
      </g>

      <!-- corpo do trenó (na frente do Noel) -->
      <path
        d="M366 128 C 366 168 392 182 424 182 L 690 182 C 722 182 742 160 746 120 C 728 134 706 138 682 138 L 410 138 C 390 138 374 134 366 128 Z"
        fill="#c9322b"
        stroke="#3a2a16"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M682 138 C 676 108 690 92 722 94 L 746 120 C 728 134 706 138 682 138 Z"
        fill="#c62828"
        stroke="#3a2a16"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path d="M382 156 H 724" stroke="#fbc531" stroke-width="6" stroke-linecap="round" />
      <path
        d="M400 168 H 710"
        stroke="#fbc531"
        stroke-width="2.5"
        stroke-dasharray="2 9"
        stroke-linecap="round"
      />
      <path
        d="M404 146 C 440 150 480 150 520 146"
        fill="none"
        stroke="#fff"
        stroke-opacity=".35"
        stroke-width="4"
        stroke-linecap="round"
      />

      <!-- fala -->
      <g class="treno-fala">
        <rect
          :x="552 - larguraFala / 2"
          y="-36"
          :width="larguraFala"
          height="28"
          rx="14"
          fill="#fff"
          stroke="#3a2a16"
          stroke-width="2.5"
        />
        <path
          d="M540 -8 l8 11 l6 -11"
          fill="#fff"
          stroke="#3a2a16"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <path d="M542 -10 h10" stroke="#fff" stroke-width="4" />
        <text x="552" y="-17" text-anchor="middle" font-size="17" font-weight="700" fill="#3a2a16">
          {{ fala }}
        </text>
      </g>
    </svg>
  </div>
</template>
