// Acto 2 — la escalada: planos 7–12 (p67 → p131). Cuarto de Samy, salón de la usuaria, oficina de los ingenieros.
import { T, entre } from '../ayudas.js';

// Una pieza de plano (no del plató): se crea una sola vez, queda oculta en reposo y cada fotograma se muestra por tiempo.
function asegura(plato, id, entrada) {
  if (!plato.piezas[id]) {
    const g = plato.pon([entrada[0], { ...entrada[1], id }]);
    plato.reposo(g, { visible: false });
  }
  return plato.piezas[id];
}

// El monitor del escritorio de Samy, 1,5 cm por delante del `pc` del plató (que sigue ahí, con su luz).
const PC = [-0.7, 0.75, -2.135];
const pcTexto = (plato, id, texto, fondo, acento) =>
  asegura(plato, id, ['ordenador', { en: PC, pantalla: 'texto', texto, acento, fondo, luz: false }]);

// El portátil de la chica, 1,5 cm por delante del `portatil` del plató, con otro texto.
const portatil = (plato, id, texto) =>
  asegura(plato, id, ['portatil', { en: [0.15, 0.45, -0.735], gira: -12, escala: 1.4, pantalla: 'texto', texto, acento: '#ffd23f', fondo: '#7a1020', luz: false }]);

