import { responderStatus } from '../../server/statusCheck.js';

export default async function handler(requisicao) {
  const { codigo, corpo } = await responderStatus(requisicao.url);
  return new Response(JSON.stringify(corpo), {
    status: codigo,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
