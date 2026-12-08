// Acto 3 · P13-P17 (palabras 114-151): la pregunta y el primer mecanismo (isla, olas, arena, nieve). Todo de noche.
import { rampa, suave, T } from '../ayudas.js';

const frac = (x) => ((x % 1) + 1) % 1;

export default [
  // P13 · «But wait, how do you pave the open sea?» · espigón de noche: primer plano del rey y ráfaga atrás al mar vacío
  {
    plato: 'espigon', de: 'p122', luz: 'noche', transicion: 'fundido',
    camara: [
      { a: 'rey', plano: 'primer', lado: 18, altura: -2, apunta: 0.85, focal: 50, desplaza: [0, 0.1], empuje: 0.05 },
      { t: 'p126', a: 'rey', plano: 'gran_general', lado: 78, altura: 12, apunta: 0.5, focal: 28, mov: 'suave', dur: 0.9, empuje: 0.02 },
    ],
    actores: {
      rey: {
        en: 'rey_calzada', mira: 'izq', pose: 'pensar', expresion: 'pensativo', cara: [0.9, 0.15],
        acciones: [
          { t: 'p126', pose: 'jarras', expresion: 'sospecha', cara: [1, 0.05] },
          { t: 'p128', expresion: 'sospecha', pose: 'abajo' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'rey', t: 'p123' },
      { tipo: 'onda', en: [5, 0.05, -14], t: 'p127', escala: 1.4 },
    ],
  },

  // P14 · «You see, it isn't open sea.» · la cámara cae de la superficie al fondo y se ve la barra sumergida
  {
    plato: 'arena', de: 'p130', transicion: 'fundido',
    camara: [
      { pos: [7, 3.2, 21], mira: [4, -0.4, -3], focal: 30, empuje: 0.02 },
      { t: 'p131', pos: [1.5, -2.6, 13], mira: [0.5, -2.6, -2], focal: 30, mov: 'suave', dur: 1.5, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: 'cresta', t: 'p133', dur: 1.4, escala: 1.4 },
    ],
  },

  // P15 · «The island blocks the waves…» · las olas llegan por la derecha y rompen contra la isla; detrás, calma
  {
    plato: 'arena', de: 'p136',
    camara: [
      { pos: [12, 1.8, 25], mira: [11, 0.6, -6], focal: 24, empuje: 0.03 },
      { t: 'p139', pos: [15, 1.5, 22], mira: [13, 0.5, -6], focal: 24, mov: 'suave', dur: 1.6, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'onda', en: [15.5, 0.08, -4], t: 'p138', escala: 1.8 },
      { tipo: 'salpicadura', en: [15.2, 0.1, -3.5], t: 'p138+0.1', escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      // las olas chocan contra la isla justo en «blocks» (p131) y el resto va más despacio
      const olas = piezas.olas?.userData?.partes;
      if (!olas) return;
      const P = 2.4, t0 = T('p138');
      for (let i = 0; i < 6; i++) {
        const u = frac((t - t0) / P + 1 + i / 6);
        const s = (24 - 17 * u) / 24;
        const alto = Math.min(1, u / 0.08) * Math.min(1, (1 - u) / 0.14);
        olas['arco' + i].scale.set(s, Math.max(0.001, alto * 2.2), s);
      }
    },
  },

  // P16 · «…and for thousands of years, sand has piled up in its calm shadow.» · la barra crece bajo el agua
  {
    plato: 'arena', de: 'p141',
    camara: [
      { pos: [-1, -2.0, 13], mira: [0.5, -2.5, -2], focal: 28, empuje: 0.03 },
      { t: 'p150', pos: [4, -1.2, 7], mira: [4.5, -4.5, -2], focal: 36, dur: 0.35, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [1.5, -1.6, 0.2], t: 'p142', dur: 2.5, escala: 0.8, color: '#f0cf8a' },
      { tipo: 'polvo', en: [-2.5, -2.2, 0.2], t: 'p145', dur: 2.5, escala: 0.8, color: '#f0cf8a' },
      { tipo: 'polvo', en: [3.5, -3.6, 0.2], t: 'p149', dur: 2.5, escala: 0.8, color: '#f0cf8a' },
      { tipo: 'brillos', en: [4, -4.4, 0.4], t: 'p148', dur: 1.8, escala: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = 0.3 + 0.7 * suave(t, 'p141', 'p153');
      piezas.barra.scale.set(1, k, 0.35 + 0.65 * k);
    },
  },

  // P17 · «…like snow behind a fence.» · el ventisquero crece contra la valla
  {
    plato: 'nieve', de: 'p154',
    camara: [
      { a: [0, 0.6, -2.2], alto: 4.5, lado: 68, altura: 5, focal: 35, desplaza: [0, 0.12], empuje: 0.04 },
      { t: 'p157', a: [0, 0.7, -2.2], alto: 3.4, lado: 55, altura: 4, focal: 38, mov: 'suave', dur: 1.2, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [0.5, 1.0, -2.6], t: 'p155', dur: 1.6, escala: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = 0.12 + 0.88 * suave(t, 'p154', 'p158f');
      piezas.ventisquero.scale.set(1, k, 0.35 + 0.65 * k);
    },
  },
];
