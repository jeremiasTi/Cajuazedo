import { describe, expect, it } from 'vitest';

import { DURACAO_TOTAL, eventosDaMusica, frequenciaMidi } from '@/utils/musicaNatal';

describe('frequenciaMidi', () => {
  it('converte notas MIDI conhecidas', () => {
    expect(frequenciaMidi(69)).toBeCloseTo(440);
    expect(frequenciaMidi(60)).toBeCloseTo(261.63, 1);
  });
});

describe('eventosDaMusica', () => {
  const eventos = eventosDaMusica();

  it('vem ordenado por início e dentro da duração de uma volta', () => {
    for (let i = 1; i < eventos.length; i += 1) {
      expect(eventos[i].inicio).toBeGreaterThanOrEqual(eventos[i - 1].inicio);
    }
    expect(eventos[0].inicio).toBeGreaterThanOrEqual(0);
    expect(eventos.at(-1).inicio).toBeLessThan(DURACAO_TOTAL);
  });

  it('tem colchão, baixo, sinos e melodia', () => {
    const tipos = new Set(eventos.map((e) => e.tipo));
    expect(tipos).toEqual(new Set(['colchao', 'baixo', 'sino', 'melodia']));
  });

  it('a melodia abre com sol-lá-sol-mi, como "Noite Feliz"', () => {
    const melodia = eventos.filter((e) => e.tipo === 'melodia').slice(0, 4);
    expect(melodia.map((e) => Math.round(12 * Math.log2(e.frequencia / 440) + 69))).toEqual([
      67, 69, 67, 64,
    ]);
    expect(melodia.map((e) => e.inicio)).toEqual([0, 2.4, 3.2, 4.8]);
  });

  it('é suave: todos os ganhos são baixos e o pan fica entre -1 e 1', () => {
    for (const e of eventos) {
      expect(e.ganho).toBeGreaterThan(0);
      expect(e.ganho).toBeLessThanOrEqual(0.15);
      expect(Math.abs(e.pan)).toBeLessThanOrEqual(1);
    }
  });

  it('não tem guizos nem brilhos agudos', () => {
    expect(eventos.some((e) => e.tipo === 'guizo' || e.tipo === 'arpejo')).toBe(false);
    // nada acima de mi 5 (MIDI 76): a região média deixa o som macio
    for (const e of eventos.filter((x) => x.tipo !== 'melodia')) {
      expect(Math.round(12 * Math.log2(e.frequencia / 440) + 69)).toBeLessThanOrEqual(76);
    }
  });

  it('é determinística: toda volta tem os mesmos flocos', () => {
    expect(eventosDaMusica()).toEqual(eventos);
  });
});
