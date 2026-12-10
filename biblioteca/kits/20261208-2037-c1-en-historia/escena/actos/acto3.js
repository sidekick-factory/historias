// acto3 · la idea y la escalada (planos 12-15, p101-p131): cripto tiene la idea, Midway radia en claro, el almirante duda.
import { rampa, entre } from '../ayudas.js';

export default [
  // 12 · sótano: «So he tries something that sounds insane.»  Cripto pillo, la bombilla de la lámpara en lo alto.
  {
    plato: 'sotano',
    de: 'p101',
    luz: 'interior_calido',
    transicion: 'destello',
    camara: [
      { a: 'cripto', alto: 2.6, apunta: 0.75, lado: -10, desplaza: [0, -0.08], focal: 35, empuje: 0.09 },
      { t: 'p105', a: 'cripto', alto: 2.0, apunta: 0.85, lado: -6, desplaza: [0, -0.04], focal: 35, empuje: 0.08, mov: 'suave', dur: 1.0 },
    ],
    actores: {
      cripto: {
        en: 'cripto', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p102', pose: 'arriba', expresion: 'pillo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'cripto', t: 'p102', dur: 1.4, escala: 1.2 },
      { tipo: 'brillos', en: 'lampara', t: 'p102', dur: 1.2 },
    ],
  },

  // 13 · Midway: «Midway radios in plain English, no code:»  Jefe ante el micro de radio.
  {
    plato: 'midway',
    de: 'p108',
    luz: 'dia',
    transicion: 'fundido',
    camara: [
      { a: 'jefe', alto: 3.0, apunta: 0.55, lado: 12, desplaza: [-0.16, 0], focal: 35, empuje: 0.05 },
      { t: 'p111', a: 'jefe', alto: 2.4, apunta: 0.6, lado: 8, desplaza: [-0.16, 0], focal: 35, empuje: 0.07, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      jefe: {
        en: [0.7, 0, 0.9], mira: 'der', pose: 'sostener', expresion: 'serio',
        habla: [['p108', 'p114f']],
        acciones: [
          { t: 'p111', pose: 'senalar', cara: [0.5, 0] },
          { t: 'p113', pose: 'jarras', expresion: 'serio', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: 'microfono', t: 'p109', dur: 1.6, escala: 0.6 },
    ],
  },

  // 14 · Midway: «Our water machine is broken. Two weeks of water left.»  La máquina explota.
  {
    plato: 'midway',
    de: 'p115',
    luz: 'dia',
    camara: [
      { a: 'jefe', alto: 2.8, apunta: 0.55, lado: -10, desplaza: [-0.14, 0], focal: 35, empuje: 0.05 },
      { t: 'p118', a: 'maquina', alto: 4.2, apunta: 0.5, lado: 12, focal: 35, empuje: 0.07, dur: 0.25 },
      { t: 'p120', a: 'jefe', alto: 2.2, apunta: 0.65, lado: -8, desplaza: [-0.1, 0], focal: 35, empuje: 0.06, dur: 0.3 },
    ],
    sacudidas: [{ t: 'p118', fuerza: 1.6 }],
    actores: {
      jefe: {
        en: [0.7, 0, 0.9], mira: 'der', pose: 'sostener', expresion: 'nervioso',
        habla: [['p115', 'p124f']],
        acciones: [
          { t: 'p117', mira: 'izq', pose: 'senalar' },
          { t: 'p118', expresion: 'miedo', tiembla: true, dur: 0.6 },
          { t: 'p120', mira: 'der', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p123', pose: 'senalar', expresion: 'nervioso' },
        ],
      },
    },
    efectos: [
      { tipo: 'humo', en: 'maquina', t: 'p118', dur: 3, desplaza: [0.9, 2.4, 0] },
      { tipo: 'chispas', en: 'maquina', t: 'p118', dur: 1.8, desplaza: [0.5, 1.0, 0.7] },
      { tipo: 'explosion', en: 'maquina', t: 'p118', escala: 0.9, desplaza: [0.3, 1.2, 0.8] },
      { tipo: 'sudor', junto: 'jefe', dir: 1, t: 'p120', hasta: 'p124f', escala: 1.6 },
    ],
    alFotograma(tl, { t, piezas }) {
      const m = piezas.maquina;
      if (m && m.userData.partes && m.userData.partes.chispas) m.userData.partes.chispas.visible = entre(t, 'p118', 'p121');
    },
  },

  // 15 · Washington: «Wait, why hand that to your enemy?»  El almirante, confuso, se rasca la cabeza.
  {
    plato: 'washington',
    de: 'p125',
    luz: 'dia',
    transicion: 'corte',
    camara: [
      { a: 'almirante', alto: 1.9, lado: 8, apunta: 0.75, desplaza: [-0.08, 0], empuje: 0.06 },
    ],
    actores: {
      almirante: {
        en: 'almirante', mira: 'der', pose: 'rascar', expresion: 'sorpresa',
        acciones: [
          { t: 'p127', expresion: 'sospecha' },
          { t: 'p130', expresion: 'enfado', pose: 'jarras', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'almirante', t: 'p125', dur: 1.5 },
    ],
  },
];
