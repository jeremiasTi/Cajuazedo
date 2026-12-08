const CHAVE = 'cajutec:frase-ano-novo';

/** Ano que está sendo comemorado: em dezembro é o próximo; em janeiro, o atual. */
export function anoComemorado(data = new Date()) {
  return data.getMonth() === 11 ? data.getFullYear() + 1 : data.getFullYear();
}

/** Tempo até a meia-noite da virada, ou null se ela já passou. */
export function faltaParaVirada(data = new Date()) {
  const ms = new Date(anoComemorado(data), 0, 1) - data;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor(s / 3600) % 24,
    minutos: Math.floor(s / 60) % 60,
    segundos: s % 60,
  };
}

/**
 * Frase do navegador: sorteia um pedaço de cada lista uma vez por ano e guarda,
 * então o mesmo computador vê sempre a mesma. Sem servidor não há como garantir
 * que dois computadores nunca coincidam; só é pouco provável.
 * Sem armazenamento disponível, sorteia a cada visita.
 */
export function fraseDaPessoa(partes, ano) {
  const montar = (indices) =>
    `${partes[0][indices[0]]} ${partes[1][indices[1]]}, ${partes[2][indices[2]]}`;
  try {
    const salva = JSON.parse(localStorage.getItem(CHAVE));
    if (salva?.ano === ano && partes.every((lista, i) => lista[salva.indices?.[i]])) {
      return montar(salva.indices);
    }
  } catch {
    /* valor inválido ou sem armazenamento: sorteia de novo */
  }
  const indices = partes.map((lista) => Math.floor(Math.random() * lista.length));
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ano, indices }));
  } catch {
    /* vale só para esta visita */
  }
  return montar(indices);
}
