// ACTO 5 · planos 20–24 · la comparación del autobús y el remate (p167–p211, 47,7–59,2 s)
import { rampa, suave, lleva } from '../ayudas.js';

export default [
  // 20 · p167–p176 · la parada de noche: Ruben aburrido bajo el reloj que gira (40 minutos)
  { plato: 'parada', de: 'p167', transicion: 'fundido',
    camara: [
      { pos: [1.0, 1.75, 5.6], mira: [0.35, 1.7, 0], focal: 32, balanceo: -3, empuje: 0.05 },
      { t: 'p172', pos: [0.5, 1.75, 3.9], mira: [0.1, 1.75, 0.3], focal: 34, balanceo: -4, dur: 0.9, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'cruzados', expresion: 'aburrido', cara: [0.6, 0.5],
        acciones: [
          { t: 'p172', expresion: 'dormido' },
          { t: 'p174', expresion: 'aburrido', cara: [0.2, 0.6] },
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'ruben', t: 'p172', hasta: 'p177' },
    ] },

  // 21 · p177–p185 · se agacha, se levanta, mira la calle vacía y se queda
  { plato: 'parada', de: 'p177',
    camara: [
      { pos: [0.1, 1.45, 2.9], mira: [-0.4, 1.35, 0.8], focal: 40, empuje: 0.06 },
      { t: 'p180', pos: [0.1, 1.0, 2.9], mira: [-0.4, 0.95, 0.8], focal: 40, dur: 0.5, mov: 'suave', empuje: 0.05 },
      { t: 'p182', pos: [0.0, 1.5, 3.3], mira: [-0.4, 1.35, 0.8], focal: 38, dur: 0.6, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'izq', pose: 'cruzados', expresion: 'enfado', cara: [0.7, 0.2],
        acciones: [
          { t: 'p180', agacha: true, expresion: 'triste', pose: 'abajo' },
          { t: 'p182', agacha: false, expresion: 'aburrido', pose: 'cruzados', mira: 'der' },
          { t: 'p184', expresion: 'aburrido', cara: [0.9, 0.0] },
        ] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'ruben', t: 'p178', dir: 1 },
      { tipo: 'zetas', sobre: 'ruben', t: 'p184', hasta: 'p186' },
    ] },

  // 22 · p186–p193 · el ganador paga 204: Tito entrega el fajo gigante, el saco y los fajos aparecen en la tarima
  { plato: 'aula', luz: 'amanecer', de: 'p186', transicion: 'fundido',
    camara: [
      { pos: [0.8, 1.9, 3.6], mira: [0.8, 1.85, -0.6], focal: 33, empuje: 0.05 },
      { t: 'p189', pos: [0.9, 1.9, 3.0], mira: [0.9, 1.85, -0.7], focal: 33, dur: 0.8, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      prof: { en: [1.4, 0.5, -1.15], mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'billete', mano: 'izq',
        habla: ['p186', 'p193f'],
        acciones: [
          { t: 'p188', pose: 'ofrecer', expresion: 'codicia' },
          { t: 'p191', pose: 'jarras', expresion: 'pillo' },
        ] },
      tito: { en: [0.2, 0, -0.1], mira: 'der', pose: 'ofrecer', expresion: 'triste', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p188', objeto: null, expresion: 'llorando' },
          { t: 'p190', pose: 'abajo', expresion: 'triste' },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'tito', ancla: 'manoDer', t: 'p188', n: 14 },
      { tipo: 'brillos', en: [2.3, 1.2, -2.6], t: 'p188+0.2' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p188', 'p188+0.3');
      if (k > 0) {
        piezas.saco.visible = true; piezas.saco.scale.setScalar(0.4 + 0.6 * k);
        piezas.botin.visible = true; piezas.botin.scale.setScalar(0.4 + 0.6 * k);
      }
    } },

  // 23 · p194–p202 · el perdedor paga 203 y se queda con nada: el prof le enseña las manos vacías
  { plato: 'aula', luz: 'amanecer', de: 'p194',
    camara: [
      { pos: [0.5, 1.9, 3.6], mira: [0.8, 1.85, -0.6], focal: 33, empuje: 0.05 },
      { t: 'p200', pos: [0.5, 1.9, 3.0], mira: [0.8, 1.85, -0.7], focal: 33, dur: 0.5, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p200', fuerza: 1.4 }],
    actores: {
      prof: { en: [1.4, 0.5, -1.15], mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'billete', mano: 'izq',
        habla: ['p194', 'p202f'],
        acciones: [
          { t: 'p197', objeto: null, pose: 'encoger', expresion: 'pillo' },
          { t: 'p201', expresion: 'risa' },
        ] },
      ruben: { en: [0.2, 0, -0.1], mira: 'der', pose: 'ofrecer', expresion: 'llorando', objeto: 'saco', mano: 'der',
        acciones: [
          { t: 'p196', objeto: null, pose: 'abajo' },
          { t: 'p201', expresion: 'dolor', tiembla: true, dur: 0.6 },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'ruben', ancla: 'manoDer', t: 'p196', n: 14 },
      { tipo: 'estrellas', sobre: 'ruben', t: 'p201' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p194', 'p198');
      piezas.saco.visible = true; piezas.saco.scale.setScalar(1 + 0.7 * k);
      piezas.botin.visible = true; piezas.botin.scale.setScalar(1 + 0.9 * k);
    } },

  // 24 · p203–p211 · el remate: el prof sobre la montaña de dinero, lluvia de monedas, ráfaga a su cara
  { plato: 'aula', luz: 'amanecer', de: 'p203',
    camara: [
      { pos: [0.9, 1.9, 1.0], mira: [1.4, 1.6, -2.4], focal: 30, empuje: 0.05 },
      { t: 'p209', a: 'prof', alto: 1.9, apunta: 0.82, mov: 'rafaga', dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      prof: { en: [1.1, 0.5, -1.9], mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'billete', mano: 'izq',
        habla: ['p203', 'p211f'],
        acciones: [
          { t: 'p205', expresion: 'risa', pose: 'jarras' },
          { t: 'p209', expresion: 'risa', pose: 'celebrar', salta: 0.15 },
        ] },
    },
    efectos: [
      ...[['p203', 1.3], ['p203+0.2', 2.6], ['p203+0.45', 0.6], ['p203+0.7', 2.0], ['p203+0.95', 1.0],
          ['p203+1.2', 2.8], ['p203+1.45', 1.6], ['p203+1.7', 0.8], ['p203+1.9', 2.3], ['p203+2.1', 1.2]]
        .map(([t, x], i) => ({ tipo: 'monedas', en: [x, 2.7, -1.8], t, n: 16, semilla: i + 1 })),
      { tipo: 'brillos', sobre: 'prof', t: 'p209' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p203', 'p205');
      piezas.saco.visible = true; piezas.saco.scale.setScalar(1.5 + 0.4 * k);
      piezas.botin.visible = true; piezas.botin.scale.setScalar(1.9 + 1.0 * k);
    } },
];
