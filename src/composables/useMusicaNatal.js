import { readonly, ref } from 'vue';

import { DURACAO_TOTAL, eventosDaMusica } from '@/utils/musicaNatal';

const CHAVE = 'cajutec:musica-natal';
const VOLUME = 0.7;
const ENTRADA_S = 4; // a música surge devagar
const ANTECEDENCIA_S = 1; // quanto da música é agendado à frente
const INTERVALO_MS = 250;
const SAIDA_S = 1.5; // ao sair da aba, o volume desce devagar antes de pausar
const VOLTA_S = 2; // ao voltar, o volume sobe devagar

function lerSilenciada() {
  try {
    return localStorage.getItem(CHAVE) === 'off';
  } catch {
    return false;
  }
}

/* Estado compartilhado entre o botão e o resto da página. */
const silenciada = ref(lerSilenciada());
const tocando = ref(false);

let contexto = null;
let cadeia = null; // { entrada, mestre } do "ligar" atual
let agendador = null;
let suspensao = null;
let inicioDaVolta = 0;
let indice = 0;
let eventos = null;

/** Eco suave de ambiente (reverb), feito com ruído que vai sumindo. */
function criarReverb() {
  const segundos = 5;
  const tamanho = Math.floor(contexto.sampleRate * segundos);
  const buffer = contexto.createBuffer(2, tamanho, contexto.sampleRate);
  for (let canal = 0; canal < 2; canal += 1) {
    const dados = buffer.getChannelData(canal);
    for (let i = 0; i < tamanho; i += 1) {
      dados[i] = (Math.random() * 2 - 1) * (1 - i / tamanho) ** 2.6;
    }
  }
  const reverb = contexto.createConvolver();
  reverb.buffer = buffer;
  return reverb;
}

/** Monta: entrada → (seco + reverb) → filtro suave → volume → saída. */
function montarCadeia() {
  const entrada = contexto.createGain();
  const seco = contexto.createGain();
  const molhado = contexto.createGain();
  const filtro = contexto.createBiquadFilter();
  const mestre = contexto.createGain();

  seco.gain.value = 0.6;
  molhado.gain.value = 0.9;
  filtro.type = 'lowpass';
  filtro.frequency.value = 2200; // sem brilho agudo: som macio

  entrada.connect(seco);
  seco.connect(filtro);
  entrada.connect(criarReverb()).connect(molhado);
  molhado.connect(filtro);
  filtro.connect(mestre);
  mestre.connect(contexto.destination);

  mestre.gain.setValueAtTime(0.0001, contexto.currentTime);
  mestre.gain.linearRampToValueAtTime(VOLUME, contexto.currentTime + ENTRADA_S);

  // "respiração": o volume sobe e desce bem de leve a cada ~12 segundos
  const respiracao = contexto.createOscillator();
  const profundidade = contexto.createGain();
  respiracao.frequency.value = 0.08;
  profundidade.gain.value = VOLUME * 0.12;
  respiracao.connect(profundidade).connect(mestre.gain);
  respiracao.start();
  return { entrada, mestre, respiracao };
}

/** Parciais (múltiplo da frequência, ganho relativo) e ataque (s) de cada tipo de som. */
const SONS = {
  colchao: { parciais: [[1, 1]], ataque: 4 },
  baixo: { parciais: [[1, 1]], ataque: 4 },
  sino: {
    parciais: [
      [1, 1],
      [2, 0.1],
    ],
    ataque: 0.35,
  },
  melodia: {
    parciais: [
      [1, 1],
      [2, 0.15],
    ],
    ataque: 0.12,
  },
};

function tocarEvento(evento, quando) {
  const { entrada } = cadeia;
  const fim = quando + evento.duracao;
  const { parciais, ataque } = SONS[evento.tipo];
  const sustentado = evento.tipo === 'colchao' || evento.tipo === 'baixo';

  for (const [multiplo, relativo] of parciais) {
    const ganho = evento.ganho * relativo;
    // o harmônico agudo some antes, deixando o som arredondado
    const fimParcial = sustentado ? fim : quando + evento.duracao / multiplo ** 0.5;

    const oscilador = contexto.createOscillator();
    const envelope = contexto.createGain();
    oscilador.type = evento.tipo === 'colchao' ? 'triangle' : 'sine';
    oscilador.frequency.value = evento.frequencia * multiplo;
    if (evento.tipo === 'colchao') oscilador.detune.value = (evento.pan > 0 ? 1 : -1) * 6; // "coro" leve

    envelope.gain.setValueAtTime(0.0001, quando);
    envelope.gain.exponentialRampToValueAtTime(ganho, quando + ataque);
    if (sustentado) envelope.gain.setValueAtTime(ganho, fim - 4);
    envelope.gain.exponentialRampToValueAtTime(0.0001, fimParcial);

    let saida = oscilador.connect(envelope);
    if (contexto.createStereoPanner) {
      const panorama = contexto.createStereoPanner();
      panorama.pan.value = evento.pan;
      saida = saida.connect(panorama);
    }
    saida.connect(entrada);
    oscilador.start(quando);
    oscilador.stop(fimParcial + 0.05);
  }
}

