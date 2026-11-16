export const ROTULOS_STATUS = {
  checking: 'Verificando disponibilidade',
  online: 'Ambiente respondendo',
  indisponivel: 'Ambiente temporariamente indisponível',
  offline: 'Ambiente fora do ar',
};

/** Classe visual da bolinha: indisponível e fora do ar ficam vermelhos. */
export function classeStatus(status) {
  return status === 'indisponivel' ? 'is-offline' : `is-${status}`;
}
