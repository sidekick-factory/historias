// acto3: planos 13-17 (la escalada y la pregunta): Parker vende el puente y la Estatua; Mateo duda; noche; la multitud paga.

const ATARDECER = { base: 'atardecer', niebla: { lejos: 1400 }, sol: { az: 70, el: 9 } };

// Gente del puente en el plano 17: arrastran los pies por el tablero (x) en su carril (z); un paso cada ~0,55 s.
const tp = (off) => `p139+${off.toFixed(2)}`;
const pasos = (off, n) => Array.from({ length: n }, (_, k) => tp(off + k * 0.55));
const GENTE = [
  { id: 'extra1', de: [-1.2, 0, 6.6], a: [1.6, 0, 6.6], mira: 'der', t0: 0.1 },
  { id: 'extra2', de: [2.4, 0, 7.6], a: [-0.5, 0, 7.6], mira: 'izq', t0: 0.35 },
  { id: 'nuevo1', de: [-0.2, 0, 8.0], a: [2.6, 0, 8.0], mira: 'der', t0: 0.2 },
  { id: 'nuevo2', de: [3.0, 0, 6.0], a: [0.4, 0, 6.0], mira: 'izq', t0: 0.45 },
  { id: 'lucia', de: [-1.6, 0, 7.2], a: [1.0, 0, 7.2], mira: 'der', t0: 0.3 },
];

