// acto1 (planos 1-6, p0-p55): el gancho y la situación. Midway → flota japonesa → sótano (mapa, AF, Midway) → Midway desde el aire.
import { T } from '../ayudas.js';

export default [
  // 1 · p0–p13 · «A codebreaker told the enemy his island was running out of water, on purpose.»
  {
    plato: 'midway', de: 0,
    camara: [
      { pos: [0.8, 1.2, 6.0], mira: [0.8, 1.15, 0.6], focal: 28, empuje: 0.04 },
      { t: 'p8', pos: [0.8, 1.2, 5.2], mira: [0.8, 1.2, 0.6], focal: 28, empuje: 0.04, mov: 'suave', dur: 2.0 },
    ],
    actores: {
      cripto: {
        en: [-0.4, 0, 1.5], mira: 'der', pose: 'arriba', expresion: 'grito', objeto: 'megafono', habla: ['p0', 'p13f'],
        acciones: [{ t: 'p12', expresion: 'pillo' }],
      },
      jefe: {
        en: [1.8, 0, 1.0], mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [{ t: 'p9', expresion: 'miedo' }, { t: 'p12', tiembla: true, dur: 0.5 }],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'jefe', t: 'p6', hasta: 'p13f' },
      { tipo: 'onda', actor: 'cripto', ancla: 'boca', t: 'p4', dur: 0.8, desplaza: [0.2, 0, 0] },
    ],
  },

  // 2 · p14–p24 · «You see, it's nineteen forty-two, and Japan is about to attack» · flota japonesa al atardecer
  {
    plato: 'mar', de: 'p15', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { a: [-6, 1.5, -6], alto: 17, lado: 14, altura: 6, focal: 35, empuje: 0.01 },
      { t: 'p18', a: [6, 1.5, -6], alto: 17, lado: 22, altura: 6, focal: 35, mov: 'suave', dur: 2.6, empuje: 0.01 },
    ],
    actores: {},
    efectos: [
      { tipo: 'velocidad', en: [3, 1.5, -5], t: 'p24', dur: 0.9, dir: 1 },
    ],
    alFotograma(_, { t, piezas }) {
      for (const k of ['usa1', 'usa2', 'usa3', 'bote', 'islote']) if (piezas[k]) piezas[k].visible = false;
      const d = Math.max(0, t - T('p15'));
      const base = { jap1: -9, jap2: -3, jap3: 3, jap4: 9 };
      for (const k of Object.keys(base)) if (piezas[k]) piezas[k].position.x = base[k] - 1 + d * 0.9;
    },
  },

  // 3 · p25–p28 · «somewhere in the Pacific.» · el mapa con flechas perdidas y cuatro interrogaciones
  {
    plato: 'sotano', de: 'p26',
    camara: [
      { pos: [0.3, 1.6, 4.6], mira: [-0.1, 1.5, -1.2], focal: 35, empuje: 0.04 },
      { t: 'p29', pos: [0.2, 1.6, 3.9], mira: [-0.1, 1.5, -1.4], focal: 35, mov: 'suave', dur: 1.0, empuje: 0.03 },
    ],
    actores: {
      cripto: { en: [0.7, 0, 1.0], mira: 'izq', pose: 'pensar', expresion: 'pensativo', cara: [0.8, 0.2],
        acciones: [{ t: 'p29', expresion: 'nervioso' }] },
    },
    efectos: [
      { tipo: 'interrogacion', en: [-1.5, 2.45, -2.85], t: 'p27', escala: 1.1 },
      { tipo: 'interrogacion', en: [-0.35, 2.75, -2.85], t: 'p27+0.12', escala: 1.1 },
      { tipo: 'interrogacion', en: [0.6, 2.4, -2.85], t: 'p27+0.24', escala: 1.1 },
      { tipo: 'interrogacion', en: [-1.3, 1.2, -2.85], t: 'p28+0.1', escala: 1.1 },
    ],
  },

  // 4 · p29–p39 · «Their radio messages name the target with two letters: A F.» · el papelito AF
  {
    plato: 'sotano', de: 'p32',
    camara: [
      { pos: [0.95, 1.5, 3.6], mira: [0.95, 1.2, 0], focal: 35, empuje: 0.04 },
      { t: 'p41', pos: [1.72, 1.5, -1.3], mira: [1.72, 1.52, -2.94], focal: 35, empuje: 0.03 },
    ],
    actores: {
      cripto: { en: 'cripto', mira: 'der', pose: 'senalar', expresion: 'serio', cara: [0.6, 0.3],
        acciones: [{ t: 'p37', expresion: 'sospecha' }] },
    },
    efectos: [
      { tipo: 'brillos', en: 'papel_af', t: 'p42', dur: 0.9, desplaza: [0, 0, 0.1] },
      { tipo: 'exclamacion', sobre: 'cripto', t: 'p36' },
    ],
  },

  // 5 · p40–p46 · «The codebreaker is sure it means Midway,» · señala el atolón en el mapa
  {
    plato: 'sotano', de: 'p45',
    camara: [
      { pos: [-0.5, 1.7, 2.4], mira: [-0.5, 1.2, -1.0], focal: 35, empuje: 0.06 },
    ],
    actores: {
      cripto: { en: [-0.9, 0, -0.2], mira: 'der', pose: 'senalar', expresion: 'orgulloso',
        acciones: [{ t: 'p48', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'cripto', t: 'p49' },
      { tipo: 'brillos', en: 'midway_mapa', t: 'p51', dur: 0.9, desplaza: [0, 0, 0.1] },
    ],
  },

  // 6 · p47–p55 · «a speck of sand in the middle of nowhere.» · Midway desde muy arriba
  {
    plato: 'midway', de: 'p52', transicion: 'barrido',
    camara: [
      { a: [0, 0, 0], alto: 70, altura: 55, lado: 0, empuje: 0.05 },
      { t: 'p56', a: [0, 0, 0], alto: 52, altura: 50, lado: 8, mov: 'suave', dur: 3, empuje: 0.04 },
    ],
    actores: {
      cripto: { en: 'cripto1', mira: 'der', pose: 'senalar', expresion: 'neutro',
        acciones: [{ t: 'p55', pose: 'saludar', expresion: 'contento' }] },
    },
    efectos: [],
  },
];
