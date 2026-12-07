/**
 * Calendário dos temas sazonais.
 *
 * Datas no formato 'MM-DD' e inclusivas; valem para todo ano. Um período pode
 * atravessar a virada do ano (ex.: inicio '12-27', fim '01-06').
 * Fora de qualquer período nenhum tema é aplicado e o site fica no visual
 * padrão — não há nada para "desfazer" depois da data.
 *
 * Para criar um tema novo:
 *  1. adicione uma entrada aqui;
 *  2. crie `src/assets/css/temas/<id>.css` com seletor `[data-tema='<id>']`
 *     e importe-o em `src/assets/css/temas/index.css`.
 *
 * Testar fora da data: `?tema=natal` na URL. Desligar: `?tema=nenhum`.
 */
export const TEMAS = [
  {
    id: 'natal',
    nome: 'Natal',
    inicio: '12-01',
    fim: '12-26',
    selo: 'Feliz Natal da Caju TEC · status atualizado em cada sistema',
    frasesMascote: [
      'Ho ho ho! Feliz Natal!',
      'Pedi de presente um servidor que nunca cai.',
      'Esse gorro combina comigo, né?',
      'Caju natalino é o mais docinho!',
      'Já deixou seu deploy pronto pro recesso?',
      'Fiz deploy de piada sem testar. Já fiz rollback.',
    ],
  },
];
