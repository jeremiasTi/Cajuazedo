import { describe, expect, it } from 'vitest';

import { dentroDoPeriodo, escolherTema } from '@/utils/temaSazonal';

const data = (mes, dia, ano = 2026) => new Date(ano, mes - 1, dia);

const TEMAS_TESTE = [
  { id: 'natal', inicio: '12-01', fim: '12-26' },
  { id: 'anonovo', inicio: '12-27', fim: '01-06' },
];

describe('temaSazonal', () => {
  it('considera o início e o fim do período inclusivos', () => {
    const natal = TEMAS_TESTE[0];
    expect(dentroDoPeriodo(data(11, 30), natal)).toBe(false);
    expect(dentroDoPeriodo(data(12, 1), natal)).toBe(true);
    expect(dentroDoPeriodo(data(12, 26), natal)).toBe(true);
    expect(dentroDoPeriodo(data(12, 27), natal)).toBe(false);
  });

  it('trata períodos que atravessam a virada do ano', () => {
    const anoNovo = TEMAS_TESTE[1];
    expect(dentroDoPeriodo(data(12, 31), anoNovo)).toBe(true);
    expect(dentroDoPeriodo(data(1, 6, 2027), anoNovo)).toBe(true);
    expect(dentroDoPeriodo(data(1, 7, 2027), anoNovo)).toBe(false);
  });

  it('volta ao visual padrão (sem tema) fora de qualquer período', () => {
    expect(escolherTema(data(11, 16), null, TEMAS_TESTE)).toBeNull();
    expect(escolherTema(data(12, 15), null, TEMAS_TESTE).id).toBe('natal');
  });

  it('permite forçar ou desligar o tema pela URL', () => {
    expect(escolherTema(data(7, 1), 'natal', TEMAS_TESTE).id).toBe('natal');
    expect(escolherTema(data(12, 15), 'nenhum', TEMAS_TESTE)).toBeNull();
    expect(escolherTema(data(12, 15), 'inexistente', TEMAS_TESTE).id).toBe('natal');
  });

  it('o tema de Natal real cobre 01/12 a 25/12', () => {
    expect(escolherTema(data(12, 1))?.id).toBe('natal');
    expect(escolherTema(data(12, 25))?.id).toBe('natal');
    expect(escolherTema(data(12, 26))?.id).not.toBe('natal');
  });

  it('o tema de Ano Novo real cobre 26/12 a 06/01', () => {
    expect(escolherTema(data(12, 26))?.id).toBe('anonovo');
    expect(escolherTema(data(1, 6, 2027))?.id).toBe('anonovo');
    expect(escolherTema(data(1, 7, 2027))).toBeNull();
  });
});
