import { describe, expect, it } from 'vitest';

import { rngComSemente, sorteio } from '@/utils/rng';

describe('rngComSemente', () => {
  it('gera a mesma sequência para a mesma semente', () => {
    const a = rngComSemente(42);
    const b = rngComSemente(42);

    for (let i = 0; i < 50; i++) {
      expect(a()).toBe(b());
    }
  });

  it('gera sequências diferentes para sementes diferentes', () => {
    const a = rngComSemente(1);
    const b = rngComSemente(2);
    expect(a()).not.toBe(b());
  });

  it('retorna valores dentro do intervalo [0, 1)', () => {
    const rng = rngComSemente(20260909);
    for (let i = 0; i < 1000; i++) {
      const valor = rng();
      expect(valor).toBeGreaterThanOrEqual(0);
      expect(valor).toBeLessThan(1);
    }
  });
});

describe('sorteio', () => {
  it('retorna valores dentro do intervalo pedido', () => {
    for (let i = 0; i < 500; i++) {
      const valor = sorteio(10, 20);
      expect(valor).toBeGreaterThanOrEqual(10);
      expect(valor).toBeLessThanOrEqual(20);
    }
  });
});
