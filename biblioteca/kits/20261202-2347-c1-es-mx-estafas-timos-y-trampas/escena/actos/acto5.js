// acto5 · planos 19-22 (palabras 168-205): el candado, la apertura, el botón y la moneda, los hermanos (planos.md).
import { T, suave, rampa } from '../ayudas.js';

export default [
  // 19 · «La pelea era la prueba, y el juicio, el candado perfecto.»
  { plato: 'salon', de: 'p168', luz: 'noche', transicion: 'destello', multitudes: [],
    camara: [
      { a: ['sobrino1', 'caja'], plano: 'entero', lado: 10, empuje: 0.04 },
      { t: 'p176', a: 'caja', plano: 'medio', lado: 6 },
    ],
    actores: {
      ella: { en: [-0.45, 0, -1.7], mira: 'izq', pose: 'jarras', expresion: 'enfado' },
      sobrino1: { en: [-1.6, 0, -1.4], mira: 'der', pose: 'senalar', expresion: 'enfado', acciones: [{ t: 'p170', bote: true }] },
      sobrino2: { en: [-2.6, 0, -1.1], mira: 'der', pose: 'senalar', expresion: 'grito' },
      banquero: { en: [2.1, 0, -0.9], mira: 'izq', expresion: 'pensativo', acciones: [{ t: 'p172', expresion: 'contento', bote: true }] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'banquero', t: 'p172' },
      { tipo: 'destello', en: [0.66, 0.9, -1.2], t: 'p177' },
    ],
    alFotograma(_, { t, piezas }) {
      const c = piezas.caja.userData.partes.candado;
      if (!c || t < T('p177')) return;
      const k = rampa(t, 'p177', 'p177+0.25');
      c.visible = true;
      c.scale.setScalar(Math.max(0.01, k * (1 + 0.25 * Math.sin(k * Math.PI))));
    } },

  // 20 · «Hasta que los acreedores logran que un juez la abra.»
  { plato: 'salon', de: 'p179', luz: 'amanecer', transicion: 'fundido', multitudes: ['acreedores'],
    camara: [{ a: 'caja', plano: 'conjunto', lado: 25, empuje: 0.06 }],
    actores: {
      juez: { en: 'juez', mira: 'izq', pose: 'jarras', expresion: 'serio', acciones: [{ t: 'p186', pose: 'senalar', expresion: 'enfado' }] },
      cerrajero: { en: [1.15, 0, -1.25], mira: 'izq', agachado: true, objeto: 'martillo', pose: 'arriba', expresion: 'serio',
                   acciones: [{ t: 'p187', pose: 'abajo', tiembla: true, dur: 0.6 }] },
      ella: { en: [-0.9, 0, -1.6], mira: 'der', expresion: 'nervioso' },
    },
    efectos: [
      { tipo: 'chispas', en: [0.95, 0.85, -1.6], t: 'p187' },
      { tipo: 'enfado', junto: 'juez', t: 'p186', dir: -1 },
    ] },

  // 21 · «Adentro hay un botón y una moneda.»
  { plato: 'salon', de: 'p189', luz: 'amanecer', multitudes: [],
    camara: [{ pos: [0.66, 0.9, -0.6], mira: [0.62, 0.22, -1.95], focal: 40, empuje: 0.08 }],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [0.43, 0.3, -1.98], t: 'p192', n: 5, escala: 0.4 },
      { tipo: 'brillos', en: [0.8, 0.3, -2.0], t: 'p195', n: 5, escala: 0.4 },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.caja.userData.partes;
      p.puerta.rotation.y = -1.92 * suave(t, 'p189', 'p190f');
    } },

  // 22 · «¿Y los sobrinos que la demandaban? Eran sus propios hermanos.»
  { plato: 'salon', de: 'p196', luz: 'amanecer', multitudes: [],
    camara: [
      { a: ['sobrino1', 'sobrino2'], plano: 'medio', lado: -10, empuje: 0.05 },
      { t: 'p202', a: ['sobrino1', 'ella', 'sobrino2'], plano: 'americano', lado: -6, empuje: 0.05 },
    ],
    actores: {
      sobrino1: { en: [-1.5, 0, -1.3], mira: 'izq', expresion: 'nervioso', acciones: [{ t: 'p202', expresion: 'guino', pose: 'abrir', bote: true }] },
      sobrino2: { en: [-3.1, 0, -1.1], mira: 'der', expresion: 'nervioso', acciones: [{ t: 'p202', expresion: 'guino', pose: 'abrir', bote: true }] },
      ella: { en: [-0.3, 0, -1.5], mira: 'izq', expresion: 'pillo',
              acciones: [{ t: 'p200', anda: [-2.3, 0, -1.2], dur: 0.6 }, { t: 'p202', expresion: 'guino', pose: 'abrir', bote: true }] },
      banquero: { en: [0.9, 0, -0.4], mira: 'izq', expresion: 'sorpresa', acciones: [{ t: 'p204', cae: 'atras', expresion: 'mareado' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'sobrino1', t: 'p196', hasta: 'p201' },
      { tipo: 'sudor', sobre: 'sobrino2', t: 'p197', hasta: 'p201' },
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p202' },
      { tipo: 'estrellas', sobre: 'banquero', t: 'p205' },
    ] },
];
