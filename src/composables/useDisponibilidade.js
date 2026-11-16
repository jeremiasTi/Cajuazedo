import { onMounted, onUnmounted, ref } from 'vue';

const INTERVALO_MS = 60000;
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

/**
 * Verifica periodicamente a disponibilidade de cada URL.
 * Retorna um objeto reativo `{ [url]: 'checking' | 'online' | 'offline' | 'indisponivel' }`.
 */
export function useDisponibilidade(urls) {
  const status = ref(Object.fromEntries(urls.map((url) => [url, 'checking'])));
  let timer;

  async function verificar() {
    await Promise.all(
      urls.map(async (url) => {
        status.value[url] = await consultarStatus(url);
      })
    );
  }

  onMounted(() => {
    verificar();
    timer = setInterval(verificar, INTERVALO_MS);
  });
  onUnmounted(() => clearInterval(timer));

  return status;
}
