import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useSystemsStore } from '@/stores/systems';

vi.mock('@/services/systemService', () => ({
  listarSistemas: vi.fn(),
}));

import { listarSistemas } from '@/services/systemService';
import { ORDEM_CATEGORIAS, SISTEMAS } from '@/data/systems';

describe('useSystemsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    listarSistemas.mockReset();
  });

  it('carrega os sistemas e preenche stats a partir do service', async () => {
    listarSistemas.mockResolvedValue({
      sistemas: SISTEMAS,
      categorias: {},
      ordemCategorias: ORDEM_CATEGORIAS,
    });

    const store = useSystemsStore();
    await store.carregarSistemas();

    expect(store.sistemas).toHaveLength(SISTEMAS.length);
    expect(store.carregando).toBe(false);
    expect(store.erro).toBeNull();
    expect(store.stats.total).toBe(SISTEMAS.length);
    expect(store.stats.epub).toBe(SISTEMAS.filter((s) => s.category === 'epub').length);
    expect(store.stats.einst).toBe(SISTEMAS.filter((s) => s.category === 'einst').length);
  });

  it('registra erro amigável quando o service falha', async () => {
    listarSistemas.mockRejectedValue(new Error('Não foi possível conectar ao servidor.'));

    const store = useSystemsStore();
    await store.carregarSistemas();

    expect(store.erro).toBe('Não foi possível conectar ao servidor.');
    expect(store.carregando).toBe(false);
    expect(store.sistemas).toHaveLength(0);
  });

  it('normaliza a busca para minúsculas e sem espaços nas bordas', () => {
    const store = useSystemsStore();
    store.definirBusca('  SANTANA  ');
    expect(store.busca).toBe('santana');
  });

  it('expõe somente as seções da categoria filtrada', () => {
    const store = useSystemsStore();
    store.$patch({ ordemCategorias: ['epub', 'einst', 'interno'], filtro: 'epub' });
    expect(store.secoesVisiveis).toEqual(['epub']);
  });

  it('monta as pills com "Todos" primeiro e contagens corretas', () => {
    const store = useSystemsStore();
    store.$patch({
      sistemas: [
        { code: 'A', category: 'epub' },
        { code: 'B', category: 'epub' },
        { code: 'C', category: 'einst' },
      ],
      categorias: {
        epub: { pill: 'e-public · Municípios' },
        einst: { pill: 'e-institucional · Privados' },
      },
      ordemCategorias: ['epub', 'einst'],
    });

    expect(store.pills).toEqual([
      { id: 'all', rotulo: 'Todos', cnt: 3 },
      { id: 'epub', rotulo: 'e-public · Municípios', cnt: 2 },
      { id: 'einst', rotulo: 'e-institucional · Privados', cnt: 1 },
    ]);
  });
});
