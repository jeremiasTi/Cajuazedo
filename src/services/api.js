import axios from 'axios';

import { normalizarErro } from '@/utils/errors';

/**
 * Instância central do Axios. Toda comunicação HTTP da aplicação deve
 * passar por aqui (via services), nunca diretamente dos componentes.
 *
 * O backend ainda está em definição (provavelmente Laravel). Quando a API
 * existir, basta configurar VITE_API_BASE_URL no arquivo .env.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

/* Chave usada futuramente para guardar o token de acesso após o login. */
export const CHAVE_TOKEN = 'cajutec_token';

/* Interceptor de requisição: anexa o Bearer Token quando houver usuário autenticado. */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(CHAVE_TOKEN);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* Interceptor de resposta: normaliza erros para mensagens amigáveis. */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    /*
     * Estrutura preparada para refresh token / logout automático:
     * - se status 401 e a rota não for a de login, tentar renovar o token
     *   (ex.: POST /auth/refresh) e repetir a requisição original;
     * - se a renovação falhar, limpar CHAVE_TOKEN e redirecionar para /login.
     */
    return Promise.reject(normalizarErro(error));
  }
);

export default api;
