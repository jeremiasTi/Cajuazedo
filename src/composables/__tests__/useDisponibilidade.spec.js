import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h } from 'vue';

import { reiniciarDisponibilidade, useDisponibilidade } from '@/composables/useDisponibilidade';

const URLS = ['https://a.exemplo.com', 'https://b.exemplo.com'];

function componente(urls) {
  return defineComponent({
    setup() {
      const status = useDisponibilidade(urls);
      return () =>
        h(
          'div',
          urls.map((url) => h('span', status[url]))
        );
    },
  });
}

describe('useDisponibilidade', () => {
  let fetchMock;

  beforeEach(() => {
    reiniciarDisponibilidade();
    fetchMock = vi.fn(async (endereco) => {
      const url = new URL(endereco, 'http://localhost').searchParams.get('url');
      return new Response(JSON.stringify({ url, status: 'online' }), {
        headers: { 'content-type': 'application/json' },
      });
    });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    reiniciarDisponibilidade();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('consulta cada URL uma única vez, mesmo com vários componentes usando-a', async () => {
    const a = mount(componente(URLS));
    const b = mount(componente(URLS));
    await flushPromises();

    expect(fetchMock).toHaveBeenCalledTimes(URLS.length);
    expect(a.text()).toBe('onlineonline');
    expect(b.text()).toBe('onlineonline');
    a.unmount();
    b.unmount();
  });

  it('não consulta com a aba escondida', async () => {
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    const wrapper = mount(componente(URLS));
    await flushPromises();

    expect(fetchMock).not.toHaveBeenCalled();
    wrapper.unmount();
    vi.restoreAllMocks();
  });

  it('repete a verificação só a cada 5 minutos', async () => {
    vi.useFakeTimers();
    const wrapper = mount(componente(URLS));
    await flushPromises();
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(240_000);
    expect(fetchMock).toHaveBeenCalledTimes(4);
    wrapper.unmount();
  });
});
