/**
 * Configuração das categorias, ambientes e sistemas da Central de Acessos.
 *
 * IMPORTANTE: enquanto o backend não existir, este arquivo é a fonte de dados
 * (mock). Quando a API estiver pronta, os dados passarão a vir de
 * `services/systemService.js` e este arquivo poderá ser removido.
 */

export const CATEGORIAS = {
  epub: {
    label: 'e-public',
    title: 'e-public · Municípios',
    subtitle: 'Sistema de gestão escolar para o setor público',
    color: '#fbb232',
    icon: 'P',
    pill: 'e-public · Municípios',
  },
  einst: {
    label: 'e-institucional',
    title: 'e-institucional · Privados',
    subtitle: 'Sistema de gestão escolar para o setor privado',
    color: '#212ad2',
    icon: 'I',
    pill: 'e-institucional · Privados',
  },
  interno: {
    label: 'interno',
    title: 'Caju TEC · Interno',
    subtitle: 'Nossos próprios sistemas',
    color: '#e2543e',
    icon: 'C',
    pill: 'Interno · Caju TEC',
  },
};

export const AMBIENTES = {
  prod: { label: 'Prod', color: '#1f9d55', background: '#e8f7ee', border: '#cdeedc' },
  hmg: { label: 'Hmg', color: '#e8912b', background: '#fff3e0', border: '#ffe0b3' },
  dev: { label: 'Dev', color: '#546e7a', background: '#eceff1', border: '#d7dee1' },
};

/* ---- Sistemas e-public (municípios) -------------------------------------- */
const SISTEMAS_EPUB = [
  {
    code: 'STM',
    name: 'Santana',
    category: 'epub',
    links: {
      prod: 'https://santana.servidorcaju.com.br',
      hmg: 'https://santanahmg.servidorcaju.com.br',
      dev: 'https://santanadev.servidorcaju.com.br',
    },
  },
  {
    code: 'BTM',
    name: 'Buriti dos Montes',
    category: 'epub',
    links: {
      prod: 'https://buritidosmontes.servidorcaju.com.br',
      hmg: 'https://buritidosmonteshmg.servidorcaju.com.br',
      dev: 'https://buritidosmontesdev.servidorcaju.com.br',
    },
  },
  {
    code: 'CJP',
    name: 'Cajueiro da Praia',
    category: 'epub',
    links: {
      prod: 'https://cajueirodapraia.servidorcaju.com.br',
      hmg: 'https://cajueirodapraiahmg.servidorcaju.com.br',
      dev: 'https://cajueirodapraiadev.servidorcaju.com.br',
    },
  },
  {
    code: 'COC',
    name: 'Cocal',
    category: 'epub',
    links: {
      prod: 'https://cocal.servidorcaju.com.br',
      hmg: 'https://cocalhmg.servidorcaju.com.br',
      dev: 'https://cocaldev.servidorcaju.com.br',
    },
  },
  {
    code: 'CPL',
    name: 'Campo Largo',
    category: 'epub',
    links: {
      prod: 'https://campolargo.servidorcaju.com.br',
      hmg: 'https://campolargohmg.servidorcaju.com.br',
      dev: 'https://campolargodev.servidorcaju.com.br',
    },
  },
  {
    code: 'GUA',
    name: 'Guaribas',
    category: 'epub',
    links: {
      prod: 'https://guaribas.servidorcaju.com.br',
      hmg: 'https://guaribashmg.servidorcaju.com.br',
      dev: 'https://guaribasdev.servidorcaju.com.br',
    },
  },
  {
    code: 'LCO',
    name: 'Luís Correia',
    category: 'epub',
    links: {
      prod: 'https://luiscorreia.servidorcaju.com.br',
      hmg: 'https://luiscorreiahmg.servidorcaju.com.br',
      dev: 'https://luiscorreiadev.servidorcaju.com.br',
    },
  },
  {
    code: 'MCT',
    name: 'Morro Cabeça no Tempo',
    category: 'epub',
    links: {
      prod: 'https://morrocabecanotempo.servidorcaju.com.br',
      hmg: 'https://morrocabecanotempohmg.servidorcaju.com.br',
      dev: 'https://morrocabecanotempodev.servidorcaju.com.br',
    },
  },
  {
    code: 'NSR',
    name: 'N. Sra. dos Remédios',
    category: 'epub',
    links: {
      prod: 'https://nossasenhoradosremedios.servidorcaju.com.br',
      hmg: 'https://nossasenhoradosremedioshmg.servidorcaju.com.br',
      dev: 'https://nossasenhoradosremediosdev.servidorcaju.com.br',
    },
  },
  {
    code: 'NVO',
    name: 'Novo Oriente',
    category: 'epub',
    links: {
      prod: 'https://novooriente.servidorcaju.com.br',
      hmg: 'https://novoorientehmg.servidorcaju.com.br',
      dev: 'https://novoorientedev.servidorcaju.com.br',
    },
  },
  {
    code: 'QTP',
    name: 'Quiterianópolis',
    category: 'epub',
    links: {
      prod: 'https://quiterianopolis.servidorcaju.com.br',
      hmg: 'https://quiterianopolishmg.servidorcaju.com.br',
      dev: 'https://quiterianopolisdev.servidorcaju.com.br',
    },
  },
  {
    code: 'BRA',
    name: 'Brasileira',
    category: 'epub',
    links: {
      prod: 'https://brasileira.servidorcaju.com.br',
      hmg: 'https://brasileirahmg.servidorcaju.com.br',
      dev: 'https://brasileiradev.servidorcaju.com.br',
    },
  },
  {
    code: 'VRM',
    name: 'Vera Mendes',
    category: 'epub',
    links: {
      prod: 'https://veramendes.servidorcaju.com.br',
      hmg: 'https://veramendeshmg.servidorcaju.com.br',
      dev: 'https://veramendesdev.servidorcaju.com.br',
    },
  },
  {
    code: 'SBD',
    name: 'São Bernardo',
    category: 'epub',
    links: {
      prod: 'https://saobernardo.servidorcaju.com.br',
      hmg: 'https://saobernardohmg.servidorcaju.com.br',
      dev: 'https://saobernardodev.servidorcaju.com.br',
    },
  },
];

