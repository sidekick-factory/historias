// acto4 (el mecanismo): planos 16 a 19, p132–p174. Del plan: «Because the Japanese are listening ... AF is short of water.»
import { T, rampa } from '../ayudas.js';

export default [
  // 16 · p132–p145 · sala de radio del buque, de noche: el almirante japonés escucha y toma nota; ráfaga al rack.
  {
    plato: 'buque', de: 'p132', transicion: 'fundido',
    camara: [
      { a: 'japones', plano: 'medio', lado: -10, empuje: 0.05 },
      { t: 'p140', a: 'rack', plano: 'medio', lado: -10, empuje: 0.05 },
    ],
    actores: {
      japones: {
        en: 'japones', mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [
          { t: 'p134', expresion: 'sospecha', cara: [0.7, 0.1] },
          { t: 'p137', expresion: 'serio', cara: [0.2, -0.3] },
          { t: 'p139', pose: 'teclear', expresion: 'pillo', cara: [0, -0.4] },
        ],
      },
    },
    efectos: [
      { tipo: 'notas', en: [1.7, 1.9, -1.8], t: 'p140', dur: 1.6 },
      { tipo: 'brillos', en: [2.0, 1.2, -2.0], t: 'p141', dur: 1.0 },
    ],
  },

  // 17 · p146–p162 · el parque: ana susurra a luis; luis, boquiabierto, corre a contárselo a pepe (corte de cámara en p156).
  {
    plato: 'parque', de: 'p146', transicion: 'corte',
    camara: [
      { a: ['ana', 'luis'], plano: 'americano', lado: 12, empuje: 0.06 },
      { t: 'p156', a: 'luis', plano: 'conjunto', lado: -14, mov: 'corte', sigue: true, empuje: 0 },
      { t: 'p159', a: ['luis', 'pepe'], plano: 'entero', lado: -10, mov: 'suave', dur: 0.6, empuje: 0.03 },
    ],
    actores: {
      ana: {
        en: 'ana', mira: 'der', pose: 'llamar', expresion: 'pillo',
        acciones: [{ t: 'p155', expresion: 'risa', pose: 'jarras' }],
      },
      luis: {
        en: 'luis', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p150', expresion: 'sorpresa', pose: 'encoger', salta: 0.12 },
          { t: 'p156', mira: 'der', expresion: 'pillo', pose: 'abajo', anda: [3.6, 0, -1.2], dur: 1.05 },
          { t: 'p160', pose: 'llamar', expresion: 'contento' },
        ],
      },
      pepe: {
        en: 'pepe', mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p160', expresion: 'sorpresa', pose: 'encoger' }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'luis', t: 'p150', dur: 1.2 },
      { tipo: 'polvo', en: [-0.4, 0, 0.3], t: 'p156+0.1', dur: 0.8 },
      { tipo: 'exclamacion', sobre: 'pepe', t: 'p160+0.1', dur: 1.2 },
    ],
  },

  // 18 · p163–p169 · el buque por fuera: la antena transmite; ondas de radio hacia arriba.
  {
    plato: 'buque', de: 'p163', transicion: 'corte',
    camara: [
      { a: [0.2, 4.2, -3.4], alto: 10, lado: 40, altura: 4, focal: 28, empuje: 0.04 },
      { t: 'p167', a: [0.2, 6.8, -3.4], alto: 5, lado: 40, altura: 8, focal: 28, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'onda', en: [0.2, 7.6, -3.4], t: 'p165', dur: 1.2, escala: 0.9 },
      { tipo: 'onda', en: [0.2, 7.6, -3.4], t: 'p166+0.2', dur: 1.2, escala: 0.9 },
      { tipo: 'onda', en: [0.2, 7.6, -3.4], t: 'p168', dur: 1.2, escala: 0.9 },
    ],
  },

  // 19 · p170–p174 · el sótano: el papel cae en la bandeja del tubo; cripto lo lee y celebra.
  {
    plato: 'sotano', de: 'p170', transicion: 'destello',
    camara: [
      { a: 'bandeja', plano: 'detalle', lado: -14, altura: 12, empuje: 0.1 },
      { t: 'p173', pos: [2.0, 1.35, 2.0], mira: [1.65, 1.2, -0.8], focal: 35, empuje: 0.05 },
    ],
    actores: {
      cripto: {
        en: [1.5, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [
          { t: 'p171', expresion: 'contento', pose: 'senalar' },
          { t: 'p172', expresion: 'risa', pose: 'celebrar', salta: 0.2 },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [2.1, 1.1, -1.85], t: 'p170', dur: 1.8 },
      { tipo: 'estrellas', sobre: 'cripto', t: 'p172', dur: 1.0, n: 6 },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.papel_agua;
      if (!p) return;
      const k = rampa(t, 'p170', 'p170+0.3');
      p.visible = t >= T('p170');
      p.position.y += (1 - k) * 0.5;
    },
  },
];
