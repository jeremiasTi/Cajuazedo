// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';

import { responderStatus, urlPermitida, verificarStatus } from '../statusCheck.js';

const URL_OK = 'https://guaribas.servidorcaju.com.br';

function resposta(status, corpo, tipo = 'text/html') {
  return new Response(typeof corpo === 'string' ? corpo : JSON.stringify(corpo), {
    status,
    headers: { 'content-type': tipo },
  });
}

function mockFetch({ principal, statusJson }) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url) => {
      const alvo = String(url);
      if (alvo.includes('/sistema-status.json')) {
        if (statusJson instanceof Error) throw statusJson;
        return statusJson;
      }
      if (principal instanceof Error) throw principal;
      return principal;
    })
  );
}

describe('statusCheck', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('só aceita URLs cadastradas na central', () => {
    expect(urlPermitida(URL_OK)).toBe(true);
    expect(urlPermitida('https://exemplo.com')).toBe(false);
    expect(urlPermitida(undefined)).toBe(false);
  });

  it('retorna online quando o ambiente responde e não está em modo indisponível', async () => {
    mockFetch({ principal: resposta(200, '<html>'), statusJson: resposta(200, '<html>') });
    expect(await verificarStatus(URL_OK)).toBe('online');
  });

  it('retorna indisponivel quando sistema-status.json indica o modo', async () => {
    mockFetch({
      principal: resposta(200, '<html>'),
      statusJson: resposta(200, { modo: 'indisponivel' }, 'application/json'),
    });
    expect(await verificarStatus(URL_OK)).toBe('indisponivel');
  });

  it('retorna offline quando o ambiente não responde ou responde 5xx', async () => {
    mockFetch({ principal: new TypeError('fetch failed') });
    expect(await verificarStatus(URL_OK)).toBe('offline');

    mockFetch({ principal: resposta(502, 'Bad Gateway') });
    expect(await verificarStatus(URL_OK)).toBe('offline');
  });

  it('recusa com 400 URLs fora da central', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const { codigo } = await responderStatus('/api/status?url=https%3A%2F%2Fexemplo.com');

    expect(codigo).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
