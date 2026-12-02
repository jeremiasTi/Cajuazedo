import { responderStatus } from '../../server/statusCheck.js';

export default async function handler(requisicao) {
  const { codigo, corpo } = await responderStatus(requisicao.url);
  const headers = { 'content-type': 'application/json', 'cache-control': 'no-store' };

  if (codigo === 200) {
    // O navegador sempre revalida; o CDN da Netlify guarda 2 min e é compartilhado
    // entre todos os visitantes, então a função roda bem menos vezes.
    headers['cache-control'] = 'public, max-age=0, must-revalidate';
    headers['netlify-cdn-cache-control'] = 'public, max-age=120, stale-while-revalidate=60';
  }

  return new Response(JSON.stringify(corpo), { status: codigo, headers });
}
