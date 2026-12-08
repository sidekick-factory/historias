// Acto 3 · la escalada: el soborno (planos 11–14, p89–p120). El rincón de la ventana del hotel, de noche.
const NOCHE = { base: 'noche', grado: { exposicion: 0.8, vineta: 0.34 } };
const AMERICANO = { pos: [2.7, 1.45, 0.3], mira: [2.7, 1.35, -2.75], focal: 35 };

export default [
  // 11 · «Entonces él hace una locura: baja la voz,»
  {
    plato: 'hotel', de: 'p89', luz: NOCHE, transicion: 'fundido',
    camara: [
      { ...AMERICANO, empuje: 0.08 },
      { t: 'p90', pos: [2.4, 1.5, -0.75], mira: [2.2, 1.5, -2.75], focal: 35, dur: 0.3, empuje: 0.06 },   // crítica: «él» es el conde
      { t: 'p94', pos: [2.7, 1.38, -0.4], mira: [2.7, 1.4, -2.75], focal: 35, mov: 'suave', dur: 0.9, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'frotar', expresion: 'pillo', habla: ['p94', 'p96f'],
        acciones: [
          { t: 'p91', cara: [-0.8, 0.1], expresion: 'sospecha' },      // mira por encima del hombro, solo con los ojos (sin girar la tarjeta)
          { t: 'p93', cara: [0.6, 0], expresion: 'pillo', pose: 'llamar' },
          { t: 'p94', inclinacion: 22, pose: 'pensar', cara: [0.6, -0.2] },   // se inclina al oído del chatarrero
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sospecha', pose: 'cruzados',
        acciones: [
          { t: 'p93', expresion: 'sorpresa', bote: true },
          { t: 'p95', inclinacion: 8, expresion: 'pensativo', pose: 'llamar' },  // acerca la oreja
        ] },
    },
  },

  // 12 · «le confiesa que gana poquísimo y que,»
  {
    plato: 'hotel', de: 'p97', luz: NOCHE,
    camara: [
      { pos: [2.55, 1.25, -1.15], mira: [2.33, 1.35, -2.75], focal: 35, empuje: 0.05 },
      { t: 'p101', pos: [2.52, 1.27, -1.35], mira: [2.33, 1.37, -2.75], focal: 35, empuje: 0.1 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'abajo', expresion: 'triste', habla: ['p97', 'p103f'],
        acciones: [
          { t: 'p100', pose: 'alto', objeto: 'moneda', mano: 'der', expresion: 'triste' },   // la única moneda
          { t: 'p101', pose: 'encoger', expresion: 'llorando' },
          { t: 'p102', expresion: 'triste', pose: 'alto' },
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'pensativo' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'conde', t: 'p101', hasta: 'p103f' },
    ],
  },

  // 13 · «con una ayudita, el contrato es suyo.»
  {
    plato: 'hotel', de: 'p104', luz: NOCHE,
    camara: [
      { ...AMERICANO, empuje: 0.05 },
      { t: 'p106', pos: [2.5, 1.3, -1.0], mira: [2.35, 1.3, -2.75], focal: 35, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'frotar', expresion: 'pillo', habla: ['p104', 'p110f'],
        acciones: [
          { t: 'p105', expresion: 'guino', inclinacion: 6 },
          { t: 'p107', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'pillo' },   // y le enseña el contrato
          { t: 'p109', expresion: 'guino', bote: true },
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sospecha',
        acciones: [
          { t: 'p107', expresion: 'sorpresa', bote: true },
          { t: 'p109', expresion: 'codicia' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'conde', ancla: 'manoDer', t: 'p108', dur: 1.2 },
    ],
  },

  // 14 · «¿Un estafador pidiendo soborno? Parece lo más tonto del mundo.»
  {
    plato: 'hotel', de: 'p111', luz: NOCHE,
    camara: [
      { a: ['conde', 'chatarrero'], plano: 'medio', balanceo: -10, empuje: 0.06 },
      { t: 'p115', a: 'chatarrero', plano: 'primer', lado: 12, balanceo: 8, empuje: 0.09 },
    ],
    sacudidas: ['p111'],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p114', expresion: 'codicia' }] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sorpresa',
        acciones: [
          { t: 'p113', bote: true },
          { t: 'p117', expresion: 'pensativo', pose: 'rascar' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'chatarrero', t: 'p111', escala: 1.6, hasta: 'p120f' },
    ],
  },
];
