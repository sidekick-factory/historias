// acto3 — la escalada: planos 11 a 14 (p79–p115, 22.10 a 32.70 s).
import { rampa, suave } from '../ayudas.js';

// La carretilla del plano 14 llega por la izquierda y frena ante el ejecutivo.
const CARR_Z = -0.7, CARR_X0 = -3.2, CARR_X1 = -0.1;

export default [
  // 11 — noticias: la presentadora a la izquierda, el televisor con «PENTIUM BUG» a la vista.
  {
    plato: 'noticias', de: 'p79', transicion: 'barrido',
    camara: [
      { pos: [0.8, 1.7, 1.8], mira: [-0.45, 1.55, -2.6], focal: 28, empuje: 0.05 },
      { t: 'p84', pos: [0.6, 1.7, 1.1], mira: [-0.5, 1.6, -2.7], focal: 28, dur: 0.5, empuje: 0.06 },
    ],
    actores: {
      presentadora: {
        en: [-0.95, 0, -1.8], mira: 'der', pose: 'abrir', expresion: 'serio',
        acciones: [
          { t: 'p82', pose: 'senalar', mira: 'der' },
          { t: 'p84', expresion: 'sorpresa', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'destello', en: [0, 1.8, -3.0], t: 'p84', escala: 1.4 },
      { tipo: 'brillos', en: [0, 2.2, -3.0], t: 'p84+0.1' },
    ],
  },

  // 12 — Intel al atardecer: la cola de clientes ante «PROVE YOU NEED ONE»; el jefe, brazos cruzados.
  {
    plato: 'intel', de: 'p87', luz: 'atardecer', transicion: 'fundido',
    multitudes: ['cola'],
    camara: [
      { pos: [-1.1, 2.0, 5.3], mira: [-1.9, 1.9, -0.5], focal: 26, empuje: 0.03 },
      { t: 'p94', a: 'jefe', plano: 'medio', lado: 14, focal: 35, dur: 0.6, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      jefe: {
        en: [-0.3, 0, -1.6], mira: 'izq', pose: 'cruzados', expresion: 'serio',
        acciones: [
          { t: 'p92', expresion: 'pillo' },
          { t: 'p96', expresion: 'orgulloso', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', en: [-3.3, 1.9, 0.1], t: 'p92', hasta: 'p96', escala: 0.9 },
      { tipo: 'sudor', en: [-2.1, 1.9, 0.1], t: 'p92+0.2', hasta: 'p96', escala: 0.9 },
      { tipo: 'sudor', en: [-1.2, 1.9, 0.1], t: 'p93', hasta: 'p97', escala: 0.9 },
    ],
  },

  // 13 — IBM: el ejecutivo ante la calculadora gigante; después señala «EVERY 24 DAYS».
  {
    plato: 'ibm', de: 'p100', transicion: 'barrido',
    camara: [
      { pos: [-1.3, 1.7, 2.5], mira: [-1.5, 1.5, -1.4], focal: 26, empuje: 0.05 },
      { t: 'p105', pos: [-1.5, 2.0, 3.9], mira: [-1.7, 1.8, -1.4], focal: 24, dur: 0.6, mov: 'suave', empuje: 0.04 },
      { t: 'p107', pos: [-1.8, 2.1, 3.3], mira: [-2.0, 1.9, -1.6], focal: 24, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      ibm: {
        en: 'ibm', mira: 'izq', pose: 'sostener', expresion: 'pensativo',
        habla: ['p105', 'p111f'],
        acciones: [
          { t: 'p101', pose: 'rascar' },
          { t: 'p105', pose: 'senalar', expresion: 'serio' },
          { t: 'p109', expresion: 'serio', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.95, 1.4, -0.8], t: 'p102', dur: 0.8, escala: 0.8 },
      { tipo: 'exclamacion', sobre: 'ibm', t: 'p109' },
    ],
  },

  // 14 — IBM: la carretilla frena y el ejecutivo planta la mano; se acaba el envío.
  {
    plato: 'ibm', de: 'p112', transicion: 'corte',
    camara: [
      { pos: [0.6, 2.7, 4.4], mira: [0.5, 0.45, -1.2], focal: 28, empuje: 0.04 },
      { t: 'p114', pos: [0.8, 2.5, 3.5], mira: [0.6, 0.6, -1.2], focal: 28, dur: 0.6, mov: 'suave', empuje: 0.04 },
    ],
    sacudidas: ['p113'],
    actores: {
      ibm: {
        en: [1.2, 0, -1.4], mira: 'izq', pose: 'alto', expresion: 'serio',
        acciones: [{ t: 'p115', expresion: 'enfado', bote: true }],
      },
    },
    efectos: [
      { tipo: 'polvo', en: [CARR_X1 - 0.5, 0.05, CARR_Z], t: 'p113+0.35' },
      { tipo: 'polvo', en: [CARR_X1 + 0.3, 0.05, CARR_Z], t: 'p113+0.4', escala: 0.7 },
    ],
    alFotograma(tl, { t, piezas }) {
      const c = piezas.carretilla;
      if (!c) return;
      const k = suave(t, 'p112', 'p113+0.4');          // llega y frena en seco al «stopped»
      const x = CARR_X0 + (CARR_X1 - CARR_X0) * k;
      c.position.set(x, 0, CARR_Z);
      const f = rampa(t, 'p113+0.2', 'p113+0.4');       // cabeceo del frenazo
      c.rotation.z = -0.07 * Math.sin(f * Math.PI);
    },
  },
];
