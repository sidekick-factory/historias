// acto3 · la idea y la escalada (planos 12-15, p101-p131): cripto tiene la idea, Midway radia en claro, el almirante duda.
import { rampa, entre } from '../ayudas.js';

export default [
  // 12 · sótano: «So he tries something that sounds insane.»  Cripto pillo, la bombilla de la lámpara en lo alto.
  {
    plato: 'sotano',
    de: 'p107',
    luz: 'interior_calido',
    transicion: 'destello',
    camara: [
      { a: 'cripto', alto: 2.6, apunta: 0.75, lado: -10, desplaza: [0, -0.08], focal: 35, empuje: 0.09 },
      { t: 'p111', a: 'cripto', alto: 2.0, apunta: 0.85, lado: -6, desplaza: [0, -0.04], focal: 35, empuje: 0.08, mov: 'suave', dur: 1.0 },
    ],
    actores: {
      cripto: {
        en: 'cripto', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p108', pose: 'arriba', expresion: 'pillo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'cripto', t: 'p108', dur: 1.4, escala: 1.2 },
      { tipo: 'brillos', en: 'lampara', t: 'p108', dur: 1.2 },
    ],
  },

  // 13 · Midway: «Midway radios in plain English, no code:»  Jefe ante el micro de radio.
  {
    plato: 'midway',
    de: 'p115',
    luz: 'dia',
    transicion: 'fundido',
    camara: [
      { a: 'jefe', alto: 3.0, apunta: 0.55, lado: 12, desplaza: [-0.16, 0], focal: 35, empuje: 0.05 },
      { t: 'p118', a: 'jefe', alto: 2.4, apunta: 0.6, lado: 8, desplaza: [-0.16, 0], focal: 35, empuje: 0.07, mov: 'suave', dur: 1.2 },
    ],
    actores: {
      jefe: {
        en: [0.7, 0, 0.9], mira: 'der', pose: 'sostener', expresion: 'serio',
        habla: [['p115', 'p122f']],
        acciones: [
          { t: 'p118', pose: 'senalar', cara: [0.5, 0] },
          { t: 'p121', pose: 'jarras', expresion: 'serio', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: 'microfono', t: 'p116', dur: 1.6, escala: 0.6 },
    ],
  },

  // 14 · Midway: «Our water machine is broken. Two weeks of water left.»  La máquina explota.
  {
    plato: 'midway',
    de: 'p124',
    luz: 'dia',
    camara: [
      { a: 'jefe', alto: 2.8, apunta: 0.55, lado: -10, desplaza: [-0.14, 0], focal: 35, empuje: 0.05 },
      { t: 'p127', a: 'maquina', alto: 4.2, apunta: 0.5, lado: 12, focal: 35, empuje: 0.07, dur: 0.25 },
      { t: 'p130', a: 'jefe', alto: 2.2, apunta: 0.65, lado: -8, desplaza: [-0.1, 0], focal: 35, empuje: 0.06, dur: 0.3 },
    ],
    sacudidas: [{ t: 'p127', fuerza: 1.6 }],
    actores: {
      jefe: {
        en: [0.7, 0, 0.9], mira: 'der', pose: 'sostener', expresion: 'nervioso',
        habla: [['p124', 'p135f']],
        acciones: [
          { t: 'p126', mira: 'izq', pose: 'senalar' },
          { t: 'p127', expresion: 'miedo', tiembla: true, dur: 0.6 },
          { t: 'p130', mira: 'der', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p134', pose: 'senalar', expresion: 'nervioso' },
        ],
      },
    },
    efectos: [
      { tipo: 'humo', en: 'maquina', t: 'p127', dur: 3, desplaza: [0.9, 2.4, 0] },
      { tipo: 'chispas', en: 'maquina', t: 'p127', dur: 1.8, desplaza: [0.5, 1.0, 0.7] },
      { tipo: 'explosion', en: 'maquina', t: 'p127', escala: 0.9, desplaza: [0.3, 1.2, 0.8] },
      { tipo: 'sudor', junto: 'jefe', dir: 1, t: 'p130', hasta: 'p135f', escala: 1.6 },
    ],
    alFotograma(tl, { t, piezas }) {
      const m = piezas.maquina;
      if (m && m.userData.partes && m.userData.partes.chispas) m.userData.partes.chispas.visible = entre(t, 'p127', 'p131');
    },
  },

  // 15 · Washington: «Wait, why hand that to your enemy?»  El almirante, confuso, se rasca la cabeza.
  {
    plato: 'washington',
    de: 'p137',
    luz: 'dia',
    transicion: 'corte',
    camara: [
      { a: 'almirante', alto: 1.9, lado: 8, apunta: 0.75, desplaza: [-0.08, 0], empuje: 0.06 },
    ],
    actores: {
      almirante: {
        en: 'almirante', mira: 'der', pose: 'rascar', expresion: 'sorpresa',
        acciones: [
          { t: 'p139', expresion: 'sospecha' },
          { t: 'p142', expresion: 'enfado', pose: 'jarras', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'almirante', t: 'p137', dur: 1.5 },
    ],
  },
];
