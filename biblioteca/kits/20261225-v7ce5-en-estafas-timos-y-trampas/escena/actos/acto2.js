// acto2: planos 6-12 — el negocio y la burla (oficina p42–p71 · puente p60–p102)
import { T, rampa, anclaDe, lleva } from '../ayudas.js';

export default [
  // ── 6 · p42 «Cuentan que les enseñaba papeles con sellos y firmas» ─────────────────────────────
  {
    plato: 'oficina', de: 'p47', transicion: 'fundido',
    camara: [
      { pos: [0.15, 1.3, 3.2], mira: [0.05, 0.85, -0.8], focal: 34, empuje: 0.04 },
      { t: 'p51', pos: [0.1, 1.2, 2.3], mira: [0.0, 0.85, -0.6], focal: 36, mov: 'suave', dur: 1.6, empuje: 0.05 },
    ],
    actores: {
      parker: { en: [0, 0, -1.3], mira: 'der', pose: 'ofrecer', expresion: 'pillo', habla: false,
        acciones: [{ t: 'p50', pose: 'senalar', expresion: 'guino' }, { t: 'p53', pose: 'ofrecer', expresion: 'pillo' }] },
      mateo: { en: [0.7, 0, 0.6], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p49', expresion: 'sorpresa', bote: true }, { t: 'p52', expresion: 'contento', bote: true }] },
      lucia: { en: [-0.6, 0, 0.7], mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p50', expresion: 'contento', bote: true }, { t: 'p53', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0.2, 0.95, -0.5], t: 'p51', hasta: 'p54f', n: 8 },
    ],
  },

  // ── 7 · p51 «y les ofrecía un negocio: quedarse con el peaje» ─────────────────────────────────
  {
    plato: 'oficina', de: 'p55', transicion: 'corte',
    camara: [
      { pos: [0.75, 1.25, 0.9], mira: [0.7, 0.9, -0.6], focal: 36, empuje: 0.05 },
      { t: 'p59', pos: [0.1, 1.4, 3.7], mira: [0.1, 0.7, -0.6], focal: 34, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      parker: { en: [0, 0, -1.3], mira: 'der', pose: 'ofrecer', expresion: 'guino',
        acciones: [{ t: 'p60', pose: 'saludar', expresion: 'contento' }] },
      mateo: { en: [0.72, 0, 0.6], mira: 'izq', pose: 'abajo', expresion: 'codicia',
        acciones: [{ t: 'p57', bote: true }, { t: 'p60', pose: 'saludar', expresion: 'codicia', bote: true }] },
      lucia: { en: [-0.7, 0, 0.7], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p61', pose: 'celebrar', expresion: 'contento', bote: true }] },
    },
    efectos: [
      { tipo: 'monedas', en: [0.3, 0.85, -0.32], t: 'p56', dur: 1.4, n: 12 },
      { tipo: 'brillos', en: [0.7, 1.1, -0.5], t: 'p58', hasta: 'p60', n: 6 },
    ],
    alFotograma(_, { t, piezas }) {
      const s = piezas.saco;
      if (!s) return;
      const k = rampa(t, 'p56', 'p56+0.28');
      if (t < T('p56')) { s.visible = false; return; }
      s.visible = true;
      s.position.x = 0.3; s.position.z = -0.32; s.position.y = 0.76 + (1 - k) * (1 - k) * 0.7;
    },
  },

  // ── 8 · p60 «Algunos corrían al puente con tablas y martillos para armar su caseta» ───────────
  {
    plato: 'puente', de: 'p64', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: [-2.6, 0.55, 10.5], alto: 4.6, lado: 10, focal: 34, empuje: 0 },
      { t: 'p66', a: [1.0, 0.55, 10.3], alto: 4.6, lado: -6, focal: 34, mov: 'suave', dur: 2.6, empuje: 0.02 },
    ],
    actores: {
      extra1: { en: [-5.4, 0, 10.9], mira: 'der', objeto: 'martillo', mano: 'der', expresion: 'contento',
        acciones: [{ t: 'p64', anda: [0.4, 0, 10.9], dur: 3.0 }, { t: 'p74', expresion: 'risa' }] },
      mateo: { en: [-4.2, 0, 10.4], mira: 'der', objeto: 'martillo', mano: 'der', expresion: 'contento',
        acciones: [{ t: 'p64', anda: [1.5, 0, 10.4], dur: 2.9 }, { t: 'p75', pose: 'arriba', expresion: 'orgulloso' }] },
      extra2: { en: [-6.6, 0, 11.0], mira: 'der', objeto: 'martillo', mano: 'izq', expresion: 'contento',
        acciones: [{ t: 'p64', anda: [-1.1, 0, 11.0], dur: 3.1 }] },
    },
    efectos: [
      { tipo: 'velocidad', junto: 'mateo', t: 'p64', hasta: 'p72', dir: -1 },
      { tipo: 'polvo', en: [-1.6, 0, 10.5], t: 'p66' },
      { tipo: 'polvo', en: [0.2, 0, 10.8], t: 'p69' },
    ],
    alFotograma(_, { t, piezas }) {
      const c = piezas.caseta?.userData?.partes;
      if (c && t < T('p75')) { c.techo.visible = false; c.cartel.visible = false; }
    },
  },

  // ── 9 · p72 «Un policía se acercaba y preguntaba: ¿Y esa caseta, amigo?» ─────────────────────
  {
    plato: 'puente', de: 'p77', transicion: 'corte',
    camara: [
      { pos: [-0.6, 1.5, 13.5], mira: [-0.6, 1.0, 10.0], focal: 30, empuje: 0.02 },
      { t: 'p82', pos: [1.6, 1.45, 14.6], mira: [1.6, 1.1, 10.0], focal: 34, dur: 0.6, empuje: 0.04 },
    ],
    actores: {
      policia: { en: [-1.5, 0, 10.0], mira: 'der', pose: 'abajo', expresion: 'serio', habla: ['p83', 'p86f'],
        acciones: [{ t: 'p77', anda: [0.9, 0, 10.0], dur: 1.6 },
                   { t: 'p81', pose: 'jarras', expresion: 'sospecha', bote: true }] },
      mateo: { en: [2.35, 0, 10.5], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p80', expresion: 'nervioso' }, { t: 'p83', expresion: 'miedo', bote: true }] },
      lucia: { en: [3.5, 0, 10.9], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p83', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'policia', t: 'p83', dur: 1.5 },
      { tipo: 'sudor', sobre: 'mateo', t: 'p84', hasta: 'p86f' },
    ],
  },

  // ── 10 · p82 «Es mía. Compré el puente, aquí están los papeles.» ──────────────────────────────
  {
    plato: 'puente', de: 'p88', transicion: 'corte',
    camara: [
      { pos: [2.8, 1.45, 13.8], mira: [2.8, 1.2, 10.5], focal: 36, empuje: 0.05 },
      { t: 'p93', pos: [2.5, 1.5, 12.7], mira: [2.4, 1.45, 10.5], focal: 36, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      mateo: { en: [2.35, 0, 10.5], mira: 'izq', pose: 'jarras', expresion: 'orgulloso', habla: ['p88', 'p96f'],
        acciones: [
          { t: 'p90', pose: 'arriba', objeto: 'pergamino', mano: 'izq', expresion: 'orgulloso', bote: true },
          { t: 'p91', pose: 'arriba', inclinacion: 7 }, { t: 'p92', inclinacion: -7 }, { t: 'p93', inclinacion: 8, bote: true },
          { t: 'p94', inclinacion: -8 }, { t: 'p95', inclinacion: 7 }, { t: 'p96', inclinacion: 0 } ] },
      lucia: { en: [3.3, 0, 10.9], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p89', bote: true }, { t: 'p92', bote: true }, { t: 'p95', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'mateo', ancla: 'manoDer', t: 'p93', hasta: 'p95', n: 6 },
    ],
  },

  // ── 11 · p91 «El policía soltaba una carcajada» ───────────────────────────────────────────────
  {
    plato: 'puente', de: 'p98', transicion: 'corte',
    camara: [
      { a: 'policia', plano: 'primer', lado: 8, apunta: 0.75, focal: 40, empuje: 0.06 },
    ],
    actores: {
      policia: { en: [0.9, 0, 10.0], mira: 'der', pose: 'jarras', expresion: 'sospecha',
        acciones: [
          { t: 'p100', expresion: 'risa', bote: true },
          { t: 'p101', bote: true }, { t: 'p102', bote: true, inclinacion: -6 },
          { t: 'p102+0.35', bote: true, inclinacion: 6 }, { t: 'p102+0.7', bote: true, inclinacion: -4 } ] },
    },
    sacudidas: ['p100', { t: 'p102', fuerza: 1.2 }, { t: 'p102+0.45', fuerza: 0.9 }],
    efectos: [
      { tipo: 'onda', junto: 'policia', t: 'p102', dir: 1 },
    ],
  },

  // ── 12 · p96 «Amigo, ese puente es de la ciudad.» ─────────────────────────────────────────────
  {
    plato: 'puente', de: 'p103', luz: 'atardecer', transicion: 'corte',
    camara: [
      { pos: [1.6, 1.15, 14.6], mira: [1.6, 0.5, 10.0], focal: 30, empuje: 0.03 },
      { t: 'p105', pos: [1.95, 1.2, 14.0], mira: [1.95, 0.55, 10.2], focal: 32, mov: 'suave', dur: 1.5, empuje: 0.04 },
    ],
    actores: {
      policia: { en: [0.9, 0, 10.0], mira: 'izq', pose: 'senalar', expresion: 'serio', habla: ['p103', 'p109f'],
        acciones: [{ t: 'p105', expresion: 'orgulloso', bote: true }] },
      mateo: { en: [2.35, 0, 10.5], mira: 'izq', pose: 'arriba', objeto: 'pergamino', mano: 'izq', expresion: 'orgulloso',
        acciones: [
          { t: 'p104', expresion: 'sorpresa', bote: true },
          { t: 'p106', pose: 'abajo', expresion: 'triste', objeto: null } ] },
      lucia: { en: [3.5, 0, 10.9], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p106', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'mateo', t: 'p104' },
      { tipo: 'sudor', sobre: 'mateo', t: 'p106', hasta: 'p109f' },
    ],
  },
];
