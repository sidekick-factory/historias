// acto2 — planos 7 a 11 (palabras 50 a 92): la burla se contesta con matemáticas.
import { T, rampa, pulso, suave } from '../ayudas.js';

// Posición en el mundo de la casilla MAR 25 del calendario (calendario en [-0.3, 2.1, -3.19]).
const MAR25 = [-0.467, 2.17, -3.0];
// La hoja «DEC 25» (hoja9) cuelga bajo el calendario.
const DEC25 = [0.62, 1.1, -3.0];

// Posición de vec y sen en el scriptorio (vec junto a la mesa, de cara al calendario).
const VEC_ESC = [0.45, 0, -2.2];

export default [
  // ───────── P7 · calle · «The neighbor shrugs. "Nobody stole anything. We did the math."»
  {
    plato: 'calle', de: 'p52',
    camara: [
      { a: 'vec', plano: 'medio', lado: -8, focal: 50, empuje: 0.05 },
      { t: 'p58', a: 'vec', plano: 'medio', lado: -4, focal: 42, desplaza: [0, -0.08], dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      sen: { en: 'sen', mira: 'der', expresion: 'pillo', pose: 'abajo',
             acciones: [{ t: 'p58', expresion: 'sorpresa' }] },
      vec: { en: 'vec', mira: 'izq', pose: 'abajo', expresion: 'neutro', habla: ['p55', 'p61f'],
             acciones: [
               { t: 'p54', pose: 'encoger', expresion: 'pillo' },
               { t: 'p58', pose: 'senalar', expresion: 'contento' },
             ] },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'vec', t: 'p58', hasta: 'p61f' },
    ],
  },

  // ───────── P8 · scriptorio · «Early Christians like Tertullian said Jesus died on March twenty-fifth»
  {
    plato: 'scriptorio', de: 'p63', transicion: 'fundido',
    camara: [
      { pos: [-0.3, 1.9, 0.9], mira: [-0.3, 2.0, -3.19], focal: 35, empuje: 0.06 },
      { t: 'p68', pos: [-0.1, 1.6, 1.8], mira: [-0.1, 1.8, -2.2], focal: 30, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      vec: { en: VEC_ESC, mira: 'izq', pose: 'abajo', expresion: 'neutro', visible: false,
             acciones: [
               { t: 'p68', visible: true, pose: 'senalar', expresion: 'serio' },
             ] },
    },
    efectos: [
      { tipo: 'brillos', en: MAR25, t: 'p73', hasta: 'p76', escala: 1.1 },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.calendario.userData.partes;
      p.casilla_dic21.visible = false;
      p.casilla_dic25.visible = false;
      p.hoja9.visible = false;
      p.hojas.visible = false;
      // la casilla MAR 25 late al decir «March»
      const k = pulso(t, 'p73', 'p74f');
      p.casilla_mar25.scale.setScalar(1 + 0.35 * k);
    },
  },

  // ───────── P9 · scriptorio · «Later writers added he was conceived that same day»
  {
    plato: 'scriptorio', de: 'p76',
    camara: [
      { pos: [-0.1, 1.6, 1.8], mira: [-0.1, 1.8, -2.2], focal: 30, empuje: 0.08 },
      { t: 'p81', pos: [0.0, 1.5, 1.0], mira: [0.0, 1.75, -2.2], focal: 32, dur: 0.4, empuje: 0.08 },
    ],
    actores: {
      vec: { en: VEC_ESC, mira: 'izq', pose: 'senalar', expresion: 'pensativo',
             acciones: [
               { t: 'p78', bote: true },
               { t: 'p81', pose: 'senalar', expresion: 'contento', bote: true },
             ] },
    },
    efectos: [
      { tipo: 'brillos', en: MAR25, t: 'p76+0.1', hasta: 'p78', escala: 1 },
      { tipo: 'brillos', en: MAR25, t: 'p81', hasta: 'p83', escala: 1.2 },
      { tipo: 'bombilla', sobre: 'vec', t: 'p81+0.1', hasta: 'p83' },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.calendario.userData.partes;
      p.casilla_dic21.visible = false;
      p.casilla_dic25.visible = false;
      p.hoja9.visible = false;
      p.hojas.visible = false;
      // la casilla late dos veces: muerte (p70) y concepción (p75)
      const k = Math.max(pulso(t, 'p76', 'p78'), pulso(t, 'p81', 'p83'));
      p.casilla_mar25.scale.setScalar(1.15 + 0.35 * k);
    },
  },

  // ───────── P10 · scriptorio · «Add nine months, and you land on December twenty-fifth»
  {
    plato: 'scriptorio', de: 'p86',
    camara: [
      { pos: [-1.3, 1.3, 0.6], mira: [-1.3, 1.0, -3.19], focal: 35, empuje: 0 },
      { t: 'p86', pos: [0.2, 1.3, 0.6], mira: [0.2, 1.0, -3.19], focal: 35, dur: 1.5, mov: 'lineal', empuje: 0 },
      { t: 'p93', pos: [0.55, 1.45, 0.4], mira: [0.55, 1.15, -3.0], focal: 32, dur: 0.4, empuje: 0.08 },
    ],
    actores: {
      vec: { en: [0.95, 0, -2.0], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
             acciones: [
               { t: 'p87', pose: 'abrir', expresion: 'pensativo' },
               { t: 'p93', pose: 'celebrar', expresion: 'contento', salta: 0.2 },
             ] },
    },
    efectos: [
      { tipo: 'brillos', en: DEC25, t: 'p93', hasta: 'p95', escala: 1.6 },
      { tipo: 'exclamacion', sobre: 'vec', t: 'p93+0.1' },
    ],
    alFotograma(_, { t, piezas }) {
      const p = piezas.calendario.userData.partes;
      p.casilla_dic21.visible = false;
      p.casilla_dic25.visible = false;
      // las nueve hojas aparecen una a una, de p79 a p86 (la nueve, «DEC 25», con «December»)
      const t0 = T('p86'), t1 = T('p93');
      for (let i = 1; i <= 9; i++) {
        const h = p['hoja' + i];
        const ti = t0 + (i - 1) * (t1 - t0) / 8;
        const vis = t >= ti;
        h.visible = vis;
        if (vis) {
          const k = rampa(t, ti, ti + 0.22);
          h.scale.setScalar(1 + (i === 9 ? 0.7 : 0.45) * (1 - k));
        }
      }
      // la última, DEC 25, late un rato
      p.hoja9.scale.multiplyScalar(1 + 0.12 * pulso(t, 'p93+0.2', 'p94f'));
    },
  },

  // ───────── P11 · calle · «"Pregnancy math?" the senator howls»
  {
    plato: 'calle', de: 'p95', transicion: 'fundido',
    camara: [
      { a: 'sen', plano: 'medio', lado: 10, focal: 45, empuje: 0.05 },
      { t: 'p99', a: ['sen', 'vec'], plano: 'medio', lado: 0, focal: 36, dur: 0.4, empuje: 0.05 },
    ],
    sacudidas: ['p95', { t: 'p96', fuerza: 1.2 }, { t: 'p100', fuerza: 0.8 }],
    actores: {
      sen: { en: 'sen', mira: 'der', pose: 'abajo', expresion: 'sorpresa', habla: ['p95', 'p96f'],
             acciones: [
               { t: 'p95', pose: 'frotar', expresion: 'risa', tiembla: true, dur: 1.2 },
               { t: 'p97', pose: 'frotar', expresion: 'risa', bote: true },
               { t: 'p100', tiembla: true, dur: 0.9 },
             ] },
      vec: { en: 'vec', mira: 'izq', pose: 'abajo', expresion: 'contento',
             acciones: [
               { t: 'p95+0.1', pose: 'cruzados', expresion: 'serio' },
               { t: 'p99', expresion: 'enfado' },
             ] },
    },
    efectos: [
      { tipo: 'estrellas', sobre: 'sen', t: 'p95+0.1', hasta: 'p97' },
      { tipo: 'enfado', junto: 'vec', t: 'p99', dir: -1 },
    ],
  },
];
