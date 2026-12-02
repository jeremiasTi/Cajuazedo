import { rngComSemente } from '@/utils/rng';

/**
 * Trilha ambiente de Natal para ouvir trabalhando, gerada no navegador (nenhum
 * arquivo de áudio). Foi pensada para acalmar: tudo é lento e macio, sem notas
 * agudas nem ataques secos.
 *  - colchão: acordes quentes que respiram e se fundem devagar (12s cada);
 *  - baixo: uma nota grave bem suave embaixo de cada acorde;
 *  - sinos: notas de sino na região média, bem espaçadas, que entram e somem suaves;
 *  - melodia: a primeira frase de "Noite Feliz" (domínio público), bem devagar,
 *    como uma lembrança distante, uma vez por volta.
 */
export const BPM = 60; // 1 tempo = 1 segundo
const TEMPOS_POR_ACORDE = 12;

/** Frequência (Hz) de uma nota MIDI. */
export const frequenciaMidi = (nota) => 440 * 2 ** ((nota - 69) / 12);

/* Acordes em dó maior: baixo, colchão (voz do meio) e notas dos sinos (região média). */
const ACORDES = {
  Cmaj7: { baixo: 36, colchao: [55, 59, 64, 67], sinos: [64, 67, 71, 72, 76] },
  Am7: { baixo: 33, colchao: [57, 60, 64, 67], sinos: [60, 64, 67, 69, 72] },
  Fmaj7: { baixo: 41, colchao: [57, 60, 64, 65], sinos: [60, 64, 65, 69, 72] },
  G6: { baixo: 43, colchao: [59, 62, 64, 67], sinos: [62, 67, 69, 71, 74] },
};
const PROGRESSAO = ['Cmaj7', 'Am7', 'Fmaj7', 'G6', 'Cmaj7', 'Am7', 'Fmaj7', 'G6'];

/** Duração total de uma volta (segundos). */
export const DURACAO_TOTAL = PROGRESSAO.length * TEMPOS_POR_ACORDE * (60 / BPM);

/*
 * "Noite Feliz", 1ª frase ("Silent night, holy night"): sol-lá-sol-mi, sol-lá-sol-mi,
 * esticada para um andamento calmo. [nota MIDI, início, duração] em segundos;
 * cai sobre Cmaj7 (0–12s) e Am7 (12–24s), onde todas as notas combinam com o acorde.
 */
const FRASE_NOITE_FELIZ = [
  [67, 0, 2.4],
  [69, 2.4, 0.8],
  [67, 3.2, 1.6],
  [64, 4.8, 5],
  [67, 12, 2.4],
  [69, 14.4, 0.8],
  [67, 15.2, 1.6],
  [64, 16.8, 5],
];

/**
 * Todos os eventos de uma volta da música, ordenados por início (em segundos).
 * `tipo`: 'colchao' | 'baixo' | 'sino' | 'melodia'. `pan` vai de -1 a 1.
 */
export function eventosDaMusica() {
  const tempo = 60 / BPM;
  const duracaoAcorde = TEMPOS_POR_ACORDE * tempo;
  const rng = rngComSemente(1224); // mesma "nevada" a cada volta
  const eventos = [];

  PROGRESSAO.forEach((nome, i) => {
    const acorde = ACORDES[nome];
    const inicio = i * duracaoAcorde;

    // colchão: entra bem devagar e sobrepõe o próximo acorde
    for (const nota of acorde.colchao) {
      eventos.push({
        tipo: 'colchao',
        frequencia: frequenciaMidi(nota),
        inicio,
        duracao: duracaoAcorde + 4,
        ganho: 0.05,
        pan: rng() * 0.8 - 0.4,
      });
    }
    eventos.push({
      tipo: 'baixo',
      frequencia: frequenciaMidi(acorde.baixo),
      inicio,
      duracao: duracaoAcorde + 3,
      ganho: 0.08,
      pan: 0,
    });

    // sinos: uma nota a cada 3 a 6 segundos, sempre dentro do acorde
    let quando = 2 + rng() * 2;
    while (quando < duracaoAcorde - 2) {
      const nota = acorde.sinos[Math.floor(rng() * acorde.sinos.length)];
      eventos.push({
        tipo: 'sino',
        frequencia: frequenciaMidi(nota),
        inicio: inicio + quando,
        duracao: 6,
        ganho: 0.045 + rng() * 0.035,
        pan: rng() * 1.2 - 0.6,
      });
      quando += (3 + rng() * 3) * tempo;
    }
  });

  for (const [nota, inicio, duracao] of FRASE_NOITE_FELIZ) {
    eventos.push({
      tipo: 'melodia',
      frequencia: frequenciaMidi(nota),
      inicio,
      duracao: duracao + 3,
      ganho: 0.07,
      pan: 0,
    });
  }

  return eventos.sort((a, b) => a.inicio - b.inicio);
}
