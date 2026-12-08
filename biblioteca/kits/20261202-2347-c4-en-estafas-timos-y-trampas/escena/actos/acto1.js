// Acto 1 · gancho y situación · planos 1-4 · p0-p43 (0 a 12,35 s)
import { rampa } from '../ayudas.js';

export default [
  // 1 · p0-p14 · «He borrowed a hundred and eighty million dollars on salad oil that was mostly water.»
  // Desde el fotograma 1: el tanque cortado con su agua azul y la raya de aceite; prota sobre el dinero con el saco.
  {
    plato: 'corte', de: 0, a: 'p15',
    camara: [
      { pos: [1.8, 1.4, 7.4], mira: [0.9, 3.3, 0], focal: 22, empuje: 0.03 },
      { t: 'p9', pos: [1.5, 1.7, 6.0], mira: [0.6, 3.7, 0], focal: 22, mov: 'suave', dur: 1.2, empuje: 0.04 },
      { t: 'p13', pos: [1.0, 2.6, 5.4], mira: 'aceite', focal: 26, dur: 0.5, empuje: 0.1 },
    ],
    actores: {
      prota: { en: 'prota', mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p5', expresion: 'codicia', bote: true },
          { t: 'p11', expresion: 'pillo' },
          { t: 'p14', expresion: 'sospecha', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'billetes', sobre: 'prota', t: 'p5', dur: 2, n: 8 },
      { tipo: 'brillos', en: 'aceite', t: 'p10', dur: 1.8, escala: 2.2 },
    ],
  },

  // 2 · p15-p24 · «You see, he runs a tank farm in New Jersey:»
  {
    plato: 'granja', de: 'p15', a: 'p25', transicion: 'destello', multitudes: [],
    camara: [
      { a: [0, 2, 0], alto: 40, lado: 0, altura: 25, focal: 28, empuje: 0.02 },
      { t: 'p22', a: [0, 0.9, 6.5], alto: 10, lado: -8, altura: 14, focal: 35, desplaza: [0, 0.1], dur: 0.55, empuje: 0.05 },
    ],
    actores: {
      prota: { en: [-4.2, 0, 12.5], escala: 1.9, mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p15', anda: 'centro', dur: 3.2 },
          { t: 'p23', pose: 'jarras', expresion: 'contento', bote: true },
        ] },
    },
  },

  // 3 · p25-p29 · «giant tanks of salad oil.»
  {
    plato: 'granja', de: 'p25', a: 'p30', multitudes: [],
    camara: [
      { pos: [3.4, 0.45, 10.8], mira: [0, 6.2, -2], focal: 24, empuje: 0.04 },
      { t: 'p26', pos: [3.4, 0.45, 10.8], mira: [0, 9.0, -2], focal: 24, dur: 0.5, empuje: 0.05 },
    ],
    actores: {
      prota: { en: [2.6, 0, 5.6], mira: 'izq', pose: 'abrir', expresion: 'contento',
        acciones: [{ t: 'p26', bote: true, expresion: 'orgulloso' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.0, 5.0, 3.7], t: 'p28', dur: 1.4, escala: 4.5 },
      { tipo: 'brillos', en: [1.1, 5.2, 3.7], t: 'p28+0.15', dur: 1.3, escala: 4 },
    ],
  },

  // 4 · p30-p43 · «A big credit card company inspects them and signs a receipt for every gallon.»
  {
    plato: 'granja', de: 'p30', a: 'p44', multitudes: [],
    camara: [
      { pos: [6.5, 2.3, 13.4], mira: [5.2, 2.1, 8.0], focal: 40, empuje: 0.03 },
      { t: 'p38', pos: [7.4, 1.5, 11.9], mira: [6.65, 1.05, 8.5], focal: 40, dur: 0.35, empuje: 0.06 },
    ],
    actores: {
      inspector: { en: [6.0, 0, 7.75], escala: 1.2, mira: 'izq', pose: 'teclear', expresion: 'contento', objeto: 'libro',
        acciones: [
          { t: 'p35', pose: 'sostener', expresion: 'serio' },
          { t: 'p38', pose: 'teclear', expresion: 'contento', bote: true },
        ] },
      prota: { en: [4.7, 0, 8.6], escala: 1.2, mira: 'der', pose: 'jarras', expresion: 'pillo',
        acciones: [{ t: 'p38', expresion: 'codicia', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [6.45, 3.6, 7.6], t: 'p32', dur: 1.4, escala: 1.5 },
      { tipo: 'brillos', en: [7.1, 1.6, 8.6], t: 'p38', dur: 1.4 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.recibos.scale.y = 1 + 3 * rampa(t, 'p38', 'p43f');
    },
  },
];
