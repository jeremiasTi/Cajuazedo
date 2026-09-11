import { CATEGORIAS, ORDEM_CATEGORIAS, SISTEMAS } from '@/data/systems';

/**
 * Service de sistemas da Central de Acessos.
 *
 * MOCK — enquanto o backend (provavelmente Laravel) não existir, os dados
 * vêm do arquivo local `src/data/systems.js`.
 *
 * Quando a API estiver pronta, substitua o corpo da função por:
 *
 *   import api from './api';
 *   export async function listarSistemas() {
 *     const { data } = await api.get('/sistemas');
 *     return data; // { sistemas, categorias, ordemCategorias }
 *   }
 *
 * A assinatura de retorno é o contrato consumido por `stores/systems.js`;
 * componentes e stores não precisarão mudar.
 */
export async function listarSistemas() {
  return {
    sistemas: SISTEMAS,
    categorias: CATEGORIAS,
    ordemCategorias: ORDEM_CATEGORIAS,
  };
}
