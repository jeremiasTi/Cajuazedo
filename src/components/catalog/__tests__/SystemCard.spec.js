import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';

import SystemCard from '@/components/catalog/SystemCard.vue';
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

describe('SystemCard', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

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
});
