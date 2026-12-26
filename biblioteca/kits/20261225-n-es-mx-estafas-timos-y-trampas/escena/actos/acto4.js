// acto4 · planos 18–21 (p133–p173): el mecanismo. Copiar a la gente (mente) → la fila de la taquería → prueba social en el banco.
const SALUDA = (t, expresion = 'contento') => ({ t, pose: 'saludar', expresion });

export default [
  // 18 · «Su cerebro hizo lo que hacemos todos: copiar a la gente» — mente, noche
  {
    plato: 'mente', de: 'p133', luz: 'noche', transicion: 'corte',
    camara: [
      { pos: [0, 1.5, 5.8], mira: [0, 0.9, 0], focal: 26, empuje: 0.035 },
      { t: 'p139', a: 'millonario', plano: 'medio', lado: 0, focal: 40, empuje: 0.06, dur: 0.4 },
    ],
    actores: {
      cajero1:    { en: [-2.0, 0, 0.2], mira: 'der', pose: 'abajo', expresion: 'neutro', acciones: [SALUDA('p134')] },
      apostador1: { en: [-1.0, 0, -0.6], mira: 'der', pose: 'abajo', expresion: 'neutro', acciones: [SALUDA('p135')] },
      cajero2:    { en: [1.0, 0, -0.6], mira: 'izq', pose: 'abajo', expresion: 'neutro', acciones: [SALUDA('p136')] },
      mensajero:  { en: [2.0, 0, 0.2], mira: 'izq', pose: 'abajo', expresion: 'neutro', acciones: [SALUDA('p137')] },
      millonario: { en: 'centro', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p138', mira: 'der' },
          { t: 'p140', pose: 'saludar', expresion: 'contento', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'cajero1', t: 'p134', dur: 0.8, escala: 0.8 },
      { tipo: 'brillos', sobre: 'apostador1', t: 'p135', dur: 0.8, escala: 0.8 },
      { tipo: 'brillos', sobre: 'cajero2', t: 'p136', dur: 0.8, escala: 0.8 },
      { tipo: 'brillos', sobre: 'mensajero', t: 'p137', dur: 0.8, escala: 0.8 },
      { tipo: 'onda', sobre: 'millonario', t: 'p140' },
    ],
  },

  // 19 · «Es como una fila larga afuera de una taquería» — taquería, atardecer
  {
    plato: 'taqueria', de: 'p144', luz: 'atardecer', transicion: 'barrido',
    multitudes: ['fila', 'fila_vuelta', 'gente'],
    camara: [
      { pos: [-6.6, 1.5, 3.2], mira: [-1.0, 1.1, -1.6], focal: 24, empuje: 0.02 },
      { t: 'p147', pos: [-3.6, 1.4, 3.4], mira: [6.5, 1.2, -2.5], focal: 24, mov: 'suave', dur: 2.2, empuje: 0.02 },
    ],
    actores: {
      taquero: { en: 'taquero', mira: 'der', pose: 'celebrar', expresion: 'contento', escala: 1,
        acciones: [{ t: 'p148', bote: true }] },
    },
    efectos: [
      { tipo: 'humo', en: 'comal', t: 'p144', dur: 9, escala: 1.4 },
    ],
  },

  // 20 · «sin probar nada, ya sabes que es buena» — primer plano del transeúnte
  {
    plato: 'taqueria', de: 'p153', luz: 'atardecer', transicion: 'corte',
    multitudes: ['fila', 'fila_vuelta', 'gente'],
    camara: [
      { a: 'transeunte', plano: 'primer', lado: 55, altura: -2, focal: 50, empuje: 0.04 },
      { t: 'p158', pos: [0.2, 1.4, 3.2], mira: [4.4, 1.2, -0.6], focal: 34, mov: 'suave', dur: 0.8, empuje: 0.03 },
    ],
    actores: {
      transeunte: { en: 'transeunte', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p157', pose: 'sostener', expresion: 'contento', bote: true },
          { t: 'p158', anda: [5.5, 0, -0.85], dur: 2.3 },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'transeunte', t: 'p157' },
    ],
  },

  // 21 · «Eso es prueba social: si tanta gente confía, tiene que ser de verdad.» — banco, interior frío
  {
    plato: 'banco', de: 'p161', luz: 'interior_frio', transicion: 'corte',
    camara: [
      { a: 'millonario', plano: 'medio', lado: -14, altura: 2, focal: 35, empuje: 0.05 },
      { t: 'p166', pos: [-2.4, 1.6, 7.4], mira: [0.2, 0.9, 1.5], focal: 26, empuje: 0.08, dur: 0.35 },
    ],
    actores: {
      millonario: { en: [-0.1, 0, 3.3], mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p163', bote: true }, { t: 'p166', bote: true }, { t: 'p170', bote: true }] },
      cajero1:    { en: 'cajero1', miraA: 'millonario', expresion: 'contento', acciones: [{ t: 'p168', expresion: 'guino' }] },
      cajero2:    { en: 'cajero2', miraA: 'millonario', expresion: 'contento' },
      apostador1: { en: [-1.6, 0, 1.5], miraA: 'millonario', expresion: 'contento' },
      apostador2: { en: [2.3, 0, 1.4], miraA: 'millonario', expresion: 'contento', acciones: [{ t: 'p169', expresion: 'pillo' }] },
      mensajero:  { en: [2.2, 0, 2.6], miraA: 'millonario', expresion: 'contento', acciones: [{ t: 'p170', expresion: 'pillo' }] },
    },
    efectos: [
      { tipo: 'onda', sobre: 'millonario', t: 'p167' },
    ],
    alFotograma(_, { piezas }) {
      if (piezas.maletin) piezas.maletin.visible = false;
    },
  },
];
