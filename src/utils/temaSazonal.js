import { TEMAS } from '@/data/temas';

export const PARAMETRO_TEMA = 'tema';
export const SEM_TEMA = 'nenhum';

function paraNumero(mesDia) {
  const [mes, dia] = mesDia.split('-').map(Number);
  return mes * 100 + dia;
}

/** Indica se a data cai no período do tema (inclusive), inclusive na virada do ano. */
export function dentroDoPeriodo(data, { inicio, fim }) {
  const hoje = (data.getMonth() + 1) * 100 + data.getDate();
  const de = paraNumero(inicio);
  const ate = paraNumero(fim);
  return de <= ate ? hoje >= de && hoje <= ate : hoje >= de || hoje <= ate;
}

/**
 * Escolhe o tema ativo.
 * `forcado` vem de `?tema=` na URL: um id de tema força esse tema e
 * `nenhum` desliga qualquer tema. Valores desconhecidos são ignorados.
 */
export function escolherTema(data = new Date(), forcado = null, temas = TEMAS) {
  if (forcado === SEM_TEMA) return null;
  const temaForcado = forcado && temas.find((tema) => tema.id === forcado);
  if (temaForcado) return temaForcado;
  return temas.find((tema) => dentroDoPeriodo(data, tema)) ?? null;
}
