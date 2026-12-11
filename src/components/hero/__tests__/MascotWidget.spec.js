import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MascotWidget from '@/components/hero/MascotWidget.vue';
import { aplicarTemaSazonal } from '@/composables/useTemaSazonal';
import { TEXTO } from '@/data/texts';
import { useCajusStore } from '@/stores/cajus';

describe('MascotWidget', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    setActivePinia(createPinia());
  });
  afterEach(() => vi.useRealTimers());

  it('limita as coletas por clique em sequência rápida', async () => {
    const wrapper = mount(MascotWidget);
    const cajus = useCajusStore();
    const botao = wrapper.get('button.mascote');

    await botao.trigger('click');
    await botao.trigger('click');
    await botao.trigger('click');
    expect(cajus.total).toBe(1);

    vi.advanceTimersByTime(800);
    await botao.trigger('click');
    expect(cajus.total).toBe(2);
    wrapper.unmount();
  });

  it('ignora a repetição de Enter mantido pressionado', async () => {
    const wrapper = mount(MascotWidget);
    const evento = new KeyboardEvent('keydown', { key: 'Enter', repeat: true, cancelable: true });

    wrapper.get('button.mascote').element.dispatchEvent(evento);

    expect(evento.defaultPrevented).toBe(true);
    wrapper.unmount();
  });

  it('no Natal segura o bolo de chocolate e pergunta da pendência, sem a porta', async () => {
    aplicarTemaSazonal(new Date(2026, 11, 20));
    const wrapper = mount(MascotWidget);

    expect(wrapper.find('.mao-com-bolo').exists()).toBe(true);
    expect(wrapper.find('.porta-natal').exists()).toBe(false);

    vi.advanceTimersByTime(1600);
    await wrapper.vm.$nextTick();
    expect(wrapper.get('.balao').text()).toBe(TEXTO.perguntaBolo);

    wrapper.unmount();
    aplicarTemaSazonal(new Date(2026, 3, 10));
  });
});
