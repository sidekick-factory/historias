// ACTO 3 · el giro y la pregunta (p86–p119, 25,7–35,6 s). Aula + gradas.
export default [
  // 11 · p86–p91 · «Twenty-one dollars, for a twenty-dollar bill.»
  // El billete en primer plano y, a su lado, la calculadora con «$21» (se acerca a la tarima para que quepan juntos).
  { plato: 'aula', de: 'p92', luz: 'atardecer',
    camara: [
      { pos: [1.7, 1.6, 0.0], mira: [1.7, 1.4, -2.4], focal: 30, empuje: 0.05 },
      { t: 'p95', a: 'prof', plano: 'medio', apunta: 0.95, desplaza: [-0.14, 0], dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      prof: { en: 'prof', mira: 'der', pose: 'arriba', objeto: 'billete', mano: 'der', expresion: 'pillo',
        acciones: [{ t: 'p95', expresion: 'contento', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'prof', ancla: 'manoDer', t: 'p92', dur: 1.4 },
      { tipo: 'brillos', en: [2.15, 1.3, -1.9], t: 'p93', dur: 1.2, escala: 0.8 },
    ],
    alFotograma(_, { piezas }) {
      const c = piezas.calc;
      if (c) c.position.set(2.15, 0.5, -2.0);
    } },

  // 12 · p92–p103 · «Nobody's laughing anymore. Fifty. Ninety. One hundred and fifty. Both are sweating.»
  { plato: 'gradas', de: 'p99', luz: 'atardecer', multitudes: ['publico_miedo'],
    camara: [
      { pos: [0, 2.0, 5.2], mira: [0, 1.5, -1], focal: 24, empuje: 0.03 },
      { t: 'p103', a: 'tito', plano: 'primer', apunta: 0.88, mov: 'corte', empuje: 0.06 },
      { t: 'p103', a: 'ruben', plano: 'primer', apunta: 0.88, mov: 'corte', empuje: 0.06 },
      { t: 'p108', a: ['ruben', 'tito'], plano: 'medio', apunta: 0.8, focal: 40, mov: 'corte', empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'abajo', expresion: 'miedo',
        habla: ['p103', 'p103f'],
        acciones: [
          { t: 'p103', expresion: 'nervioso', bote: true },
          { t: 'p108', expresion: 'miedo', tiembla: true, dur: 2.0 },
        ] },
      tito: { en: 'tito', mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        habla: [['p103', 'p103f'], ['p104', 'p107f']],
        acciones: [
          { t: 'p103', bote: true },
          { t: 'p104', expresion: 'miedo', bote: true },
          { t: 'p108', tiembla: true, dur: 2.0 },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', en: [0, 2.6, 0.2], t: 'p99', escala: 1.6 },
      { tipo: 'sudor', sobre: 'tito', t: 'p103', hasta: 'p104' },
      { tipo: 'sudor', sobre: 'ruben', t: 'p103', hasta: 'p105' },
      { tipo: 'sudor', sobre: 'ruben', t: 'p108', hasta: 'p110', n: 12, escala: 1.4 },
      { tipo: 'sudor', sobre: 'tito', t: 'p108', hasta: 'p110', n: 12, escala: 1.4, semilla: 5 },
    ] },

  // 13 · p104–p107 · «The professor just smiles.»
  { plato: 'aula', de: 'p110', luz: 'atardecer', transicion: { tipo: 'fundido', fotogramas: 5 },
    camara: [
      { a: 'prof', plano: 'medio', apunta: 0.8, empuje: 0.05 },
    ],
    actores: {
      prof: { en: 'prof', mira: 'der', pose: 'frotar', objeto: 'billete', mano: 'der', expresion: 'pillo',
        habla: ['p110', 'p113f'],
        acciones: [{ t: 'p113', expresion: 'risa', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'prof', ancla: 'manoDer', t: 'p111', dur: 1.2 },
    ] },

  // 14 · p108–p119 · «So why would smart people pay more than twenty for a twenty?»
  { plato: 'gradas', de: 'p114', multitudes: ['publico'],
    luz: { de: 'atardecer', a: 'noche', desde: 'p118', hasta: 'p124' },
    camara: [
      { a: ['ruben', 'tito'], plano: 'medio', apunta: 0.8, focal: 40, empuje: 0.05 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p120', pose: 'rascar', bote: true }] },
      tito: { en: 'tito', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p122', pose: 'rascar', bote: true }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'ruben', t: 'p116' },
      { tipo: 'interrogacion', sobre: 'tito', t: 'p119' },
    ] },
];
