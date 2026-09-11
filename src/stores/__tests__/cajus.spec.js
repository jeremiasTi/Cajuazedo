import { createPinia, setActivePinia } from 'pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useToasts } from '@/composables/useToasts';
import { useCajusStore } from '@/stores/cajus';

describe('useCajusStore', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
    useToasts().toasts.value = [];
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('começa em zero e persiste cada coleta no localStorage', () => {
    const cajus = useCajusStore();
    expect(cajus.total).toBe(0);

    cajus.coletar('link');

    expect(cajus.total).toBe(1);
    expect(localStorage.getItem('cajutec_cajus')).toBe('1');
  });

  it('desbloqueia conquistas progressivamente com toasts de conquista', () => {
    const cajus = useCajusStore();

    for (let i = 0; i < 5; i++) cajus.coletar('mascote');

    expect(cajus.total).toBe(5);
    const conquistas = useToasts().toasts.value.filter((t) => t.tipo === 'conquista');
    expect(conquistas).toHaveLength(2);
    expect(conquistas[0].mensagem).toContain('Primeiro caju');
    expect(conquistas[1].mensagem).toContain('5 cajus');
  });

  it('restaura o estado salvo sem reexibir conquistas já atingidas', () => {
    localStorage.setItem('cajutec_cajus', '10');

    const cajus = useCajusStore();
    expect(cajus.total).toBe(10);
    expect(cajus.indiceConquista).toBe(3);

    cajus.coletar('link');
    expect(useToasts().toasts.value).toHaveLength(0);
  });

  it('calcula o progresso em relação à próxima conquista', () => {
    const cajus = useCajusStore();
    expect(cajus.progressoPct).toBe(0);

    cajus.$patch({ total: 1, indiceConquista: 1 });
    expect(cajus.progressoPct).toBe(0);

    cajus.$patch({ total: 3, indiceConquista: 1 });
    expect(cajus.progressoPct).toBe(50);
  });

  it('mostra o toast de coleta a cada 5 cajus vindos de links', () => {
    const cajus = useCajusStore();

    for (let i = 0; i < 5; i++) cajus.coletar('link');

    const padroes = useToasts().toasts.value.filter((t) => t.tipo === 'padrao');
    expect(padroes).toHaveLength(1);
    expect(padroes[0].mensagem).toBe('+1 caju coletado!');
  });
});