/* ---- Sistemas e-institucional (instituições privadas) -------------------- */
const SISTEMAS_EINST = [
  {
    code: 'GEO',
    name: 'Colégio Georgina',
    category: 'einst',
    links: {
      prod: 'https://georgina.servidorcaju.com',
      hmg: 'https://homologacao.georgina.servidorcaju.com',
      dev: 'https://develop.georgina.servidorcaju.com',
    },
  },
  {
    code: 'DIO',
    name: 'Colégio Diocesano de Parnaíba',
    category: 'einst',
    links: {
      prod: 'https://colegiodiocesanodeparnaiba.com.br',
      dev: 'https://develop.colegiodiocesanodeparnaiba.com.br',
    },
  },
  {
    code: 'LGS',
    name: 'Colégio Logos',
    category: 'einst',
    links: {
      prod: 'https://app.colegiologos.servidorcaju.com',
      hmg: 'https://hmg.colegiologos.servidorcaju.com',
      dev: 'https://dev.colegiologos.servidorcaju.com',
    },
  },
  {
    code: 'CRE',
    name: 'Crescer Parnaíba',
    category: 'einst',
    links: {
      prod: 'https://sistema.crescerparnaiba.com.br',
      dev: 'https://develop.crescerparnaiba.com.br',
    },
  },
  {
    code: 'DXT',
    name: 'Instituto Dexter',
    category: 'einst',
    links: {
      prod: 'https://sistema.institutodexter.com.br',
    },
  },
  {
    code: 'GAL',
    name: 'Escola Galileu Kids',
    category: 'einst',
    links: {
      prod: 'https://app.escolagalileukids.com.br',
      dev: 'https://develop.escolagalileukids.com.br',
    },
  },
  {
    code: 'MTA',
    name: 'Colégio Meta Parnaíba',
    category: 'einst',
    links: {
      prod: 'https://app.colegiometaparnaiba.com.br',
      hmg: 'https://homologacao.colegiometaparnaiba.com.br',
      dev: 'https://develop.colegiometaparnaiba.com.br',
    },
  },
  {
    code: 'CPA',
    name: 'Colégio CPA',
    category: 'einst',
    links: {
      prod: 'https://sistema.colegiocpa.com.br',
    },
  },
  {
    code: 'VSO',
    name: 'Colégio Visão Parnaíba',
    category: 'einst',
    links: {
      prod: 'https://old.colegiovisaoparnaiba.com.br',
    },
  },
];

/* ---- Sistemas internos da Caju TEC --------------------------------------- */
const SISTEMAS_INTERNO = [
  {
    code: 'CJU',
    name: 'Cajueiro',
    category: 'interno',
    description: 'Nosso sistema interno de gerenciamento de protocolos da Caju TEC.',
    links: {
      prod: 'https://cajueiro.cajutec.com.br',
    },
  },
];

export const SISTEMAS = [...SISTEMAS_EPUB, ...SISTEMAS_EINST, ...SISTEMAS_INTERNO];

/* Ordem das seções exibidas na página */
export const ORDEM_CATEGORIAS = ['epub', 'einst', 'interno'];
