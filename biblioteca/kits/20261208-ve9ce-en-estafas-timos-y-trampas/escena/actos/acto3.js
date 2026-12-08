// acto3 · planos 10-14 (palabras 88-126): la fila, la mansión, la ópera, pagar con el siguiente, los tribunales (planos.md).
export default [
  // 10 · «Detrás, hacen fila los demás.»
  { plato: 'calle', de: 'p88', transicion: 'barrido',
    camara: [
      { pos: [4.4, 1.7, 21], mira: [1.6, 2.2, -6], focal: 30, empuje: 0 },
      { t: 'p89', pos: [4.4, 1.9, 5.5], mira: [0.6, 2.2, -6], focal: 28, mov: 'suave', dur: 1.5 },
    ],
    actores: { ella: { en: 'ella', pose: 'sostener', objeto: 'maletin', expresion: 'codicia', acciones: [{ t: 'p91', bote: true }] } } },

  // 11 · «Ella se compra una mansión»
  { plato: 'calle', de: 'p94', luz: 'atardecer',
    camara: [{ pos: [0.3, 0.7, 7], mira: [0, 6.5, -6], focal: 24, empuje: 0.04 }],
    actores: { ella: { en: 'ella', pose: 'celebrar', expresion: 'risa', acciones: [{ t: 'p97', salta: 0.3 }] } },
    efectos: [{ tipo: 'brillos', en: [0, 9, -5], t: 'p97', n: 16, escala: 2.5 }] },

  // 12 · «y un palco en la ópera.»
  { plato: 'opera', de: 'p99',
    camara: [{ pos: [0.4, 1.2, 4.2], mira: [0, 1.5, -6], focal: 28, empuje: 0.06 }],
    actores: { ella: { en: 'ella', pose: 'sostener', objeto: 'lupa', expresion: 'orgulloso', acciones: [{ t: 'p102', bote: true }] } },
    efectos: [{ tipo: 'notas', junto: 'ella', t: 'p100', dir: 1 }] },

  // 13 · «Si alguien reclama su dinero, le paga con el del siguiente.»
  { plato: 'calle', de: 'p105', luz: 'atardecer', transicion: 'fundido',
    camara: [{ a: ['ella', 'primero', 'segundo'], plano: 'americano', lado: 0, empuje: 0.04 }],
    actores: {
      ella: { en: 'ella', mira: 'der', expresion: 'pillo',
              acciones: [{ t: 'p113', objeto: 'maletin', pose: 'sostener' }, { t: 'p115', objeto: null, pose: 'ofrecer', expresion: 'contento' }] },
      primero: { en: 'primero', mira: 'izq', pose: 'senalar', expresion: 'enfado',
                 acciones: [{ t: 'p115', pose: 'sostener', objeto: 'maletin', expresion: 'contento', bote: true }] },
      segundo: { en: 'segundo', mira: 'izq', pose: 'sostener', objeto: 'maletin', expresion: 'contento',
                 acciones: [{ t: 'p113', objeto: null, pose: 'encoger', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'enfado', junto: 'primero', t: 'p106', dir: 1 },
      { tipo: 'billetes', actor: 'primero', ancla: 'manoDer', t: 'p115', n: 12 },
    ] },

  // 14 · «Y el juicio sube por todos los tribunales de Francia: veinte años.»
  { plato: 'tribunales', de: 'p118', transicion: 'fundido',
    luz: { de: 'atardecer', a: 'noche', desde: 'p120', hasta: 'p128' },
    camara: [
      { pos: [0, 3.2, 7.5], mira: [0, 3.4, -6], focal: 26, empuje: 0 },
      { t: 'p119', pos: [0, 8.5, -6.5], mira: [-1, 8.6, -22], focal: 28, mov: 'suave', dur: 2.8 },
    ],
    actores: {
      ella: { en: [-0.6, 2.5, -5.5], expresion: 'enfado', objeto: 'pergamino', pose: 'sostener',
              acciones: [{ t: 'p118', anda: [-0.6, 5, -13.4], dur: 2.6 }] },
      sobrino1: { en: [0.5, 2.5, -5.0], expresion: 'enfado', pose: 'senalar',
                  acciones: [{ t: 'p118', anda: [0.5, 5, -12.9], dur: 2.6 }] },
      sobrino2: { en: [1.4, 2.5, -4.8], expresion: 'enfado', objeto: 'pergamino', pose: 'sostener',
                  acciones: [{ t: 'p118', anda: [1.5, 5, -12.7], dur: 2.6 }] },
      juez1: { en: 'juez1', expresion: 'aburrido' },
      juez2: { en: 'juez2', expresion: 'aburrido' },
      juez3: { en: 'juez3', expresion: 'aburrido', acciones: [{ t: 'p126', expresion: 'dormido' }] },
    },
    efectos: [{ tipo: 'zetas', sobre: 'juez3', t: 'p126', hasta: 'p128f' }] },
];
