/**
 * Controle do trenó de Natal: ele cruza a tela uma única vez por visitante
 * em cada ano (guardado no localStorage). `?treno=1` força a exibição para testes.
 */
export const CHAVE_TRENO = 'cajutec:treno-natal';
export const PARAMETRO_TRENO = 'treno';

export function deveMostrarTreno({ ano, forcado = null, armazenamento = window.localStorage }) {
  if (forcado === '1') return true;
  try {
    return armazenamento.getItem(CHAVE_TRENO) !== String(ano);
  } catch {
    /* armazenamento bloqueado: não repete a cada visita, melhor não mostrar */
    return false;
  }
}

export function marcarTrenoVisto(ano, armazenamento = window.localStorage) {
  try {
    armazenamento.setItem(CHAVE_TRENO, String(ano));
  } catch {
    /* sem armazenamento: nada a fazer */
  }
}
