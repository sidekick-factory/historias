// Acto 4 · P18-P23 (palabras 152-213): la cresta oculta, el puente que el mar ya había empezado, la caída de Tiro y el remate.
// Platós: arena (noche) · ciudad (día) · hoy (amanecer).
import { rampa, suave, pulso } from '../ayudas.js';

export default [
  // P18 · «A few feet underwater, there's a hidden ridge…» · la cresta bajo la línea del agua
  {
    plato: 'arena', de: 'p160', luz: 'noche',
    camara: [
      { pos: [0.4, -0.9, 6.4], mira: [0.4, -1.2, -2], focal: 40, empuje: 0.03 },
      { t: 'p166', pos: [0.6, -1.0, 3.9], mira: [0.8, -1.25, -2], focal: 40, dur: 0.5, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-1.2, -1.2, -1.2], t: 'p163', dur: 1.2 },
      { tipo: 'brillos', en: [1.8, -1.2, -1.2], t: 'p166', dur: 1.4 },
    ],
  },

  // P19 · «…of sand pointing at the city.» · travelling a lo largo de la barra hasta el castillo
  {
    plato: 'arena', de: 'p168', luz: 'noche',
    camara: [
      { pos: [-15, 1.4, 7], mira: [-6, -0.6, -2], focal: 30 },
      { t: 'p168', pos: [-3.5, 0.3, 5.5], mira: [9.5, 0.4, -6], focal: 30, mov: 'lineal', dur: 2.2, empuje: 0 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [-4, -1.2, -2], t: 'p169', dur: 1.0 },
      { tipo: 'brillos', en: [2.5, -1.2, -2], t: 'p172', dur: 1.0 },
      { tipo: 'brillos', en: 'isla_marca', t: 'p175', dur: 1.5, escala: 1.6 },
    ],
  },

  // P20 · «He isn't fighting the sea. He's finishing a bridge the sea already started.»
  {
    plato: 'arena', de: 'p177', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [-2.2, 1.5, 4.2], mira: [1.0, 0.6, -2], focal: 36, empuje: 0.03 },
      { t: 'p183', pos: [-0.4, -0.3, 4.8], mira: [1.0, -0.1, -2], focal: 36, empuje: 0.04 },
    ],
    actores: {
      rey: { en: 'rey_arena', mira: 'der', pose: 'jarras', expresion: 'serio',
        acciones: [
          { t: 'p183', expresion: 'orgulloso', mira: 'der' },
          { t: 'p185+0.15', expresion: 'sorpresa' },
          { t: 'p190', expresion: 'orgulloso', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'salpicadura', en: [2.05, 0, -2], t: 'p185+0.35', escala: 0.8 },
      { tipo: 'polvo', en: [2.05, -0.5, -1.4], t: 'p185+0.4' },
      { tipo: 'brillos', sobre: 'rey', t: 'p190', dur: 1.2 },
    ],
    alFotograma(t, { t: ta, piezas }) {
      piezas.piedras.visible = true;
      // el último sillar cae desde arriba hasta su marca
      const c = rampa(ta, 'p184+0.3', 'p185+0.35');
      const s = piezas.sillar_final;
      s.visible = c > 0;
      s.position.y = -0.74 + 4.2 * (1 - c * c);
    },
  },

  // P21 · «Seven months later, his rams reach the walls, and the city falls.»
  {
    plato: 'ciudad', de: 'p193', luz: 'dia', transicion: 'destello',
    camara: [
      { pos: [-0.6, 1.0, 8.8], mira: [4.5, 1.6, -9], focal: 26, empuje: 0.03 },
      { t: 'p201', pos: [0, 1.2, 7.8], mira: [4.5, 2.2, -9], focal: 27, empuje: 0.04 },
    ],
    sacudidas: [{ t: 'p202', fuerza: 1.8 }],
    actores: {
      rey: { en: [-0.2, 0.55, 2.6], mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p201', pose: 'celebrar', expresion: 'orgulloso' }, { t: 'p204', expresion: 'contento', salta: 0.3 }] },
      capitan: { en: [1.0, 0.55, 0.8], mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [{ t: 'p202', pose: 'celebrar', expresion: 'contento', salta: 0.3 }] },
      tirio1: { en: [3.2, 5.99, -13], mira: 'der', pose: 'abajo', expresion: 'nervioso', visible: false,
        acciones: [{ t: 'p202+0.2', visible: true, expresion: 'miedo', anda: [10, 5.99, -13.5], vel: 3.2 }] },
      tirio2: { en: [5.6, 5.99, -12], mira: 'izq', pose: 'abajo', expresion: 'nervioso', visible: false,
        acciones: [{ t: 'p202+0.3', visible: true, expresion: 'grito', anda: [-2, 5.99, -13], vel: 3.2 }] },
    },
    efectos: [
      { tipo: 'polvo', en: [4.4, 0.6, -6.3], t: 'p198+0.1', escala: 3 },
      { tipo: 'polvo', en: [4.4, 0.6, -6.3], t: 'p200+0.1', escala: 3.5 },
      { tipo: 'explosion', en: [4, 1.6, -7.4], t: 'p202', escala: 4.5 },
      { tipo: 'polvo', en: [4, 0.8, -7.4], t: 'p202+0.2', escala: 7, dur: 2.2 },
      { tipo: 'polvo', en: [2.2, 0.7, -7.4], t: 'p203', escala: 4 },
      { tipo: 'polvo', en: [5.9, 0.7, -7.4], t: 'p203', escala: 4 },
      { tipo: 'exclamacion', sobre: 'capitan', t: 'p201' },
    ],
    alFotograma(t, { t: ta, piezas }) {
      // el ariete avanza por la calzada hasta el lienzo (x ≈ 4) y golpea en p184 y p186
      const k = suave(ta, 'p193', 'p198');
      const a = piezas.ariete;
      a.position.set(2.8 + 1.6 * k, 0.55, 0.6 - 5.8 * k);
      const golpe = (p) => Math.max(0, pulso(ta, p, p + '+0.5'));
      const sw = 0.12 + 0.55 * Math.max(golpe('p198'), golpe('p200'), golpe('p201'));
      a.userData.partes.tronco.rotation.x = sw;
      // la brecha se derrumba en p188
      const c = suave(ta, 'p202', 'p202+0.8');
      const b = piezas.brecha;
      b.scale.y = 1 - 0.78 * c;
      b.rotation.x = 0.12 * c;
      const e = piezas.escombros;
      e.visible = c > 0.05;
      e.scale.setScalar(0.2 + 0.8 * c);
    },
  },

  // P22 · «And the sand never stopped piling up.» · la arena sube sobre la calzada vieja
  {
    plato: 'hoy', de: 'p206', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: [0.6, 0.4, -12], alto: 4.6, lado: 8, altura: 9, focal: 40, empuje: 0.02 },
      { t: 'p210', a: [0.6, 0.6, -12], alto: 6.5, lado: 8, altura: 26, focal: 40, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-1, 0.3, -12], t: 'p206+0.1', dur: 1.5, escala: 0.6 },
      { tipo: 'polvo', en: [1.5, 0.3, -11], t: 'p208', dur: 1.5, escala: 0.6 },
      { tipo: 'brillos', en: [0, 0.6, -12], t: 'p209', dur: 1.5 },
      { tipo: 'polvo', en: [0, 0.3, -13], t: 'p211', dur: 1.5, escala: 0.8 },
    ],
    alFotograma(t, { t: ta, piezas }) {
      piezas.nivel_arena.position.y = 0.55 * suave(ta, 'p206', 'p212f');
    },
  },

  // P23 · «Today, the city that asked if he could beat the sea god isn't even an island.»
  {
    plato: 'hoy', de: 'p213', luz: 'amanecer', transicion: 'corte',
    camara: [
      { pos: [-5, 13, 25], mira: [0, 1.5, -45], focal: 22, empuje: 0.01 },
      { t: 'p221', pos: [-3.2, 1.7, 3.5], mira: [0.2, 1, -8], focal: 30, mov: 'suave', dur: 1.2, empuje: 0.02 },
      { t: 'p228', a: 'tirio2', alto: 3.3, lado: -8, altura: 2, focal: 45, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      tirio2: { en: [0.6, 0, -6.2], mira: 'der', pose: 'abajo', expresion: 'risa',
        acciones: [
          { t: 'p213', anda: [0.6, 0, -3], vel: 1.4 },
          { t: 'p226+0.2', pose: 'abajo', expresion: 'neutro', cara: [0.2, -0.9] },
          { t: 'p228', expresion: 'sorpresa', pose: 'encoger', bote: true, cara: [0.1, -0.9] },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'tirio2', t: 'p228' },
    ],
  },
];
