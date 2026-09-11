/**
 * RNG determinístico (mesma posição do fundo em todos os carregamentos)
 * e utilidades de aleatoriedade.
 */

export function rngComSemente(semente) {
  return () => {
    semente |= 0;
    semente = (semente + 0x6d2b79f5) | 0;
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sorteio(min, max) {
  return Math.random() * (max - min) + min;
}
