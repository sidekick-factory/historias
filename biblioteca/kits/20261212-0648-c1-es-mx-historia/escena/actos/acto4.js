// acto4 · planos 17-21 · la comparación, el heno y el amanecer (p139 → p189)
import { T, rampa, suave, lleva, anclaDe } from '../ayudas.js';

// ---- 17 · el baile del vecino: alterna pose cada compás (126 bpm = 0,476 s)
const baila = (desde, n) => {
  const a = [];
  for (let i = 0; i < n; i++) a.push({ t: `${desde}+${(i * 0.476).toFixed(3)}`, pose: i % 2 === 0 ? 'celebrar' : 'arriba' });
  return a;
};

// ---- 18 · la carreta: sale de X0 y rueda a V m/s durante todo el plano
const X0 = -2.4, V = 1.5;
const carroX = (t) => X0 + V * Math.max(0, t - T('p153'));

// ---- 19 · los marcos m5 y m6 entran deslizándose desde fuera del arco hasta su sitio de montaje
const R = 6.5, CZ = -2.5 + R;
const ENTRADAS = [['m5', 63.8], ['m6', 91.6]];

export default [
  // 17 · VECINO · el obrero taladra, el vecino baila junto al altavoz
  {
    plato: 'vecino', de: 'p139', luz: 'interior_calido', transicion: 'corte',
    camara: [
      { pos: [-0.7, 1.45, 4.7], mira: [-0.7, 1.4, 0.8], focal: 35, empuje: 0.05 },
      { t: 'p147', pos: [2.3, 1.45, 4.9], mira: [2.3, 1.2, 0.8], focal: 35, empuje: 0.05 },
      { t: 'p150', a: [0.6, 0.45, 0.8], alto: 7.4, focal: 50, mov: 'suave', dur: 0.5, empuje: 0.03 },
    ],
    actores: {
      obrero: { en: [-0.78, 0, 0.8], mira: 'der', pose: 'empujar', expresion: 'grito',
        acciones: [{ t: 'p141', tiembla: true, dur: 1.6 }, { t: 'p147', bote: true }, { t: 'p148', tiembla: true, dur: 1.4 }] },
      vecino: { en: 'vecino', mira: 'izq', pose: 'celebrar', expresion: 'risa', acciones: baila('p139', 8) },
    },
    efectos: [
      { tipo: 'polvo', en: 'agujero', t: 'p141', dur: 1.2, escala: 1.2 },
      { tipo: 'polvo', en: 'agujero', t: 'p144', dur: 1.0 },
      { tipo: 'notas', en: 'altavoz', t: 'p147', hasta: 'p152f', desplaza: [0, 1.7, 0.6] },
    ],
    alFotograma(_, { piezas, camara }) {
      lleva(piezas.taladro, anclaDe('obrero', 'manoDer'), { camara, acerca: 0.06 });
      if (piezas.taladro?.userData?.partes?.cable) piezas.taladro.userData.partes.cable.visible = false;
    },
    multitudes: [],
  },

  // 18 · CAMINO · la carreta rueda entre las pacas y no suena
  {
    plato: 'camino', de: 'p153', luz: 'noche', transicion: 'corte', multitudes: [],
    camara: [
      { pos: [X0 + 0.7, 2.2, 6.6], mira: [X0 + 0.7, 0.7, 0.4], focal: 28, empuje: 0 },
      { t: 'p153+0.04', pos: [X0 + V * 2.1 + 0.7, 2.2, 6.6], mira: [X0 + V * 2.1 + 0.7, 0.7, 0.4], focal: 28, mov: 'lineal', dur: 2.1, empuje: 0 },
    ],
    actores: {
      soldado5: { en: [X0 + 2.0, 0, 0.3], mira: 'der', pose: 'sostener', expresion: 'contento',
        acciones: [
          { t: 'p153', anda: [X0 + 2.0 + V * 2.15, 0, 0.3], dur: 2.15 },
          { t: 'p158', expresion: 'guino' },
          { t: 'p161', expresion: 'contento', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'polvo', en: [X0 + V * 1.0 - 1.4, 0.1, 0.9], t: 'p158', dur: 1.0, escala: 1.5, color: '#e6eeff' },
      { tipo: 'polvo', en: [X0 + V * 1.5 - 1.4, 0.1, 0.9], t: 'p160', dur: 1.0, escala: 1.3, color: '#e6eeff' },
    ],
    alFotograma(_, { t, piezas }) {
      const c = piezas.carro1;
      if (!c) return;
      const x = carroX(t);
      c.position.x = x;
      const giro = -(x - X0) / 0.55;
      const P = c.userData.partes || {};
      if (P.rueda_izq) P.rueda_izq.rotation.z = giro;
      if (P.rueda_der) P.rueda_der.rotation.z = giro;
    },
  },

  // 19 · LOMA · los marcos encajan
  {
    plato: 'loma', de: 'p163', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [5.4, 2.0, 9.5], mira: [5.8, 1.5, 2.4], focal: 24, empuje: 0.03 },
      { t: 'p168', pos: [5.0, 1.5, 7.2], mira: [6.0, 1.5, 2.4], focal: 26, mov: 'suave', dur: 0.8, empuje: 0.03 },
    ],
    actores: {
      putnam: { en: [3.1, 0, 2.5], mira: 'der', pose: 'senalar', expresion: 'contento',
        acciones: [{ t: 'p166', pose: 'celebrar', expresion: 'contento' }, { t: 'p170', bote: true }] },
      soldado1: { en: [4.8, 0, 1.0], mira: 'der', pose: 'empujar', expresion: 'serio' },
      soldado2: { en: [3.6, 0, 0.8], mira: 'der', pose: 'empujar', expresion: 'serio' },
      soldado3: { en: [3.3, 0, 3.6], mira: 'izq', pose: 'empujar', expresion: 'contento' },
    },
    efectos: [
      { tipo: 'brillos', en: [5.8, 1.2, 1.4], t: 'p168', dur: 0.9 },
      { tipo: 'brillos', en: [6.4, 1.2, 4.4], t: 'p168+0.1', dur: 0.9 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p163+0.1', 'p168');
      for (const [id, ang] of ENTRADAS) {
        const m = piezas[id];
        if (!m) continue;
        const q = (ang * Math.PI) / 180;
        const fuera = 7 * (1 - k);
        m.position.x = R * Math.sin(q) + Math.sin(q) * fuera;
        m.position.z = CZ - R * Math.cos(q) - Math.cos(q) * fuera;
        m.position.y = 0.35 * (1 - k);
      }
    },
    multitudes: [],
  },

  // 20 · PUERTO · amanecer: los ingleses ven el fuerte
  {
    plato: 'puerto', de: 'p172', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { a: ['howe', 'centinela'], plano: 'medio', focal: 38, empuje: 0.06 },
      { t: 'p175', pos: [1, 2.2, 7], mira: [-25, 9, -80], focal: 85, empuje: 0.01 },
    ],
    actores: {
      howe: { en: 'howe', mira: 'izq', pose: 'sostener', expresion: 'sorpresa', objeto: 'lupa', mano: 'der',
        acciones: [{ t: 'p174', pose: 'senalar', bote: true }] },
      centinela: { en: 'centinela', mira: 'izq', pose: 'abajo', expresion: 'sorpresa', objeto: 'lupa', mano: 'der',
        acciones: [{ t: 'p173', pose: 'sostener', bote: true }] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'howe', t: 'p174' }],
    multitudes: [],
  },

  // 21 · LOMA · amanecer: cañones apuntando a la flota
  {
    plato: 'loma', de: 'p178', luz: 'amanecer', transicion: 'corte',
    camara: [
      { pos: [-1.4, 1.2, 3.0], mira: [-1.4, 0.9, -8], focal: 24, empuje: 0.04 },
      { t: 'p185', pos: [-1.45, 2.3, 1.0], mira: [0, -4, -43], focal: 42, empuje: 0.01 },
    ],
    actores: {
      soldado1: { en: [-2.4, 0, -0.2], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p181', bote: true, pose: 'arriba' }] },
      washington: { en: [-0.5, 0, -0.6], mira: 'izq', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p182', pose: 'senalar' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-2, 1.0, -2.5], t: 'p180', dur: 1.0 },
      { tipo: 'brillos', en: [2, 1.0, -2.5], t: 'p180+0.15', dur: 1.0 },
    ],
    multitudes: [],
  },
];
