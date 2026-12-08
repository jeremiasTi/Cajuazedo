import { beforeEach, describe, expect, it } from 'vitest';

import { anoComemorado, faltaParaVirada, fraseDaPessoa } from '@/utils/anoNovo';

describe('anoNovo', () => {
  beforeEach(() => localStorage.clear());

  it('comemora o próximo ano em dezembro e o atual em janeiro', () => {
    expect(anoComemorado(new Date(2026, 11, 28))).toBe(2027);
    expect(anoComemorado(new Date(2027, 0, 3))).toBe(2027);
  });

  it('conta o tempo até a virada e para depois dela', () => {
    expect(faltaParaVirada(new Date(2026, 11, 30, 22, 59, 59))).toEqual({
      dias: 1,
      horas: 1,
      minutos: 0,
      segundos: 1,
    });
    expect(faltaParaVirada(new Date(2027, 0, 1))).toBeNull();
  });

  it('mantém a mesma frase para a pessoa durante o ano', () => {
    const frases = [
      ['a', 'b'],
      ['c', 'd'],
      ['e', 'f'],
    ];
    const primeira = fraseDaPessoa(frases, 2027);
    for (let i = 0; i < 20; i++) expect(fraseDaPessoa(frases, 2027)).toBe(primeira);
  });
});
