/**
 * Textos exibidos na interface.
 * Quando houver backend, estes textos podem vir de traduções/banco, se necessário.
 */

export const TEXTO = {
  buscaVazia: 'Nenhum resultado para',
  categoriaVazia: 'Nenhum resultado nesta categoria.',
  toastColeta: '+1 caju coletado!',
  /** Recado na porta do mascote no Natal (uma entrada por linha da plaquinha). */
  placaPorta: ['Estou', 'escutando', 'sons', 'natalinos'],
  legendaPorta: 'escuta ativa',
  /** Prêmios sorteados ao abrir um presente surpresa no Natal. */
  premiosPrincipais: [
    'Parabéns! Você ganhou um panetone vencido do Natal passado.',
    'Parabéns! O Papai Noel fez merge direto na main. Boa sorte!',
  ],
  recompensasPresente: [
    'Parabéns! Você ganhou o direito de segurar o saco do Papai Noel!',
    'Parabéns! Você ganhou um bug em produção às 17h59 de sexta.',
    'Parabéns! Você ganhou uma reunião que podia ter sido um e-mail.',
    'Parabéns! Seu deploy de Natal passou em tudo, menos em produção.',
  ],
  balaoIdle: [
    'Oi! Me clica pra coletar cajus!',
    'Cada link aberto vale +1 caju, hein?',
    'Dizem que eu sou o caju mais rápido do Piauí.',
    "Psst... digita 'caju' aí na página. Segredo!",
    'Hoje o tempo está perfeito para colher cajus.',
    'Você sabia? Eu vim direto de Cajueiro da Praia!',
    'Clica nos botões verdes, são os de produção!',
    'clica aqui seu lindo.',
    'Segunda-feira dá certo!',
  ],
  balaoClique: [
    'Aí! pai para!',
    'Isso! Continue coletando!',
    'Aí! pai para!',
    'calma ai lindão!',
    'vai da certo as coisas vão melhorar!',
  ],
  conquistas: [
    { min: 1, txt: 'Primeiro caju coletado! A jornada começa!' },
    { min: 5, txt: '5 cajus! Você já pega o jeito da colheita!' },
    { min: 10, txt: '10 cajus! O Mascote Caju está orgulhoso!' },
    { min: 25, txt: '25 cajus! Colecionador de cajus nível ouro!' },
    { min: 50, txt: '50 cajus! MODO DEUS DO CAJU ativado!' },
    { min: 100, txt: '100 cajus! O Oráculo do Caju está impressionado!' },
    { min: 300, txt: '300 cajus! Você alcançou o nível Mestre Caju!' },
    { min: 500, txt: '500 cajus! Lenda suprema da colheita!' },
  ],
};