function agendar() {
  if (!contexto || !cadeia) return;
  const limite = contexto.currentTime + ANTECEDENCIA_S;
  for (;;) {
    const evento = eventos[indice];
    const quando = inicioDaVolta + evento.inicio;
    if (quando > limite) break;
    tocarEvento(evento, Math.max(quando, contexto.currentTime));
    indice += 1;
    if (indice >= eventos.length) {
      indice = 0;
      inicioDaVolta += DURACAO_TOTAL;
    }
  }
}

/** Leva o volume até `valor` em `segundos`, partindo de onde ele está agora. */
function suaveAte(valor, segundos) {
  const ganho = cadeia.mestre.gain;
  const agora = contexto.currentTime;
  ganho.cancelScheduledValues?.(agora);
  ganho.setValueAtTime(ganho.value, agora);
  ganho.linearRampToValueAtTime(valor, agora + segundos);
}

/** Ao trocar de aba/janela: some devagar e só então pausa; ao voltar, retorna suave. */
function aoMudarVisibilidade() {
  if (!contexto || !cadeia || !tocando.value) return;
  clearTimeout(suspensao);
  if (document.hidden) {
    suaveAte(0.0001, SAIDA_S);
    suspensao = setTimeout(() => contexto.suspend(), SAIDA_S * 1000 + 100);
  } else {
    contexto.resume();
    suaveAte(VOLUME, VOLTA_S);
  }
}

function iniciar() {
  const Contexto = window.AudioContext || window.webkitAudioContext;
  if (!Contexto || tocando.value) return;

  contexto ??= new Contexto();
  contexto.resume?.();
  cadeia = montarCadeia();
  eventos ??= eventosDaMusica();
  indice = 0;
  inicioDaVolta = contexto.currentTime + 0.1;
  agendador = setInterval(agendar, INTERVALO_MS);
  document.addEventListener('visibilitychange', aoMudarVisibilidade);
  tocando.value = true;
  agendar();
}

function parar() {
  clearInterval(agendador);
  clearTimeout(suspensao);
  agendador = null;
  document.removeEventListener('visibilitychange', aoMudarVisibilidade);
  if (cadeia) {
    // some devagar, sem corte seco
    const { mestre, respiracao } = cadeia;
    mestre.gain.cancelScheduledValues?.(contexto.currentTime);
    mestre.gain.setTargetAtTime(0.0001, contexto.currentTime, 0.3);
    respiracao.stop(contexto.currentTime + 1.5);
    setTimeout(() => mestre.disconnect(), 1800);
    cadeia = null;
  }
  tocando.value = false;
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, silenciada.value ? 'off' : 'on');
  } catch {
    /* sem armazenamento: vale só para esta visita */
  }
}

/** Liga/desliga a música e lembra a escolha do visitante. */
function alternar() {
  silenciada.value = !silenciada.value;
  salvar();
  if (silenciada.value) parar();
  else iniciar();
}

/**
 * Navegadores só liberam áudio depois de uma interação, então a música começa
 * no primeiro clique ou tecla — a menos que o visitante tenha silenciado antes.
 */
function iniciarNaPrimeiraInteracao() {
  const tentar = () => {
    document.removeEventListener('click', tentar);
    document.removeEventListener('keydown', tentar);
    if (!silenciada.value) iniciar();
  };
  document.addEventListener('click', tentar);
  document.addEventListener('keydown', tentar);
  return () => {
    document.removeEventListener('click', tentar);
    document.removeEventListener('keydown', tentar);
  };
}

/** Zera o estado compartilhado (usado nos testes). */
export function reiniciarMusicaNatal() {
  parar();
  contexto = null;
  cadeia = null;
  eventos = null;
  silenciada.value = lerSilenciada();
}

export function useMusicaNatal() {
  return {
    silenciada: readonly(silenciada),
    tocando: readonly(tocando),
    alternar,
    iniciarNaPrimeiraInteracao,
  };
}
