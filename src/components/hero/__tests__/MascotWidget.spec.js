import { mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MascotWidget from '@/components/hero/MascotWidget.vue';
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
});
