/**
 * Verificação de disponibilidade de um ambiente, executada no servidor.
 *
 * O navegador não consegue ler `/sistema-status.json` dos sistemas (não há
 * CORS), então a checagem roda aqui — via Netlify Function em produção e via
 * middleware do Vite em desenvolvimento — e o frontend consulta `/api/status`.
 *
 * Status retornados:
 *  - `online`        → o ambiente respondeu normalmente;
 *  - `indisponivel`  → o sistema está no ar, mas em modo "temporariamente
 *                      indisponível" (`{"modo":"indisponivel"}`);
 *  - `offline`       → não respondeu, demorou demais ou respondeu com erro 5xx.
 */
import { SISTEMAS } from '../src/data/systems.js';

const TIMEOUT_MS = 8000;

/** Apenas URLs cadastradas na central podem ser verificadas (evita SSRF). */
const URLS_PERMITIDAS = new Set(SISTEMAS.flatMap((sistema) => Object.values(sistema.links)));

export function urlPermitida(url) {
  return typeof url === 'string' && URLS_PERMITIDAS.has(url);
}

async function buscar(url) {
  return fetch(url, {
    redirect: 'follow',
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'user-agent': 'CajuaStatusCheck/1.0' },
  });
}

async function estaEmModoIndisponivel(url) {
  try {
    const resposta = await buscar(new URL(`/sistema-status.json?t=${Date.now()}`, url));
    const tipo = resposta.headers.get('content-type') || '';
    if (!resposta.ok || !tipo.includes('json')) return false;
    const corpo = await resposta.json();
    return corpo?.modo === 'indisponivel';
  } catch {
    return false;
  }
}

export async function verificarStatus(url) {
  try {
    const resposta = await buscar(url);
    if (resposta.status >= 500) return 'offline';
  } catch {
    return 'offline';
  }
  return (await estaEmModoIndisponivel(url)) ? 'indisponivel' : 'online';
}

/** Responde a uma requisição `GET /api/status?url=...`. */
export async function responderStatus(urlRequisicao) {
  const url = new URL(urlRequisicao, 'http://localhost').searchParams.get('url');
  if (!urlPermitida(url)) {
    return { codigo: 400, corpo: { erro: 'URL não cadastrada na central.' } };
  }
  return { codigo: 200, corpo: { url, status: await verificarStatus(url) } };
}
