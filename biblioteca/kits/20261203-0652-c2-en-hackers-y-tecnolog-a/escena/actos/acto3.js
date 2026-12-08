// Acto 3 (planos 12–15, p89–p120): el espía revienta ordenadores militares en Hannover y Cliff ve cómo el rastreo muere.
import { rampa, entre, pulso } from '../ayudas.js';

// la noche del laboratorio: más oscura que el preajuste, con los charcos de las pantallas y el flexo
const NOCHE = { base: 'noche', sol: { fuerza: 0.35 }, ambiente: { cielo: [0.07, 0.09, 0.26], suelo: [0.06, 0.06, 0.18] }, tarjeta: { dir: 0.3, amb: 1.3 }, puntuales: 1.1, grado: { exposicion: 0.72, contraste: 1.12, vineta: 0.34 } };

export default [
  // 12 · p89 · «The stranger is breaking into military computers,»
  {
    plato: 'guarida', de: 'p89', transicion: 'fundido',
    camara: [
      { a: ['espia', 'pantalla_hess'], plano: 'medio', lado: 20, focal: 40, desplaza: [0, 0.1], empuje: 0.05 },
      { t: 'p93', a: ['espia', 'pantalla_hess'], alto: 1.6, lado: 14, focal: 40, desplaza: [0.04, 0.1], mov: 'suave', dur: 0.7, empuje: 0.05 },
    ],
    actores: {
      espia: {
        en: 'escritorio', mira: 'der', pose: 'teclear', expresion: 'codicia', habla: false,
        acciones: [
          { t: 'p91', expresion: 'pillo' },
          { t: 'p93', expresion: 'codicia', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: [-0.05, 0.85, -1.5], t: 'p92', dur: 0.8, escala: 0.8 },
      { tipo: 'brillos', en: 'pantalla', t: 'p94', dur: 0.8 },
    ],
  },

  // 13 · p96 · «…hunting for words like nuclear.»
  {
    plato: 'guarida', de: 'p96',
    camara: [
      { a: ['espia', 'pantalla_hess'], plano: 'medio', lado: 14, focal: 40, desplaza: [0, 0.08], empuje: 0.05 },
      { t: 'p98', a: 'pantalla_hess', plano: 'detalle', lado: 14, focal: 40, desplaza: [0.08, 0.05], mov: 'rafaga', dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      espia: {
        en: 'escritorio', mira: 'der', pose: 'sostener', objeto: 'lupa', expresion: 'sospecha', habla: false,
        acciones: [
          { t: 'p99', expresion: 'codicia', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'pantalla', t: 'p99', dur: 1.0, escala: 1.4 },
    ],
    alFotograma(tl, { t, piezas }) {
      const m = piezas.pantalla_hess; if (!m) return;
      const P = m.userData.partes;
      const nuclear = t >= window.__corto.tiempo('p99');
      P.ejercito.visible = !nuclear;
      P.nuclear.visible = nuclear;
      // la lupa lo agranda: la pantalla de búsqueda late al decir «nuclear»
      if (nuclear) P.nuclear.scale.setScalar(1 + 0.12 * pulso(t, 'p99', 'p100+0.4'));
    },
  },

  // 14 · p101 · «But every trace dies, because he never stays long enough.»
  {
    plato: 'lab', de: 'p101', luz: NOCHE, transicion: 'fundido',
    camara: [
      { pos: [1.5, 1.35, 0.4], mira: [3.0, 1.1, -3.2], focal: 35, empuje: 0.04 },
      { t: 'p105', a: 'monitor_rastreo', plano: 'detalle', lado: 8, focal: 40, mov: 'rafaga', dur: 0.4, empuje: 0.05 },
      { t: 'p108', pos: [1.2, 1.3, -0.4], mira: [2.8, 1.2, -3.0], focal: 38, mov: 'suave', dur: 0.8, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p103', fuerza: 1.4 }],
    actores: {
      cliff: {
        en: [2.3, 0, -2.5], mira: 'der', pose: 'pensar', expresion: 'pensativo', habla: false,
        acciones: [
          { t: 'p102', pose: 'abrir', expresion: 'dolor' },
          { t: 'p103', pose: 'jarras', expresion: 'enfado', bote: true },
          { t: 'p108', pose: 'encoger', expresion: 'nervioso' },
        ],
      },
    },
    efectos: [
      { tipo: 'chispas', en: 'corte_rastreo', t: 'p103', dur: 1.0, escala: 1.9 },
      { tipo: 'enfado', junto: 'cliff', t: 'p103', dir: 1 },
      { tipo: 'sudor', sobre: 'cliff', t: 'p108', hasta: 'p111' },
    ],
    alFotograma(tl, { t, piezas }) {
      const c = piezas.cable_rastreo; if (!c) return;
      if (t < window.__corto.tiempo('p103')) return;               // hasta aquí la línea corre entera, con su pulso
      // se corta en el extremo y la línea se va apagando hacia atrás
      const k = 0.9 - 0.4 * rampa(t, 'p104', 'p110');
      c.userData.hasta(k, t);
    },
  },

  // 15 · p111 · «So how do you keep a spy on the line?»
  {
    plato: 'lab', de: 'p111', luz: NOCHE,
    camara: [
      { a: 'cliff', alto: 1.7, lado: -6, balanceo: 5, focal: 40, desplaza: [0.06, 0.07], empuje: 0.08 },
    ],
    actores: {
      cliff: {
        en: [2.3, 0, -2.5], mira: 'der', pose: 'pensar', expresion: 'pensativo', habla: false,
        acciones: [
          { t: 'p115', pose: 'rascar' },
          { t: 'p117', expresion: 'sospecha' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'cliff', t: 'p111', hasta: 'p116' },
    ],
    alFotograma(tl, { t, piezas }) {
      const c = piezas.cable_rastreo; if (c) c.userData.hasta(0.35, t);
    },
  },
];
