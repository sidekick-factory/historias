// acto4 — planos 18 a 22 (palabras 137 a 186): el solsticio, el sello DEC 25 y el desfase del calendario.
import foro from '../platos/foro.js';
import { rampa, suave, pulso } from '../ayudas.js';

const CAS = (piezas) => piezas.calendario?.userData?.partes || {};

export default [
  // 18 · prado: el sol baja tras la colina, se queda quieto, vuelve a subir
  {
    plato: 'prado', de: 'p147', a: 'p163',
    luz: { de: 'atardecer', a: 'amanecer', desde: 'p153', hasta: 'p160f' },
    camara: [
      { pos: [0, 2.0, -9], mira: [0, 7.4, -20], focal: 28, empuje: 0.03 },
      { t: 'p157', pos: [0, 2.0, -9.5], mira: [0, 7.4, -20], focal: 28, empuje: 0.05, mov: 'suave', dur: 0.8 },
      { t: 'p160', pos: [0, 1.8, -8], mira: [0, 8.2, -20], focal: 26, empuje: 0.04, mov: 'rafaga', dur: 0.6 },
    ],
    actores: {
      sol: {
        en: [0, 7.5, -20.5], escala: 4.8, mira: 'der', pose: 'abajo', expresion: 'triste', cara: [0, 0],
        acciones: [
          { t: 'p147', anda: [0, 4.2, -20.5], dur: 1.9 },
          { t: 'p155', expresion: 'triste', pose: 'abajo' },
          { t: 'p157', expresion: 'sorpresa' },
          { t: 'p160', anda: [0, 7.6, -20.5], dur: 0.9, pose: 'arriba', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'sol', t: 'p155', hasta: 'p157' },
      { tipo: 'brillos', sobre: 'sol', t: 'p160', dur: 1.4, escala: 3 },
    ],
  },

  // 19 · foro: el sol quieto sobre el templo; vec y sen miran arriba
  {
    plato: 'foro', de: 'p163', transicion: 'fundido',
    luz: foro.luces.dia,
    camara: [
      { pos: [0, 0.5, 3.6], mira: [0.3, 5.8, -9], focal: 30, empuje: 0.03 },
      { t: 'p169', pos: [0.1, 0.45, 3.2], mira: [0.2, 7.0, -12], focal: 28, mov: 'suave', dur: 1.4, empuje: 0.03 },
    ],
    actores: {
      sol: { en: [3, 20, -45], escala: 7, mira: 'der', pose: 'abajo', expresion: 'neutro' },
      vec: { en: [0.55, 0, 0], mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: null, cara: [0.4, 1],
        acciones: [{ t: 'p164', expresion: 'sorpresa', pose: 'senalar' }, { t: 'p170', expresion: 'sorpresa', pose: 'abajo' }] },
      sen: { en: [-0.55, 0, 0], mira: 'der', pose: 'abajo', expresion: 'neutro', cara: [0.4, 1],
        acciones: [{ t: 'p165', expresion: 'sorpresa' }, { t: 'p167', pose: 'arriba' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'vec', t: 'p164' },
      { tipo: 'sudor', sobre: 'sen', t: 'p167', hasta: 'p169' },
      { tipo: 'brillos', sobre: 'sol', t: 'p169', dur: 2.2, escala: 4 },
    ],
  },

  // 20 · scriptorio: detalle del sello DEC 25
  {
    plato: 'scriptorio', de: 'p172', transicion: 'fundido',
    camara: [
      { pos: [0.55, 1.65, -1.2], mira: [0.54, 1.62, -3.13], focal: 50, empuje: 0.06 },
    ],
    sacudidas: [{ t: 'p176', fuerza: 1.2 }],
    efectos: [
      { tipo: 'brillos', en: [0.54, 1.62, -3.0], t: 'p176', dur: 1.6, escala: 0.6 },
    ],
    alFotograma(_, { t, piezas }) {
      const c = CAS(piezas);
      if (c.casilla_dic21) c.casilla_dic21.visible = false;
      if (c.casilla_dic25) {
        // el sello cae de golpe en «December» (p164): grande y rápido, asienta con un bote
        const k = rampa(t, 'p175', 'p176');
        const s = 1 + 0.7 * (1 - k) + 0.12 * pulso(t, 'p176', 'p177');
        c.casilla_dic25.scale.setScalar(s);
        c.casilla_dic25.visible = rampa(t, 'p174', 'p175') > 0;
      }
    },
  },

  // 21 · scriptorio: medio de vec con el reloj que corre
  {
    plato: 'scriptorio', de: 'p178',
    camara: [
      { pos: [0.9, 1.5, 0.6], mira: [1.4, 1.3, -2.0], focal: 35, balanceo: -5, empuje: 0.04 },
      { t: 'p185', pos: [0.95, 1.5, 0.3], mira: [1.45, 1.35, -2.0], focal: 35, balanceo: 5, mov: 'suave', dur: 1.8, empuje: 0.04 },
    ],
    actores: {
      vec: { en: [1.35, 0, -1.2], mira: 'izq', pose: 'abajo', expresion: 'neutro', objeto: null, cara: [0.5, 0.6],
        acciones: [
          { t: 'p181', expresion: 'pensativo' },
          { t: 'p185', expresion: 'nervioso', pose: 'taparse', tiembla: true, dur: 0.5 },
          { t: 'p190', expresion: 'miedo' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'vec', t: 'p185' },
      { tipo: 'sudor', sobre: 'vec', t: 'p186', hasta: 'p192f' },
    ],
    alFotograma(_, { piezas }) {
      const c = CAS(piezas);
      if (c.casilla_dic21) c.casilla_dic21.visible = false;
      if (c.casilla_dic25) c.casilla_dic25.visible = false;
    },
  },

  // 22 · scriptorio: DEC 25 se desliza hacia DEC 21
  {
    plato: 'scriptorio', de: 'p194', a: 'p208',
    camara: [
      { pos: [1.2, 1.6, 0.4], mira: [1.2, 1.6, -3.0], focal: 36, empuje: 0.05 },
      { t: 'p205', pos: [1.15, 1.6, 0.1], mira: [1.15, 1.6, -3.0], focal: 36, mov: 'rafaga', dur: 0.5, empuje: 0.04 },
    ],
    actores: {
      vec: { en: [1.5, 0, -1.9], mira: 'izq', pose: 'senalar', expresion: 'serio', objeto: null, cara: [0.6, 0.4],
        acciones: [{ t: 'p197', expresion: 'pensativo' }, { t: 'p205', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.54, 1.7, -3.0], t: 'p197', dur: 3.2, escala: 0.5 },
      { tipo: 'brillos', en: [0.54, 1.79, -3.0], t: 'p205', dur: 1.2, escala: 0.6 },
    ],
    alFotograma(_, { t, piezas }) {
      const c = CAS(piezas);
      if (c.casilla_dic21) { c.casilla_dic21.visible = rampa(t, 'p194', 'p195') > 0; }
      if (c.casilla_dic25) {
        const k = suave(t, 'p197', 'p205');
        c.casilla_dic25.position.y += 0.18 * k;   // sube hacia DEC 21
        c.casilla_dic25.position.z -= 0.015 * k;   // y se mete justo detrás
      }
    },
  },
];
