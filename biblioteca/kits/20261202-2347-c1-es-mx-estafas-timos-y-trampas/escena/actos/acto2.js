// acto2 · planos 6-9 (palabras 49-87): «me están demandando», el juzgado y el primer préstamo (planos.md).
export default [
  // 6 · «No puedo. Me están demandando.»
  { plato: 'salon', de: 'p49', multitudes: [],
    camara: [{ a: 'ella', plano: 'primer', lado: -12, empuje: 0.07 }],
    actores: { ella: { en: [-0.45, 0, -1.7], mira: 'der', pose: 'encoger', expresion: 'triste', habla: ['p49', 'p53f'],
                       acciones: [{ t: 'p53+0.15', expresion: 'pillo' }] } } },

  // 7 · «Y es verdad: dos sobrinos del millonario reclaman la herencia,»
  { plato: 'juzgado', de: 'p54', transicion: 'barrido',
    camara: [
      { pos: [0.6, 2.4, 6.9], mira: [0, 1.4, -2.4], focal: 24, empuje: 0.03 },
      { t: 'p57', a: ['sobrino1', 'sobrino2'], plano: 'americano', lado: -15 },
    ],
    actores: {
      juez: { en: 'juez', expresion: 'serio' },
      ella: { en: 'ella', mira: 'der', expresion: 'nervioso', pose: 'encoger' },
      abogado1: { en: 'abogado1', mira: 'der', expresion: 'sospecha' },
      abogado2: { en: 'abogado2', mira: 'izq', pose: 'arriba', objeto: 'pergamino', expresion: 'grito' },
      sobrino1: { en: 'sobrino1', mira: 'izq', pose: 'jarras', expresion: 'enfado', acciones: [{ t: 'p58', bote: true }, { t: 'p61', pose: 'senalar' }] },
      sobrino2: { en: 'sobrino2', mira: 'izq', pose: 'cruzados', expresion: 'enfado', acciones: [{ t: 'p61', pose: 'senalar', bote: true }] },
    },
    efectos: [
      { tipo: 'polvo', en: [2.5, 0.8, -1.3], t: 'p58' },
      { tipo: 'enfado', junto: 'sobrino1', t: 'p61', dir: 1 },
    ] },

  // 8 · «y mientras dure el juicio, la caja no se abre.»
  { plato: 'juzgado', de: 'p64',
    camara: [
      { a: 'juez', plano: 'medio', altura: -10, focal: 40, empuje: 0.05 },
      { t: 'p69', a: 'caja', plano: 'medio', lado: 8 },
    ],
    actores: {
      juez: { en: 'juez', pose: 'arriba', objeto: 'martillo', expresion: 'serio',
              acciones: [{ t: 'p68', pose: 'abajo', expresion: 'enfado', bote: true }, { t: 'p70', pose: 'alto' }] },
    },
    sacudidas: [{ t: 'p68', fuerza: 1.2 }],
    efectos: [
      { tipo: 'destello', junto: 'juez', t: 'p68' },
      { tipo: 'onda', en: [0, 1.0, -1.3], t: 'p72' },
    ] },

  // 9 · «El banquero ve a los abogados, ve el juzgado, y le presta tres millones.»
  { plato: 'juzgado', de: 'p74',
    camara: [
      { a: 'banquero', plano: 'americano', lado: -30, empuje: 0.03 },
      { t: 'p80', a: 'banquero', plano: 'conjunto', lado: -20 },
      { t: 'p84', a: ['banquero', 'ella'], plano: 'medio', lado: -10 },
    ],
    actores: {
      banquero: { en: 'banquero', espaldas: true, expresion: 'sospecha', objeto: 'maletin',
                  acciones: [{ t: 'p80', expresion: 'sorpresa' }, { t: 'p84', espaldas: false, mira: 'izq', pose: 'ofrecer', expresion: 'contento' }] },
      ella: { en: 'ella_galeria', mira: 'der', expresion: 'pillo', acciones: [{ t: 'p85', expresion: 'codicia', pose: 'sostener' }] },
      abogado1: { en: 'abogado1', mira: 'der', pose: 'senalar', expresion: 'enfado' },
      abogado2: { en: 'abogado2', mira: 'izq', pose: 'senalar', expresion: 'grito', acciones: [{ t: 'p79', bote: true }] },
      sobrino1: { en: 'sobrino1', mira: 'izq', expresion: 'enfado' },
      sobrino2: { en: 'sobrino2', mira: 'izq', expresion: 'enfado' },
      juez: { en: 'juez', expresion: 'aburrido' },
    },
    efectos: [{ tipo: 'billetes', actor: 'banquero', ancla: 'manoDer', t: 'p86', n: 16 }] },
];
