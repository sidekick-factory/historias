// Acto 3 · la escalada: el soborno (planos 11–14, p89–p120). El rincón de la ventana del hotel, de noche.
const NOCHE = { base: 'noche', grado: { exposicion: 0.8, vineta: 0.34 } };
const AMERICANO = { pos: [2.7, 1.45, 0.3], mira: [2.7, 1.35, -2.75], focal: 35 };

export default [
  // 11 · «Entonces él hace una locura: baja la voz,»
  {
    plato: 'hotel', de: 'p90', luz: NOCHE, transicion: 'fundido',
    camara: [
      { ...AMERICANO, empuje: 0.08 },
      { t: 'p91', pos: [2.4, 1.5, -0.75], mira: [2.2, 1.5, -2.75], focal: 35, dur: 0.3, empuje: 0.06 },   // crítica: «él» es el conde
      { t: 'p95', pos: [2.7, 1.38, -0.4], mira: [2.7, 1.4, -2.75], focal: 35, mov: 'suave', dur: 0.9, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'frotar', expresion: 'pillo', habla: ['p95', 'p97f'],
        acciones: [
          { t: 'p92', cara: [-0.8, 0.1], expresion: 'sospecha' },      // mira por encima del hombro, solo con los ojos (sin girar la tarjeta)
          { t: 'p94', cara: [0.6, 0], expresion: 'pillo', pose: 'llamar' },
          { t: 'p95', inclinacion: 22, pose: 'pensar', cara: [0.6, -0.2] },   // se inclina al oído del chatarrero
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sospecha', pose: 'cruzados',
        acciones: [
          { t: 'p94', expresion: 'sorpresa', bote: true },
          { t: 'p96', inclinacion: 8, expresion: 'pensativo', pose: 'llamar' },  // acerca la oreja
        ] },
    },
  },

  // 12 · «le confiesa que gana poquísimo y que,»
  {
    plato: 'hotel', de: 'p98', luz: NOCHE,
    camara: [
      { pos: [2.55, 1.25, -1.15], mira: [2.33, 1.35, -2.75], focal: 35, empuje: 0.05 },
      { t: 'p102', pos: [2.52, 1.27, -1.35], mira: [2.33, 1.37, -2.75], focal: 35, empuje: 0.1 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'abajo', expresion: 'triste', habla: ['p98', 'p104f'],
        acciones: [
          { t: 'p101', pose: 'alto', objeto: 'moneda', mano: 'der', expresion: 'triste' },   // la única moneda
          { t: 'p102', pose: 'encoger', expresion: 'llorando' },
          { t: 'p103', expresion: 'triste', pose: 'alto' },
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'pensativo' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'conde', t: 'p102', hasta: 'p104f' },
    ],
  },

  // 13 · «con una ayudita, el contrato es suyo.»
  {
    plato: 'hotel', de: 'p105', luz: NOCHE,
    camara: [
      { ...AMERICANO, empuje: 0.05 },
      { t: 'p107', pos: [2.5, 1.3, -1.0], mira: [2.35, 1.3, -2.75], focal: 35, empuje: 0.06 },
    ],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'frotar', expresion: 'pillo', habla: ['p105', 'p111f'],
        acciones: [
          { t: 'p106', expresion: 'guino', inclinacion: 6 },
          { t: 'p108', pose: 'sostener', objeto: 'pergamino', mano: 'der', expresion: 'pillo' },   // y le enseña el contrato
          { t: 'p110', expresion: 'guino', bote: true },
        ] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sospecha',
        acciones: [
          { t: 'p108', expresion: 'sorpresa', bote: true },
          { t: 'p110', expresion: 'codicia' },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'conde', ancla: 'manoDer', t: 'p109', dur: 1.2 },
    ],
  },

  // 14 · «¿Un estafador pidiendo soborno? Parece lo más tonto del mundo.»
  {
    plato: 'hotel', de: 'p113', luz: NOCHE,
    camara: [
      { a: ['conde', 'chatarrero'], plano: 'medio', balanceo: -10, empuje: 0.06 },
      { t: 'p118', a: 'chatarrero', plano: 'primer', lado: 12, balanceo: 8, empuje: 0.09 },
    ],
    sacudidas: ['p113'],
    actores: {
      conde: { en: 'rincon_conde', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p116', expresion: 'codicia' }] },
      chatarrero: { en: 'rincon_chatarrero', mira: 'izq', expresion: 'sorpresa',
        acciones: [
          { t: 'p115', bote: true },
          { t: 'p120', expresion: 'pensativo', pose: 'rascar' },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'chatarrero', t: 'p113', escala: 1.6, hasta: 'p124f' },
    ],
  },
];
