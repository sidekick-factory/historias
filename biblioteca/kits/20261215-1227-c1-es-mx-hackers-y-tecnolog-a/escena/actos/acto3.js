// acto3 — la escalada: planos 12 a 15 (p110 a p144)
export default [
  // 12 · sótano de noche: el cartel «9,97 DM», billetes cayendo, gafas señalando
  { plato: 'sotano', de: 'p110', luz: 'noche',
    camara: [
      { pos: [0.6, 1.3, 2.9], mira: [0.6, 1.3, -1.2], focal: 36, empuje: 0.03 },
    ],
    actores: {
      gafas: { en: [0.2, 0, -0.9], mira: 'der', pose: 'senalar', expresion: 'risa', habla: false,
        acciones: [{ t: 'p113', expresion: 'pillo' }] },
      melena: { en: [-0.95, 0, -0.5], mira: 'der', expresion: 'contento', pose: 'jarras',
        acciones: [{ t: 'p115', expresion: 'codicia' }] },
    },
    efectos: [
      { tipo: 'billetes', en: [1.15, 2.3, -1.75], t: 'p112', hasta: 'p117f', n: 16 },
      { tipo: 'brillos', en: [1.15, 1.5, -1.6], t: 'p110', dur: 1.2 },
    ],
    alFotograma: (t, { piezas }) => { piezas.precio.scale.setScalar(1.5); } },

  // 13 · pasa la noche: relé sin parar, reloj rápido, los dos dormidos en el sofá
  { plato: 'sotano', de: 'p118', luz: { de: 'noche', a: 'amanecer', desde: 'p125', hasta: 'p129f' },
    camara: [
      { a: 'rele', alto: 0.8, lado: -25, altura: 12, focal: 40, empuje: 0.06 },
      { t: 'p123', a: 'reloj', alto: 1.6, focal: 40, mov: 'corte', empuje: 0.05 },
      { t: 'p126', a: 'sofa', alto: 3.0, lado: 8, apunta: 0.55, focal: 35, mov: 'corte', empuje: 0.04 },
    ],
    actores: {
      melena: { en: [-2.5, 0.12, -2.15], mira: 'der', agachado: true, expresion: 'dormido', inclinacion: 10 },
      gafas: { en: [-1.85, 0.12, -2.15], mira: 'izq', agachado: true, expresion: 'dormido', inclinacion: -10 },
    },
    efectos: [
      { tipo: 'onda', en: 'rele', t: 'p118', dur: 0.5 },
      { tipo: 'onda', en: 'rele', t: 'p120', dur: 0.5 },
      { tipo: 'onda', en: 'rele', t: 'p122', dur: 0.5 },
      { tipo: 'zetas', sobre: 'melena', t: 'p124', hasta: 'p129f' },
      { tipo: 'zetas', sobre: 'gafas', t: 'p125', hasta: 'p129f' },
    ] },

  // 14 · banco de noche: la factura, el banquero dormido que duda
  { plato: 'banco', de: 'p130', luz: 'noche', transicion: 'barrido',
    camara: [
      { a: ['factura', 'banquero'], alto: 2.9, apunta: 0.5, lado: 6, altura: 14, focal: 35, empuje: 0.05 },
      { t: 'p133', a: 'factura', alto: 2.0, apunta: 0.5, lado: 6, altura: 24, focal: 35, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      banquero: { en: 'banquero', mira: 'der', expresion: 'dormido', pose: 'cruzados',
        acciones: [
          { t: 'p131', expresion: 'sorpresa', pose: 'pensar', bote: true },
          { t: 'p133', expresion: 'nervioso' },
        ] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'banquero', t: 'p130', hasta: 'p131' },
      { tipo: 'interrogacion', sobre: 'banquero', t: 'p131', hasta: 'p135f' },
    ] },

  // 15 · calle de noche azul: el vecino entra en la tienda «PÁGINA» y paga
  { plato: 'calle', de: 'p136', luz: 'noche', transicion: 'fundido',
    camara: [
      { pos: [-0.3, 1.4, 2.3], mira: [-0.1, 1.35, -1.8], focal: 32, empuje: 0.05 },
    ],
    actores: {
      melena: { en: 'tras_mostrador', mira: 'der', expresion: 'contento', pose: 'ofrecer' },
      vecino: { en: [-1.3, 0, -0.9], mira: 'der', objeto: 'moneda', expresion: 'contento',
        acciones: [
          { t: 'p136', anda: [0.3, 0, -1.0], dur: 3.2 },
          { t: 'p141', pose: 'ofrecer' },
        ] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'vecino', ancla: 'manoDer', t: 'p141', n: 8 },
    ] },
];
