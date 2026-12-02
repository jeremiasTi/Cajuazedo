import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import SystemCard from '@/components/catalog/SystemCard.vue';
import { reiniciarDisponibilidade } from '@/composables/useDisponibilidade';
import { useCajusStore } from '@/stores/cajus';

const SISTEMA = {
  code: 'STM',
  name: 'Santana',
  category: 'epub',
  links: {
    prod: 'https://santana.servidorcaju.com.br',
    hmg: 'https://santanahmg.servidorcaju.com.br',
    dev: 'https://santanadev.servidorcaju.com.br',
  },
};

function montar(sistema = SISTEMA) {
  return mount(SystemCard, {
    props: { sistema },
    global: { plugins: [createPinia()] },
  });
}

/** Simula `/api/status` respondendo o status de cada URL (padrão: online). */
function mockStatus(statusPorUrl) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (endereco) => {
      const url = new URL(endereco, 'http://localhost').searchParams.get('url');
      return new Response(JSON.stringify({ url, status: statusPorUrl[url] ?? 'online' }), {
        headers: { 'content-type': 'application/json' },
      });
    })
  );
}

describe('SystemCard', () => {
  beforeEach(() => {
    localStorage.clear();
    reiniciarDisponibilidade();
    setActivePinia(createPinia());
    mockStatus({});
  });

  afterEach(() => vi.unstubAllGlobals());

  it('renderiza sigla, nome e categoria do sistema', () => {
    const wrapper = montar();

    expect(wrapper.get('.sigla').text()).toBe('STM');
    expect(wrapper.get('.card-nome').text()).toBe('Santana');
    expect(wrapper.get('.card-cat').text()).toBe('e-public');
  });

  it('renderiza um link externo seguro por ambiente existente', () => {
    const wrapper = montar();
    const links = wrapper.findAll('.env');

    expect(links).toHaveLength(3);
    expect(links[0].attributes('href')).toBe('https://santana.servidorcaju.com.br');
    expect(links[0].attributes('target')).toBe('_blank');
    expect(links[0].attributes('rel')).toBe('noopener');
    expect(links[0].text()).toContain('santana.servidorcaju.com.br');
  });

  it('renderiza a descrição apenas quando o sistema a possui', () => {
    expect(montar().find('.card-desc').exists()).toBe(false);

    const wrapper = montar({ ...SISTEMA, description: 'Sistema interno de protocolos.' });
    expect(wrapper.get('.card-desc').text()).toBe('Sistema interno de protocolos.');
  });

  it('coleta um caju ao clicar num link de ambiente', async () => {
    const wrapper = montar();
    const cajus = useCajusStore();

    await wrapper.findAll('.env')[0].trigger('click');

    expect(cajus.total).toBe(1);
  });

  it('mostra uma bolinha de status por ambiente', async () => {
    mockStatus({ 'https://santanahmg.servidorcaju.com.br': 'indisponivel' });
    const wrapper = montar();
    await flushPromises();

    const bolinhas = wrapper.findAll('.env-status');
    expect(bolinhas).toHaveLength(3);
    expect(bolinhas[0].classes()).toContain('is-online');
    expect(bolinhas[1].classes()).toContain('is-offline');
    expect(bolinhas[1].attributes('title')).toBe('Ambiente temporariamente indisponível');
    expect(bolinhas[2].classes()).toContain('is-online');
  });
});
