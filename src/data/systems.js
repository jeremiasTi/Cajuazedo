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
  saas: {
    label: 'SaaS',
    title: 'SaaS · Plataformas Caju',
    subtitle: 'Ambientes da plataforma SaaS',
    color: '#6b58b5',
    icon: 'S',
    pill: 'SaaS',
  },
  nodda: {
    label: 'Nodda',
    title: 'Nodda',
    subtitle: 'Sistema de gestão Nodda',
    color: '#0f766e',
    icon: 'N',
    pill: 'Nodda',
  },
};

export const AMBIENTES = {
  prod: { label: 'Prod', color: '#1f9d55', background: '#e8f7ee', border: '#cdeedc' },
  hmg: { label: 'Hmg', color: '#e8912b', background: '#fff3e0', border: '#ffe0b3' },
  dev: { label: 'Dev', color: '#546e7a', background: '#eceff1', border: '#d7dee1' },
  ponto: { label: 'Ponto', color: '#6b58b5', background: '#f0edfa', border: '#d9d1f0' },
};

/* ---- Sistemas e-public (municípios) -------------------------------------- */
const SISTEMAS_EPUB = [
  {
    code: 'ARA',
    name: 'Araioses',
    category: 'epub',
    links: {
      prod: 'https://araioses.servidorcaju.com.br',
      hmg: 'https://araioseshmg.servidorcaju.com.br',
      dev: 'https://araiosesdev.servidorcaju.com.br',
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
    code: 'SBD',
    name: 'São Bernardo',
    category: 'epub',
    links: {
      prod: 'https://saobernardo.servidorcaju.com.br',
      hmg: 'https://saobernardohmg.servidorcaju.com.br',
      dev: 'https://saobernardodev.servidorcaju.com.br',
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
];

/* ---- Sistemas e-institucional (instituições privadas) -------------------- */
const SISTEMAS_EINST = [
  {
    code: 'CPA',
    name: 'Colégio CPA',
    category: 'einst',
    links: {
      prod: 'https://sistema.colegiocpa.com.br',
      hmg: 'https://hmg.colegiocpa.com.br',
      dev: 'https://dev.colegiocpa.com.br',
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
    code: 'DIO',
    name: 'Colégio Diocesano de Parnaíba',
    category: 'einst',
    links: {
      prod: 'https://colegiodiocesanodeparnaiba.com.br',
      dev: 'https://develop.colegiodiocesanodeparnaiba.com.br',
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
    code: 'DXT',
    name: 'Instituto Dexter',
    category: 'einst',
    links: {
      prod: 'https://sistema.institutodexter.com.br',
      hmg: 'https://hmg.institutodexter.com.br',
      dev: 'https://dev.institutodexter.com.br',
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
    name: 'Cajueiro e Pontofiq',
    category: 'interno',
    description: 'Sistemas internos da Caju TEC.',
    links: {
      prod: 'https://cajueiro.cajutec.com.br',
      ponto: 'https://cajutec.cajueiral.servidorcaju.com.br/',
    },
  },
];

// Ambientes adicionais para instituições que já possuem cartão próprio.
const LINKS_ADICIONAIS = {
  VSO: { dev: 'https://developold.colegiovisaoparnaiba.com.br/' },
  GAL: { hmg: 'https://homologacao.escolagalileukids.com.br/' },
};

for (const sistema of SISTEMAS_EINST) {
  if (LINKS_ADICIONAIS[sistema.code]) {
    const links = { ...sistema.links, ...LINKS_ADICIONAIS[sistema.code] };
    sistema.links = Object.fromEntries(
      ['prod', 'hmg', 'dev'].filter((ambiente) => links[ambiente]).map((ambiente) => [ambiente, links[ambiente]]),
    );
  }
}

const SISTEMAS_SAAS = [
  {
    code: 'SAS',
    name: 'SaaS',
    links: {
      prod: 'https://servidorcaju.com.br/login',
      hmg: 'https://hmg.servidorcaju.com.br/',
      dev: 'https://dev.servidorcaju.com.br/',
    },
  },
  {
    code: 'APO',
    name: 'Apoio',
    links: {
      prod: 'https://apoio.servidorcaju.com.br/login',
      hmg: 'https://apoio.hmg.servidorcaju.com.br/login',
      dev: 'https://apoio.dev.servidorcaju.com.br/login',
    },
  },
  {
    code: 'PNB',
    name: 'Parnaíba',
    links: {
      prod: 'https://parnaiba.servidorcaju.com.br/dashboard',
      hmg: 'https://parnaiba.hmg.servidorcaju.com.br/dashboard',
      dev: 'https://parnaiba.dev.servidorcaju.com.br/dashboard',
    },
  },
].map((system) => ({ ...system, category: 'saas' }));

const SISTEMAS_NODDA = [
  {
    code: 'NOD',
    name: 'Nodda',
    category: 'nodda',
    description: 'Sistema de gestão Nodda.',
    links: {
      prod: 'https://nodda.cajusistemas.com.br',
    },
  },
];

export const SISTEMAS = [
  ...SISTEMAS_EPUB,
  ...SISTEMAS_EINST,
  ...SISTEMAS_INTERNO,
  ...SISTEMAS_SAAS,
  ...SISTEMAS_NODDA,
];

/* Ordem das seções exibidas na página */
export const ORDEM_CATEGORIAS = ['epub', 'einst', 'interno', 'nodda', 'saas'];
