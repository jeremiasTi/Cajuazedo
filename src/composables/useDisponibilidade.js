import { onMounted, onUnmounted, reactive } from 'vue';

const INTERVALO_MS = 300000;
const TIMEOUT_MS = 10000;

/** Fallback quando `/api/status` não existe: só detecta se o host responde. */
async function verificarSemServidor(url) {
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(5000) });
    return 'online';
  } catch {
    return 'offline';
  }
}

export async function consultarStatus(url) {
  try {
    const resposta = await fetch(`/api/status?url=${encodeURIComponent(url)}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const tipo = resposta.headers.get('content-type') || '';
    if (resposta.ok && tipo.includes('json')) {
      const { status } = await resposta.json();
      if (['online', 'offline', 'indisponivel'].includes(status)) return status;
    }
  } catch {
    /* segue para o fallback */
  }
  return verificarSemServidor(url);
}

/*
 * Verificação compartilhada: um único agendador para todos os cards da página.
 * - cada URL é consultada uma vez por rodada (não importa quantos componentes a usem);
 * - no máximo CONCORRENCIA consultas ao mesmo tempo, para não disparar tudo junto;
 * - rodadas só acontecem com a aba visível, a cada INTERVALO_MS.
 */
const CONCORRENCIA = 6;

const estado = reactive({}); // url -> 'checking' | 'online' | 'offline' | 'indisponivel'
const interessados = new Map(); // url -> quantos componentes usam
let timer = null;
let rodando = false;
let agendada = false;

async function rodada() {
  if (rodando || document.hidden) return;
  rodando = true;
  try {
    const fila = [...interessados.keys()];
    const trabalhadores = Array.from({ length: Math.min(CONCORRENCIA, fila.length) }, async () => {
      while (fila.length) {
        const url = fila.shift();
        const status = await consultarStatus(url);
        if (interessados.has(url)) estado[url] = status;
      }
    });
    await Promise.all(trabalhadores);
  } finally {
    rodando = false;
  }
  /* URLs que entraram durante a rodada ainda estão 'checking': atende agora. */
  if ([...interessados.keys()].some((url) => estado[url] === 'checking')) agendarRodada();
}

/** Junta vários componentes montados no mesmo instante numa única rodada. */
function agendarRodada() {
  if (agendada) return;
  agendada = true;
  queueMicrotask(() => {
    agendada = false;
    rodada();
  });
}

function aoMudarVisibilidade() {
  if (!document.hidden) agendarRodada();
}

function iniciar() {
  if (timer) return;
  timer = setInterval(rodada, INTERVALO_MS);
  document.addEventListener('visibilitychange', aoMudarVisibilidade);
}

function parar() {
  clearInterval(timer);
  timer = null;
  document.removeEventListener('visibilitychange', aoMudarVisibilidade);
}

/** Zera o estado compartilhado (usado nos testes). */
export function reiniciarDisponibilidade() {
  parar();
  interessados.clear();
  for (const url of Object.keys(estado)) delete estado[url];
  rodando = false;
  agendada = false;
}

/**
 * Registra o interesse nas URLs e devolve o objeto reativo compartilhado
 * `{ [url]: 'checking' | 'online' | 'offline' | 'indisponivel' }`.
 */
export function useDisponibilidade(urls) {
  onMounted(() => {
    for (const url of urls) {
      interessados.set(url, (interessados.get(url) ?? 0) + 1);
      if (!estado[url]) estado[url] = 'checking';
    }
    iniciar();
    agendarRodada();
  });

  onUnmounted(() => {
    for (const url of urls) {
      const restantes = (interessados.get(url) ?? 1) - 1;
      if (restantes <= 0) interessados.delete(url);
      else interessados.set(url, restantes);
    }
    if (interessados.size === 0) parar();
  });

  return estado;
}
