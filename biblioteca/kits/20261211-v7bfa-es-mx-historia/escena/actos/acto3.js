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
    plato: 'costa-huelva', de: 'p98', luz: 'noche', transicion: 'fundido',
    camara: [
      { pos: [-2.6, 1.8, -10.4], mira: [-2.4, 1.2, -13.3], focal: 34, empuje: 0.03 },
      { t: 'p101', pos: [-1.6, 1.9, -9.6], mira: [-0.8, 0.6, -12.8], focal: 34, mov: 'suave', dur: 1.3, empuje: 0.02 },
      { t: 'p106', pos: [-1.2, 1.0, -8.4], mira: [22, 7, -66], focal: 30, mov: 'suave', dur: 1.2, empuje: 0.02 },
    ],
    actores: {
      martin: {
        en: [-2.0, 0.92, -13.3], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [
          { t: 'p100', cae: true },
          { t: 'p102', anda: [-0.3, -0.9, -12.8], dur: 0.7 },
          { t: 'p104', visible: false },
        ],
      },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'martin', t: 'p98', hasta: 'p102' },
      { tipo: 'salpicadura', en: [-0.3, 0.05, -12.5], t: 'p103', escala: 1.5, color: '#cfe6ff' },
      { tipo: 'onda', en: [-3.5, 0.06, -12.2], t: 'p104', escala: 1.6, color: '#cfe6ff' },
      { tipo: 'brillos', en: 'faro_luz', t: 'p107', escala: 6 },
    ],
  },

  // ---------------------------------------------------------------- 13 · el pescador lo encuentra (amanecer)
  {
    plato: 'costa-huelva', de: 'p112', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { pos: [0.9, 1.9, 4.6], mira: [0.25, 0.8, -0.3], focal: 33, empuje: 0.03 },
      { t: 'p112', pos: [0.8, 1.9, 3.3], mira: [0.3, 0.8, -0.2], focal: 35, empuje: 0.05 },
    ],
    actores: {
      pescador: {
        en: [1.7, 0, -0.35], mira: 'izq', expresion: 'neutro', pose: 'abajo',
        acciones: [
          { t: 'p112', anda: [0.95, 0, -0.35], dur: 0.9 },
          { t: 'p112+0.3', mira: 'izq' },
          { t: 'p113', expresion: 'sorpresa', pose: 'alto', salta: 0.12 },
        ],
      },
      martin: {
        en: [-0.9, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'dormido',
        acciones: [{ t: 'p113-1', cae: true }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'pescador', t: 'p113' },
      { tipo: 'polvo', en: [0.95, 0, -0.1], t: 'p113' },
      { tipo: 'sudor', sobre: 'pescador', t: 'p114', hasta: 'p117' },
    ],
    sacudidas: [{ t: 'p113', fuerza: 0.8 }],
    alFotograma(_, { t, plato, camara, piezas }) {
      if (piezas.submarino) piezas.submarino.visible = false;
      const m = pieza(plato, 'maletin_costa', ['maletin', {}]);
      lleva(m, [-1.3, 0, -0.35], { camara, gira: [0, 0, 0] });
    },
  },

  // ---------------------------------------------------------------- 14 · el oficial pasa las cartas al espía
  {
    plato: 'costa-huelva', de: 'p118', luz: 'amanecer', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [-0.3, 1.45, 3.9], mira: [0, 0.8, 0.5], focal: 32, empuje: 0.04 },
      { t: 'p121', mov: 'corte', pos: [1.9, 1.3, 3.3], mira: [0.1, 0.85, 0.5], focal: 34, empuje: 0.05 },
    ],
    actores: {
      oficial: {
        en: [-0.85, 0, 0.5], mira: 'der', expresion: 'pillo', pose: 'cruzados',
        acciones: [
          { t: 'p118+0.2', mira: 'izq', cara: [0.5, 0] },
          { t: 'p119+0.1', mira: 'der' },
          { t: 'p120', pose: 'ofrecer', expresion: 'pillo' },
        ],
      },
      espia: {
        en: [0.85, 0, 0.5], mira: 'izq', expresion: 'sospecha', pose: 'cruzados',
        acciones: [
          { t: 'p121', pose: 'ofrecer', expresion: 'codicia' },
          { t: 'p123', pose: 'sostener', expresion: 'codicia' },
        ],
      },
    },
    efectos: [{ tipo: 'brillos', sobre: 'espia', t: 'p123' }],
    alFotograma(_, { t, plato, camara }) {
      const s = pieza(plato, 'cartas_costa', ['contrato', { ancho: 0.3, tumbado: false }]);
      const k = rampa(t, 'p120', 'p122');
      if (t < T('p120') - 0.4 || k >= 1 && t > T('p123f') + 3) { esconde(s); return; }
      const a = anclaDe('oficial', 'manoDer'), b = anclaDe('espia', 'manoIzq');
      const p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + Math.sin(k * Math.PI) * 0.1, a[2] + 0.12];
      lleva(s, p, { camara, acerca: 0.1, gira: [0, 0, 12], escala: 0.9 });
    },
  },

  // ---------------------------------------------------------------- 15 · las intercepciones llegan a Hitler
  {
    plato: 'despacho', de: 'p124', luz: 'interior_calido', transicion: 'corte',
    camara: [
      { pos: [0.2, 1.6, 0.4], mira: [0, 1.45, -3.0], focal: 34, empuje: 0.045 },
      { t: 'p128', pos: [-0.1, 1.7, -0.3], mira: [-0.12, 1.8, -3.6], focal: 34, mov: 'suave', dur: 1.8, empuje: 0.05 },
    ],
    actores: {
      hitler: {
        en: [-0.4, 0, -2.4], mira: 'der', pose: 'sostener', expresion: 'serio',
        acciones: [
          { t: 'p124', expresion: 'sorpresa' },
          { t: 'p126', expresion: 'enfado', pose: 'jarras' },
          { t: 'p128', expresion: 'orgulloso', pose: 'senalar', mira: 'der' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'hitler', t: 'p124' },
      { tipo: 'notas', en: [1.25, 1.0, -0.7], t: 'p124', hasta: 'p126', escala: 0.8 },
      { tipo: 'enfado', junto: 'hitler', t: 'p126', hasta: 'p128', dir: -1 },
      { tipo: 'destello', en: [0.47, 1.86, -4.2], t: 'p131', escala: 0.6 },
      { tipo: 'brillos', en: 'grecia', t: 'p131', escala: 1.2 },
    ],
    sacudidas: [{ t: 'p131', fuerza: 1.2 }],
    alFotograma(_, { t, piezas }) {
      // el teléfono suena: tiembla entre p126 y p129
      const tel = piezas.telefono;
      if (tel && t > T('p124') && t < T('p126')) { tel.rotation.z = Math.sin(t * 60) * 0.06; tel.position.y += 0.012 * Math.abs(Math.sin(t * 30)); }
      // el puntero va a la mano de Hitler y apunta a Grecia desde p131
      const k = rampa(t, 'p127', 'p128');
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
    plato: 'grecia', de: 'p132', transicion: 'corte', multitudes: ['tropa'],
    camara: [
      { pos: [-5.5, 1.2, 6.5], mira: [-5.5, 1.0, 0], focal: 26, empuje: 0 },
      { t: 'p132+0.05', pos: [0.0, 1.2, 6.5], mira: [0.0, 1.0, 0], focal: 26, mov: 'lineal', dur: 1.5, empuje: 0 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-3.0, 0, 1.4], t: 'p133', escala: 2, n: 9 },
      { tipo: 'polvo', en: [2.5, 0, 1.0], t: 'p136', escala: 2, n: 9 },
    ],
    alFotograma(_, { t, piezas }) {
      const dx = 1.2 * Math.max(0, t - T('p132'));
      const ajuste = { tanque1: -2.0, canon1: -10.8, carro1: -12.6 };
      for (const id of ['tanque1', 'canon1', 'carro1']) if (piezas[id]) piezas[id].position.x += dx + ajuste[id];
      const c = piezas.carro1;
      if (c && c.userData.partes) for (const r of ['rueda_izq', 'rueda_der']) if (c.userData.partes[r]) c.userData.partes[r].rotation.z = -dx / 0.55;
      esconde(piezas.tanque2); esconde(piezas.tanque3);
    },
  },

  // ---------------------------------------------------------------- 16b · Cerdeña: la guarnición se duplica
  {
    plato: 'grecia', de: 'p138', transicion: 'corte', multitudes: ['tropa'],
    camara: [
      { pos: [1.5, 1.4, 7.5], mira: [1.5, 1.4, -2], focal: 24, empuje: 0.02 },
      { t: 'p141', pos: [0.5, 1.1, 5.5], mira: [0.5, 1.5, -4], focal: 28, dur: 0.3, empuje: 0.04 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [-6.4, 0, -4.2], t: 'p140', escala: 2, n: 9 },
      { tipo: 'polvo', en: [6.4, 0, -4.6], t: 'p141', escala: 2, n: 9 },
      { tipo: 'exclamacion', en: [0, 2.2, -4.2], t: 'p141' },
    ],
    sacudidas: [{ t: 'p141', fuerza: 0.9 }],
    alFotograma(_, { t, piezas }) {
      const dx = 1.2 * Math.max(0, t - T('p132'));
      const ajuste = { tanque1: -2.0, canon1: -10.8, carro1: -12.6 };
      for (const id of ['tanque1', 'canon1', 'carro1']) if (piezas[id]) piezas[id].position.x += dx + ajuste[id];
      if (t < T('p140')) esconde(piezas.tanque2);
      if (t < T('p141')) esconde(piezas.tanque3);
    },
  },
];
