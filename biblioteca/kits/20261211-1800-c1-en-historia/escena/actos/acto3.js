// acto3 (planos 12-16, p100-p142): submarino, playa de Huelva, intercepción en el despacho, tropas a Grecia.
import { T, rampa, lleva, anclaDe, esconde, limita } from '../ayudas.js';

// crea (una vez) una pieza que el plató no trae y la deja oculta en reposo
function pieza(plato, id, entrada) {
  if (!plato.piezas[id]) { const g = plato.pon([entrada[0], { ...entrada[1], id }]); plato.reposo(g, { visible: false }); }
  return plato.piezas[id];
}

export default [
  // ---------------------------------------------------------------- 12 · submarino (noche)
  {
    plato: 'costa-huelva', de: 'p100', luz: 'noche', transicion: 'fundido',
    camara: [
      { pos: [-2.6, 1.8, -10.4], mira: [-2.4, 1.2, -13.3], focal: 34, empuje: 0.03 },
      { t: 'p103', pos: [-1.6, 1.9, -9.6], mira: [-0.8, 0.6, -12.8], focal: 34, mov: 'suave', dur: 1.3, empuje: 0.02 },
      { t: 'p108', pos: [-1.2, 1.0, -8.4], mira: [22, 7, -66], focal: 30, mov: 'suave', dur: 1.2, empuje: 0.02 },
    ],
    actores: {
      martin: {
        en: [-2.0, 0.92, -13.3], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [
          { t: 'p102', cae: true },
          { t: 'p104', anda: [-0.3, -0.9, -12.8], dur: 0.7 },
          { t: 'p106', visible: false },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'martin', t: 'p100', hasta: 'p104' },
      { tipo: 'salpicadura', en: [-0.3, 0.05, -12.5], t: 'p105', escala: 1.5, color: '#cfe6ff' },
      { tipo: 'onda', en: [-3.5, 0.06, -12.2], t: 'p106', escala: 1.6, color: '#cfe6ff' },
      { tipo: 'brillos', en: 'faro_luz', t: 'p109', escala: 6 },
    ],
  },

  // ---------------------------------------------------------------- 13 · el pescador lo encuentra (amanecer)
  {
    plato: 'costa-huelva', de: 'p113', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [0.9, 1.9, 4.6], mira: [0.25, 0.8, -0.3], focal: 33, empuje: 0.03 },
      { t: 'p114', pos: [0.8, 1.9, 3.3], mira: [0.3, 0.8, -0.2], focal: 35, empuje: 0.05 },
    ],
    actores: {
      pescador: {
        en: [1.7, 0, -0.35], mira: 'izq', expresion: 'neutro', pose: 'abajo',
        acciones: [
          { t: 'p113', anda: [0.95, 0, -0.35], dur: 0.9 },
          { t: 'p114+0.3', mira: 'izq' },
          { t: 'p115', expresion: 'sorpresa', pose: 'alto', salta: 0.12 },
        ],
      },
      martin: {
        en: [-0.9, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [{ t: 'p113-1', cae: true }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'pescador', t: 'p115' },
      { tipo: 'polvo', en: [0.95, 0, -0.1], t: 'p115' },
      { tipo: 'sudor', sobre: 'pescador', t: 'p116', hasta: 'p119' },
    ],
    sacudidas: [{ t: 'p115', fuerza: 0.8 }],
    alFotograma(_, { t, plato, camara, piezas }) {
      if (piezas.submarino) piezas.submarino.visible = false;
      const m = pieza(plato, 'maletin_costa', ['maletin', {}]);
      lleva(m, [-1.3, 0, -0.35], { camara, gira: [0, 0, 0] });
    },
  },

  // ---------------------------------------------------------------- 14 · el oficial pasa las cartas al espía
  {
    plato: 'costa-huelva', de: 'p120', luz: 'amanecer', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [-0.3, 1.45, 3.9], mira: [0, 0.8, 0.5], focal: 32, empuje: 0.04 },
      { t: 'p123', mov: 'corte', pos: [1.9, 1.3, 3.3], mira: [0.1, 0.85, 0.5], focal: 34, empuje: 0.05 },
    ],
    actores: {
      oficial: {
        en: [-0.85, 0, 0.5], mira: 'der', expresion: 'pillo', pose: 'cruzados',
        acciones: [
          { t: 'p120+0.2', mira: 'izq', cara: [0.5, 0] },
          { t: 'p121+0.1', mira: 'der' },
          { t: 'p122', pose: 'ofrecer', expresion: 'pillo' },
        ],
      },
      espia: {
        en: [0.85, 0, 0.5], mira: 'izq', expresion: 'sospecha', pose: 'cruzados',
        acciones: [
          { t: 'p123', pose: 'ofrecer', expresion: 'codicia' },
          { t: 'p125', pose: 'sostener', expresion: 'codicia' },
        ],
      },
    },
    efectos: [{ tipo: 'brillos', sobre: 'espia', t: 'p125' }],
    alFotograma(_, { t, plato, camara }) {
      const s = pieza(plato, 'cartas_costa', ['contrato', { ancho: 0.3, tumbado: false }]);
      const k = rampa(t, 'p122', 'p124');
      if (t < T('p122') - 0.4 || k >= 1 && t > T('p125f') + 3) { esconde(s); return; }
      const a = anclaDe('oficial', 'manoDer'), b = anclaDe('espia', 'manoIzq');
      const p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + Math.sin(k * Math.PI) * 0.1, a[2] + 0.12];
      lleva(s, p, { camara, acerca: 0.1, gira: [0, 0, 12], escala: 0.9 });
    },
  },

  // ---------------------------------------------------------------- 15 · las intercepciones llegan a Hitler
  {
    plato: 'despacho', de: 'p126', luz: 'interior_calido', transicion: 'corte',
    camara: [
      { pos: [0.2, 1.6, 0.4], mira: [0, 1.45, -3.0], focal: 34, empuje: 0.045 },
      { t: 'p131', pos: [-0.1, 1.7, -0.3], mira: [-0.12, 1.8, -3.6], focal: 34, mov: 'suave', dur: 1.8, empuje: 0.05 },
    ],
    actores: {
      hitler: {
        en: [-0.4, 0, -2.4], mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [
          { t: 'p127', expresion: 'sorpresa' },
          { t: 'p129', expresion: 'enfado', pose: 'jarras' },
          { t: 'p131', expresion: 'orgulloso', pose: 'senalar', mira: 'der' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'hitler', t: 'p126' },
      { tipo: 'notas', en: [1.25, 1.0, -0.7], t: 'p126', hasta: 'p129', escala: 0.8 },
      { tipo: 'enfado', junto: 'hitler', t: 'p129', hasta: 'p131', dir: -1 },
      { tipo: 'destello', en: [0.47, 1.86, -4.2], t: 'p134', escala: 0.6 },
      { tipo: 'brillos', en: 'grecia', t: 'p134', escala: 1.2 },
    ],
    sacudidas: [{ t: 'p134', fuerza: 1.2 }],
    alFotograma(_, { t, piezas }) {
      // el teléfono suena: tiembla entre p126 y p129
      const tel = piezas.telefono;
      if (tel && t > T('p126') && t < T('p129')) { tel.rotation.z = Math.sin(t * 60) * 0.06; tel.position.y += 0.012 * Math.abs(Math.sin(t * 30)); }
      // el puntero va a la mano de Hitler y apunta a Grecia desde p131
      const k = rampa(t, 'p130', 'p131');
      const pun = piezas.puntero;
      if (pun) {
        const mano = anclaDe('hitler', 'manoDer');
        const obj = [0.47, 1.86, -4.3];
        const dx = obj[0] - mano[0], dy = obj[1] - mano[1];
        const ang = Math.atan2(dy, Math.max(0.2, dx)) * 180 / Math.PI;
        const d = [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180)];
        if (k > 0) lleva(pun, [mano[0] + d[0] * 0.5, mano[1] + d[1] * 0.5, mano[2] + 0.08], { gira: [0, 0, ang * k] });
      }
    },
  },

  // ---------------------------------------------------------------- 16a · las tropas marchan a Grecia
  {
    plato: 'grecia', de: 'p135', transicion: 'corte', multitudes: ['tropa'],
    camara: [
      { pos: [-5.5, 1.2, 6.5], mira: [-5.5, 1.0, 0], focal: 26, empuje: 0 },
      { t: 'p135+0.05', pos: [0.0, 1.2, 6.5], mira: [0.0, 1.0, 0], focal: 26, mov: 'lineal', dur: 1.5, empuje: 0 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-3.0, 0, 1.4], t: 'p136', escala: 2, n: 9 },
      { tipo: 'polvo', en: [2.5, 0, 1.0], t: 'p138', escala: 2, n: 9 },
    ],
    alFotograma(_, { t, piezas }) {
      const dx = 1.2 * Math.max(0, t - T('p135'));
      const ajuste = { tanque1: -2.0, canon1: -10.8, carro1: -12.6 };
      for (const id of ['tanque1', 'canon1', 'carro1']) if (piezas[id]) piezas[id].position.x += dx + ajuste[id];
      const c = piezas.carro1;
      if (c && c.userData.partes) for (const r of ['rueda_izq', 'rueda_der']) if (c.userData.partes[r]) c.userData.partes[r].rotation.z = -dx / 0.55;
      esconde(piezas.tanque2); esconde(piezas.tanque3);
    },
  },

  // ---------------------------------------------------------------- 16b · Cerdeña: la guarnición se duplica
  {
    plato: 'grecia', de: 'p140', transicion: 'corte', multitudes: ['tropa'],
    camara: [
      { pos: [1.5, 1.4, 7.5], mira: [1.5, 1.4, -2], focal: 24, empuje: 0.02 },
      { t: 'p142', pos: [0.5, 1.1, 5.5], mira: [0.5, 1.5, -4], focal: 28, dur: 0.3, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-6.4, 0, -4.2], t: 'p141', escala: 2, n: 9 },
      { tipo: 'polvo', en: [6.4, 0, -4.6], t: 'p142', escala: 2, n: 9 },
      { tipo: 'exclamacion', en: [0, 2.2, -4.2], t: 'p142' },
    ],
    sacudidas: [{ t: 'p142', fuerza: 0.9 }],
    alFotograma(_, { t, piezas }) {
      const dx = 1.2 * Math.max(0, t - T('p135'));
      const ajuste = { tanque1: -2.0, canon1: -10.8, carro1: -12.6 };
      for (const id of ['tanque1', 'canon1', 'carro1']) if (piezas[id]) piezas[id].position.x += dx + ajuste[id];
      if (t < T('p141')) esconde(piezas.tanque2);
      if (t < T('p142')) esconde(piezas.tanque3);
    },
  },
];
