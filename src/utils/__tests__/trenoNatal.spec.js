import { beforeEach, describe, expect, it } from 'vitest';

import { deveMostrarTreno, marcarTrenoVisto } from '@/utils/trenoNatal';

describe('trenoNatal', () => {
  beforeEach(() => localStorage.clear());

  it('mostra na primeira visita do ano', () => {
    expect(deveMostrarTreno({ ano: 2026 })).toBe(true);
  });

  it('não repete depois de visto no mesmo ano', () => {
    marcarTrenoVisto(2026);
    expect(deveMostrarTreno({ ano: 2026 })).toBe(false);
  });

  it('volta a aparecer no ano seguinte', () => {
    marcarTrenoVisto(2026);
    expect(deveMostrarTreno({ ano: 2027 })).toBe(true);
  });

  it('?treno=1 força a exibição', () => {
    marcarTrenoVisto(2026);
    expect(deveMostrarTreno({ ano: 2026, forcado: '1' })).toBe(true);
  });

  it('não mostra se o armazenamento está bloqueado', () => {
    const bloqueado = {
      getItem() {
        throw new Error('bloqueado');
      },
    };
    expect(deveMostrarTreno({ ano: 2026, armazenamento: bloqueado })).toBe(false);
  });
});