export default [
  // ---------- 13 · muelle · «Cuentan que Parker no se rendía: lo vendió una y otra vez» (p103-p114)
  {
    plato: 'muelle', de: 'p110', transicion: { tipo: 'barrido', sentido: 'izq' },
    luz: ATARDECER,
    camara: [
      { pos: [1.2, 2.0, 12.6], mira: [-7.0, 1.4, -22], focal: 27, empuje: 0.02 },
      { t: 'p115', pos: [0.6, 2.0, 12.6], mira: [-7.0, 1.4, -22], focal: 27, mov: 'suave', dur: 3.2, empuje: 0.02 },
    ],
    multitudes: [],
    actores: {
      parker: { en: [-0.9, 0, 7], mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'maletin', mano: 'izq', habla: ['p110', 'p119'],
        acciones: [
          { t: 'p114', pose: 'senalar', expresion: 'orgulloso' },             // «rendía»: señala el puente
          { t: 'p117', pose: 'abajo', expresion: 'pillo' },
          { t: 'p118', pose: 'senalar', expresion: 'orgulloso', bote: true }, // «una y otra»: repite el gesto
        ] },
      nuevo1: { en: [0.1, 0, 6.9], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p114', expresion: 'sorpresa' },
          { t: 'p118', expresion: 'codicia', pose: 'ofrecer' },
        ] },
      nuevo2: { en: [1.2, 0, 6.9], mira: 'izq', pose: 'abajo', expresion: 'neutro',
        acciones: [
          { t: 'p115', expresion: 'contento' },
          { t: 'p119', expresion: 'risa', salta: 0.15 },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'nuevo2', t: 'p110' },
      { tipo: 'brillos', junto: 'parker', t: 'p116', dir: -1 },
      { tipo: 'monedas', actor: 'nuevo1', ancla: 'manoDer', t: 'p119', n: 10 },
      { tipo: 'monedas', actor: 'parker', ancla: 'manoIzq', t: 'p119', n: 10 },
    ],
  },

  // ---------- 14 · muelle · «y hasta ofreció la Estatua de la Libertad» (p115-p122)
  {
    plato: 'muelle', de: 'p120', transicion: 'destello',
    luz: ATARDECER,
    camara: [
      { pos: [-0.6, 2.7, 11.8], mira: [-1.0, -4.5, -18], focal: 24, empuje: 0.03 },
      { t: 'p122', pos: [0.3, 1.9, 10.6], mira: [-20, 10, -150], focal: 34, mov: 'suave', dur: 1.6 },
    ],
    multitudes: [],
    actores: {
      parker: { en: [-1.5, 0, 7], espaldas: true, mira: 'izq', pose: 'senalar', expresion: 'orgulloso', objeto: 'maletin', mano: 'izq',
        habla: ['p120', 'p127f'],
        acciones: [{ t: 'p124', pose: 'ofrecer' }, { t: 'p126', pose: 'senalar', bote: true }] },
      nuevo1: { en: [-0.3, 0, 7.1], espaldas: true, mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p124', expresion: 'miedo', salta: 0.2 }] },
      nuevo2: { en: [0.7, 0, 7.1], espaldas: true, mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p125', expresion: 'miedo' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-22, 26, -148], t: 'p122', hasta: 'p127f', escala: 30 },
      { tipo: 'destello', en: [-22, 30, -148], t: 'p126', escala: 30 },
    ],
  },

  // ---------- 15 · puente · «Espera, ¿cómo le creía alguien?» (p123-p127) · atardecer → noche
  {
    plato: 'puente', de: 'p128',
    luz: { de: 'atardecer', a: 'noche', desde: 'p128', hasta: 'p134' },
    camara: [
      { a: 'mateo', plano: 'medio', lado: -10, apunta: 0.7, focal: 30, balanceo: -4, empuje: 0.05 },
      { t: 'p130', a: 'mateo', plano: 'medio', lado: 12, apunta: 0.7, focal: 30, balanceo: 5, mov: 'suave', dur: 1.5, empuje: 0.05 },
    ],
    actores: {
      mateo: { en: 'mateo', pose: 'pensar', expresion: 'pensativo', objeto: 'pergamino', mano: 'der', habla: ['p128', 'p132f'],
        acciones: [{ t: 'p130', expresion: 'sospecha', pose: 'sostener' }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'mateo', t: 'p128' },
      { tipo: 'interrogacion', junto: 'mateo', t: 'p130+0.3', dir: 1 },
      { tipo: 'interrogacion', junto: 'mateo', t: 'p131+0.3', dir: -1 },
    ],
  },

  // ---------- 16 · puente · noche · «Verás, todo lo que podían comprobar con los ojos era verdad» (p128-p138)
  {
    plato: 'puente', de: 'p134', transicion: 'corte',
    luz: 'noche',
    camara: [
      { pos: [-1.0, 1.25, 12.6], mira: [-0.9, 1.4, 6.0], focal: 30, empuje: 0.03 },
      { t: 'p140', pos: [-0.6, 1.0, 14.2], mira: [0, 26, 0], focal: 24, mov: 'suave', dur: 2.4, empuje: 0 },
    ],
    actores: {
      mateo: { en: [-0.4, 0, 9.2], mira: 'der', pose: 'abajo', expresion: 'contento', habla: ['p134', 'p137'],
        acciones: [{ t: 'p139', pose: 'senalar' }, { t: 'p143', expresion: 'sorpresa' }] },
      lucia: { en: [-1.7, 0, 9.4], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p140', expresion: 'sorpresa', salta: 0.12 }] },
    },
    efectos: [
      { tipo: 'brillos', en: [-5.2, 7, 2.8], t: 'p139', hasta: 'p141', escala: 9, n: 14 },
      { tipo: 'brillos', en: [5.2, 13, 2.8], t: 'p141+0.2', hasta: 'p143', escala: 9, n: 14 },
      { tipo: 'brillos', en: [0, 24, 2.8], t: 'p143', hasta: 'p145', escala: 9, n: 14 },
    ],
  },

  // ---------- 17 · puente · noche · «El puente existía, estaba lleno de gente, y cada paso parecía dinero» (p139-p150)
  {
    plato: 'puente', de: 'p145', transicion: 'corte',
    luz: 'noche',
    camara: [
      { pos: [1.5, 1.5, 12.6], mira: [-0.2, 1.1, 4], focal: 28, empuje: 0.03 },
      { t: 'p152', pos: [1.0, 0.7, 10.8], mira: [0.6, 0.5, 6.8], focal: 30, mov: 'suave', dur: 0.9, empuje: 0.03 },
      { t: 'p156', a: 'mateo', plano: 'medio', lado: 8, apunta: 0.7, focal: 35, empuje: 0.06 },
    ],
    actores: {
      mateo: { en: [0.5, 0, 10.2], mira: 'der', pose: 'frotar', expresion: 'codicia',
        acciones: [{ t: 'p149', expresion: 'contento' }, { t: 'p156', expresion: 'codicia', pose: 'celebrar' }] },
      ...Object.fromEntries(GENTE.map((g) => [g.id, {
        en: g.de, mira: g.mira, pose: 'abajo', expresion: g.id === 'lucia' ? 'contento' : 'neutro',
        acciones: [{ t: tp(g.t0), anda: g.a, dur: 4.3 }],
      }])),
    },
    efectos: [
      ...GENTE.flatMap((g) => pasos(g.t0, 7).map((t, k) => ({ tipo: 'monedas', actor: g.id, ancla: 'pies', t, n: 4, semilla: k + 1, escala: 1.2 }))),
      { tipo: 'monedas', actor: 'mateo', ancla: 'manoDer', t: 'p156', n: 16 },
      { tipo: 'monedas', actor: 'mateo', ancla: 'manoIzq', t: 'p157', n: 16 },
    ],
  },
];
