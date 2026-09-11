import { CATEGORIAS } from '@/data/systems';

/**
 * Texto usado para a busca de um sistema: sigla, nome, categoria e hosts
 * dos ambientes, tudo em minúsculas.
 */
export function textoBusca(sistema) {
  const hosts = Object.values(sistema.links).map((url) => url.replace(/^https?:\/\//, ''));
  return [sistema.code, sistema.name, sistema.category, CATEGORIAS[sistema.category].label, ...hosts]
    .join(' ')
    .toLowerCase();
}

/** Filtra a lista de sistemas pelo termo de busca (já normalizado). */
export function filtrarPorBusca(sistemas, busca) {
  if (!busca) return sistemas;
  return sistemas.filter((sistema) => textoBusca(sistema).includes(busca));
}