export default [
  // ─────────────────────────────────────────────────────────────── 7 · «His page did two things. It friended him,»
  {
    plato: 'cuarto', de: 'p72', luz: 'interior_frio', transicion: 'barrido',
    camara: [
      { pos: [-0.7, 1.12, -0.05], mira: [-0.7, 1.08, -2.1], focal: 46, empuje: 0.05 },
      { t: 'p77+0.12', pos: [0.55, 1.5, 1.1], mira: [-0.2, 1.2, -1.8], focal: 34, dur: 0.35, empuje: 0.05 },
    ],
    actores: {
      samy: { en: 'samy', mira: 'izq', pose: 'teclear', expresion: 'contento',
        acciones: [{ t: 'p77', pose: 'celebrar', expresion: 'risa', salta: 0.15 }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-0.7, 1.12, -2.0], t: 'p73', hasta: 'p76', escala: 0.8, n: 4 },
      { tipo: 'corazones', en: [-0.7, 1.25, -2.0], t: 'p77', dur: 1.6, escala: 2.2, n: 5 },
      { tipo: 'destello', en: [-0.7, 1.1, -2.0], t: 'p77', escala: 0.9 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      const a = pcTexto(plato, 'a2_pc_add', 'ADD FRIEND', '#1f9d5a', '#ffffff');
      const b = pcTexto(plato, 'a2_pc_ok', 'FRIEND ADDED', '#2a0f5e', '#ffe14a');
      const ya = t >= T('p77');
      a.visible = !ya; b.visible = ya;
    },
  },

  // ─────────────────────────────────────────────────────────────── 8 · «and it wrote “but most of all, Samy is my hero” on your profile.»
  {
    plato: 'salon', de: 'p79',
    camara: [
      { pos: [0.05, 1.05, 1.7], mira: [-0.15, 0.6, -1.0], focal: 38, empuje: 0.04 },
      { t: 'p82', pos: [0.42, 1.02, 0.45], mira: [0.15, 0.5, -0.75], focal: 40, dur: 0.3, empuje: 0.06 },
      { t: 'p89', pos: [0.05, 1.5, 0.3], mira: [-0.45, 1.42, -1.2], focal: 36, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      chica: { en: 'vecina', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p82', expresion: 'sorpresa', pose: 'taparse' },
          { t: 'p86', expresion: 'sorpresa', salta: 0.12 },
          { t: 'p89', expresion: 'risa', pose: 'celebrar' },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'chica', t: 'p86' },
      { tipo: 'brillos', en: [0.15, 0.7, -0.7], t: 'p86', dur: 1.2, escala: 0.7, n: 5 },
      { tipo: 'corazones', junto: 'chica', t: 'p89', dir: 1 },
    ],
    alFotograma(tl, { t, plato, piezas }) {
      const a = portatil(plato, 'a2_lap_but', 'but most of all,');
      const b = portatil(plato, 'a2_lap_hero', 'samy is my hero');
      const f1 = entre(t, 'p82', 'p86'), f2 = t >= T('p86');
      if (f1 || f2) piezas.portatil.visible = false;
      a.visible = f1; b.visible = f2;
    },
  },

  // ─────────────────────────────────────────────────────────────── 9 · «By morning, two hundred friend requests. An hour later, four hundred.»
  {
    plato: 'cuarto', de: 'p93', luz: { base: 'amanecer', puntuales: 1.2, sol: { az: 285, el: 14, fuerza: 3.2, color: [1, 0.7, 0.4] }, ambiente: { cielo: [1.3, 0.95, 0.8], suelo: [1.0, 0.75, 0.6] }, grado: { saturacion: 1.1 } },
    camara: [
      { pos: [0.1, 1.5, 2.6], mira: [-2.4, 0.8, -1.8], focal: 28, empuje: 0.045 },
      { t: 'p99', pos: [-0.1, 1.5, 1.7], mira: [-1.4, 1.15, -1.2], focal: 30, dur: 0.25, empuje: 0.05 },
      { t: 'p102', pos: [1.0, 1.5, 1.7], mira: [-1.0, 1.4, -2.0], focal: 28, dur: 0.3, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p99', fuerza: 1.4 }],
    actores: {
      samy: { en: [-1.3, 0.42, -1.3], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [
          { t: 'p92', cae: 'atras' },
          { t: 'p99', levanta: true, en: [-1.3, 0.5, -1.3], expresion: 'sorpresa', pose: 'arriba', salta: 0.3 },
          { t: 'p102', expresion: 'grito', pose: 'celebrar', salta: 0.15 },
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'samy', t: 'p93', hasta: 'p99', desplaza: [0, 0.0, 0] },
      { tipo: 'exclamacion', sobre: 'samy', t: 'p99+0.1' },
      { tipo: 'exclamacion', sobre: 'samy', t: 'p102' },
    ],
    alFotograma(tl, { t, piezas }) {
      const cuatro = t >= T('p99');
      piezas.tv_millon.visible = false;
      piezas.tv_200.visible = !cuatro;
      piezas.tv_400.visible = cuatro;
    },
  },

  // ─────────────────────────────────────────────────────────────── 10 · «“It’s official,” Samy wrote on his blog. “I’m popular.”»
  {
    plato: 'cuarto', de: 'p104', luz: 'dia',
    camara: [
      { a: 'samy', plano: 'medio', lado: 8, desplaza: [0.2, -0.04], focal: 28, empuje: 0.04 },
      { t: 'p106', a: 'samy', plano: 'americano', lado: -18, desplaza: [0.1, -0.03], focal: 32, dur: 0.3, empuje: 0.04 },
      { t: 'p111', a: 'samy', alto: 1.9, apunta: 0.72, lado: 6, focal: 34, dur: 0.25, empuje: 0.05 },
    ],
    actores: {
      samy: { en: 'samy', mira: 'izq', pose: 'celebrar', expresion: 'orgulloso',
        habla: [['p104', 'p105f'], ['p111', 'p112f']],
        acciones: [
          { t: 'p106', pose: 'teclear', expresion: 'pillo' },
          { t: 'p111', pose: 'celebrar', expresion: 'orgulloso', salta: 0.12 },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'samy', t: 'p104', dur: 1.6, n: 6, escala: 1.4 },
      { tipo: 'brillos', sobre: 'samy', t: 'p111', dur: 1.6, n: 7, escala: 1.6, semilla: 4 },
    ],
    alFotograma(tl, { piezas }) {
      // el contador del fondo vuelve a ser el del millón (es el reposo del plató)
      piezas.tv_millon.visible = true;
    },
  },

  // ─────────────────────────────────────────────────────────────── 11 · «The engineers checked their filter. Still blocking “javascript,” just like always.»
  {
    plato: 'oficina', de: 'p113', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { pos: [-0.6, 1.6, 3.0], mira: [-0.6, 1.2, -0.6], focal: 32, empuje: 0.045 },
      { t: 'p117', pos: [1.0, 2.7, -0.6], mira: [1.1, 2.75, -3.9], focal: 26, dur: 0.3, empuje: 0.04 },
      { t: 'p120', pos: [-0.6, 1.55, 1.7], mira: [-0.6, 1.45, -0.6], focal: 28, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      brad: { en: 'clerk', mira: 'der', pose: 'cruzados', expresion: 'nervioso',
        acciones: [{ t: 'p117', pose: 'pensar', expresion: 'nervioso' }, { t: 'p120', pose: 'encoger', expresion: 'miedo' }] },
      tina: { en: [-1.2, 0, -0.5], mira: 'der', pose: 'pensar', expresion: 'sospecha',
        acciones: [{ t: 'p119', expresion: 'nervioso' }, { t: 'p122', miraA: 'brad', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'brad', t: 'p113', hasta: 'p117' },
      { tipo: 'sudor', sobre: 'tina', t: 'p114', hasta: 'p117' },
      { tipo: 'brillos', en: [1.1, 2.7, -3.85], t: 'p119', dur: 1.4, n: 4, escala: 0.9, color: '#5cf2a0' },
      { tipo: 'sudor', sobre: 'brad', t: 'p120', hasta: 'p123' },
      { tipo: 'sudor', sobre: 'tina', t: 'p121', hasta: 'p123' },
    ],
    alFotograma(tl, { t, plato }) {
      const c = asegura(plato, 'a2_bloqueado', ['cartel', { tipo: 'pared', texto: 'javascript: BLOQUEADO', ancho: 2.0, altoCartel: 0.3, fondo: '#12823f', colorTexto: '#ffffff', en: [1.1, 2.62, -3.9] }]);
      c.visible = t >= T('p117');
    },
  },

  // ─────────────────────────────────────────────────────────────── 12 · «So how can one line break beat a whole engineering team?»
  {
    plato: 'oficina', de: 'p123', luz: 'atardecer',
    camara: [
      { a: 'brad', alto: 1.9, apunta: 0.7, lado: 8, focal: 45, balanceo: 3, empuje: 0.05 },
      { t: 'p128', a: 'brad', alto: 1.9, apunta: 0.7, lado: -10, altura: -3, focal: 42, balanceo: -4, dur: 0.3, empuje: 0.05 },
      { t: 'p131', a: 'brad', plano: 'medio', lado: 4, focal: 40, balanceo: 2, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      brad: { en: 'clerk', mira: 'der', pose: 'rascar', expresion: 'pensativo',
        acciones: [
          { t: 'p128', expresion: 'sospecha' },
          { t: 'p131', expresion: 'nervioso', pose: 'encoger' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'brad', t: 'p124', dur: 1.6 },
    ],
  },
];
