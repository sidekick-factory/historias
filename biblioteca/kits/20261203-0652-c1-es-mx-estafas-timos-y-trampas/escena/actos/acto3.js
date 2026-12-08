// ACTO 3 · la pelea y el silencio (planos 12 a 14, p110 → p135).
//   12  ring, noche: «Ya ninguno quiere ganar: solo quieren no perder» (beto y lupe, esquinas opuestas, puños)
//   13  ring, noche: «Cincuenta. Cien. Ciento cincuenta.» (el marcador cambia con cada cifra; ráfaga + sacudida por cifra)
//   14  gradas, interior_frio: «Y la clase ya no se ríe. Espera, ¿por qué nadie se detiene?» (silencio; la alumna se rasca)
import { T } from '../ayudas.js';

// plano 13: cámaras fijas del ring (la cámara nunca baja de 1,2 m: la lona está a 0,8)
const MARCADOR = { pos: [0, 2.4, 7.8], mira: [0, 2.8, 0], focal: 35, empuje: 0.03 };
const LADO_BETO = { pos: [-1.8, 2.2, 6.2], mira: [-0.5, 3.0, -1.0], focal: 35, balanceo: -3, empuje: 0.03 };
const LADO_LUPE = { pos: [1.8, 2.2, 6.2], mira: [0.5, 3.0, -1.0], focal: 35, balanceo: 3, empuje: 0.03 };
const POS_BETO = [-1.1, 0.8, 0.3], POS_LUPE = [1.1, 0.8, 0.3];   // más juntos que sus esquinas: se miran a la cara

export default [
  // ───────── 12 · ya ninguno quiere ganar ─────────
  {
    plato: 'ring', de: 'p110', transicion: 'destello',
    camara: [
      { pos: [0, 2.8, 6.2], mira: [0, 1.9, 0], focal: 28, empuje: 0.05 },
      { t: 'p114', pos: [0.2, 2.5, 5.3], mira: [0, 1.9, 0], focal: 28, empuje: 0.06, dur: 0.3 },
      { t: 'p116', pos: [-0.2, 2.7, 5.9], mira: [0, 1.9, 0], focal: 28, balanceo: -3, empuje: 0.08, dur: 0.3 },
    ],
    actores: {
      beto: {
        en: POS_BETO, mira: 'der', miraA: 'lupe', pose: 'alto', expresion: 'enfado',
        acciones: [
          { t: 'p112', expresion: 'enfado', bote: true },
          { t: 'p114', pose: 'empujar', expresion: 'grito' },
          { t: 'p116', pose: 'alto', expresion: 'miedo', bote: true },
        ],
      },
      lupe: {
        en: POS_LUPE, mira: 'izq', miraA: 'beto', pose: 'alto', expresion: 'enfado',
        acciones: [
          { t: 'p113', expresion: 'enfado', bote: true },
          { t: 'p115', pose: 'empujar', expresion: 'grito' },
          { t: 'p117', pose: 'alto', expresion: 'miedo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: [0, 1.6, 0.2], t: 'p110', escala: 1.4 },
      { tipo: 'enfado', junto: 'beto', t: 'p112', dir: -1 },
      { tipo: 'enfado', junto: 'lupe', t: 'p113', dir: 1 },
      { tipo: 'velocidad', en: [0, 2.0, 0.8], t: 'p114', hasta: 'p116', dir: 1 },
      { tipo: 'sudor', sobre: 'beto', t: 'p116' },
      { tipo: 'sudor', sobre: 'lupe', t: 'p117' },
    ],
    sacudidas: [{ t: 'p110', fuerza: 1.6 }, { t: 'p114', fuerza: 1.0 }],
  },

  // ───────── 13 · cincuenta, cien, ciento cincuenta ─────────
  {
    plato: 'ring', de: 'p118',
    camara: [
      MARCADOR,
      { t: 'p119', ...LADO_BETO, dur: 0.3 },
      { t: 'p120', ...LADO_LUPE, dur: 0.3 },
    ],
    actores: {
      beto: {
        en: POS_BETO, mira: 'der', miraA: 'lupe', pose: 'arriba', expresion: 'grito',
        acciones: [
          { t: 'p118', bote: true },
          { t: 'p119', bote: true, tiembla: true, dur: 0.5 },
          { t: 'p121', expresion: 'enfado', pose: 'alto' },
        ],
      },
      lupe: {
        en: POS_LUPE, mira: 'izq', miraA: 'beto', pose: 'arriba', expresion: 'grito',
        acciones: [
          { t: 'p119', bote: true },
          { t: 'p120', bote: true, tiembla: true, dur: 0.5 },
          { t: 'p121', expresion: 'enfado', pose: 'alto' },
        ],
      },
    },
    efectos: [
      { tipo: 'destello', en: [-2.1, 6.1, -1.2], t: 'p118', escala: 0.9 },
      { tipo: 'explosion', en: [2.1, 6.1, -1.2], t: 'p118', escala: 0.5 },
      { tipo: 'destello', en: [2.1, 6.1, -1.2], t: 'p119', escala: 0.9 },
      { tipo: 'explosion', en: [-2.1, 6.1, -1.2], t: 'p119', escala: 0.5 },
      { tipo: 'destello', en: [-2.1, 6.1, -1.2], t: 'p120', escala: 1.0 },
      { tipo: 'explosion', en: [2.1, 6.1, -1.2], t: 'p120', escala: 0.6 },
      { tipo: 'chispas', en: [0, 3.7, -1.2], t: 'p120+0.1', escala: 1.0 },
    ],
    sacudidas: [{ t: 'p118', fuerza: 1.5 }, { t: 'p119', fuerza: 1.8 }, { t: 'p120', fuerza: 2.2 }],
    alFotograma(_, { t, piezas }) {
      // el marcador: cada cifra en su palabra, ocultando la anterior
      const a = T('p119'), b = T('p120');
      if (piezas.r50) piezas.r50.visible = t < a;
      if (piezas.r100) piezas.r100.visible = t >= a && t < b;
      if (piezas.r150) piezas.r150.visible = t >= b;
    },
  },

  // ───────── 14 · y la clase ya no se ríe ─────────
  {
    plato: 'gradas', de: 'p122', luz: 'interior_frio',
    camara: [
      { pos: [0.9, 2.0, 6.6], mira: [0.9, 2.2, -1.5], focal: 30, empuje: 0.03 },
      { t: 'p129', a: 'alumna', plano: 'medio', lado: -8, apunta: 0.7, focal: 40, empuje: 0.05, dur: 0.3 },
      { t: 'p132', pos: [0.2, 2.0, 7.6], mira: [0.2, 2.3, -1.5], focal: 30, balanceo: 3, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      beto: {
        en: [-0.25, 0, 1.6], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p125', expresion: 'miedo', bote: true },
          { t: 'p132', expresion: 'miedo', tiembla: true, dur: 0.6 },
        ],
      },
      lupe: {
        en: [0.95, 0, 1.6], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p126', expresion: 'miedo', bote: true },
          { t: 'p133', expresion: 'miedo', tiembla: true, dur: 0.6 },
        ],
      },
      alumna: {
        en: 'alumna', mira: 'izq', pose: 'abajo', expresion: 'miedo',
        acciones: [
          { t: 'p127', expresion: 'sorpresa' },
          { t: 'p129', pose: 'rascar', expresion: 'pensativo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'alumna', t: 'p129', hasta: 'p135' },
      { tipo: 'sudor', sobre: 'beto', t: 'p125' },
    ],
    sacudidas: [],
  },
];
