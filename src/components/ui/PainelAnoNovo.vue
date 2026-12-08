<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

import ShowDeFogos from '@/components/ui/ShowDeFogos.vue';

import { useTemaSazonal } from '@/composables/useTemaSazonal';
import { TEXTO } from '@/data/texts';
import { anoComemorado, faltaParaVirada, fraseDaPessoa } from '@/utils/anoNovo';

const { tema } = useTemaSazonal();

const ano = anoComemorado();
const falta = ref(faltaParaVirada());
const frase = ref('');
/* Texto mostrado pelos fogos em tela cheia ('' = sem show). */
const show = ref('');
let relogio = null;

const UNIDADES = ['dias', 'horas', 'minutos', 'segundos'];

function atualizar() {
  const antes = falta.value;
  falta.value = faltaParaVirada();
  // Quem está com a página aberta na virada vê os fogos.
  if (antes && !falta.value) {
    clearInterval(relogio);
    show.value = `Feliz ${ano}!`;
  }
}

function abrirFrase() {
  frase.value = fraseDaPessoa(TEXTO.partesFraseDoAno, ano);
  show.value = frase.value;
}

onMounted(() => {
  if (tema.value?.id === 'anonovo' && falta.value) relogio = setInterval(atualizar, 1000);
});
onUnmounted(() => clearInterval(relogio));
</script>

<template>
  <section v-if="tema?.id === 'anonovo'" class="painel-anonovo" aria-label="Ano Novo">
    <div v-if="falta" class="contagem">
      <span class="contagem-titulo">Faltam para {{ ano }}</span>
      <span v-for="u in UNIDADES" :key="u" class="contagem-bloco">
        <strong>{{ String(falta[u]).padStart(2, '0') }}</strong>
        <small>{{ u }}</small>
      </span>
    </div>
    <p v-else class="contagem-titulo">Feliz {{ ano }}!</p>

    <button v-if="!frase" type="button" class="frase-botao" @click="abrirFrase">
      Revelar minha frase de {{ ano }}
    </button>
    <p v-else-if="!show" class="frase-do-ano">{{ frase }}</p>

    <ShowDeFogos v-if="show" :texto="show" @fechar="show = ''" />
  </section>
</template>
