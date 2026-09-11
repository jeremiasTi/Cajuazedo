/**
 * Normaliza erros do Axios em mensagens amigáveis para o usuário final,
 * sem expor detalhes técnicos.
 */
export function normalizarErro(error) {
  const resposta = error?.response;
  const dados = resposta?.data;

  if (typeof dados?.message === 'string') return new Error(dados.message);
  if (resposta) return new Error(`Falha na comunicação com o servidor (${resposta.status}).`);
  if (error?.request) return new Error('Não foi possível conectar ao servidor.');
  return error instanceof Error ? error : new Error('Ocorreu um erro inesperado.');
}
