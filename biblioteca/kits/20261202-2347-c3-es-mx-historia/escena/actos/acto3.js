// acto3 (planos 12-16, p92-p128): la cadena vigilada de noche, el amanecer en la muralla, la flota dentro del puerto,
// la pregunta (¿cómo subes un barco a una colina?) y la fricción.
export default [
  // 12 · p92-p98 · La cadena, mientras, sigue vigilando el agua. (cadena, noche; el guardia duerme de pie)
  {
    plato: 'cadena', de: 'p92', transicion: 'fundido',
    luz: { base: 'noche', sol: { az: 174, el: 20, fuerza: 1.0 }, cielo: { tamDisco: 7.5, halo: 0.85 }, grado: { exposicion: 0.82, saturacion: 0.92 } },
    camara: [
      { pos: [-9.2, 1.7, 3.8], mira: [-12.3, 1.25, -0.9], focal: 26, empuje: 0.04 },
      { t: 'p96', pos: [-8.2, 2.0, 5.6], mira: [-12.4, 1.2, -1.0], focal: 24, mov: 'suave', dur: 1.8, empuje: 0.03 },
    ],
    actores: {
      guardia: { en: 'guardia', mira: 'der', pose: 'jarras', expresion: 'dormido',
        acciones: [{ t: 'p95', inclinacion: 4 }, { t: 'p97', inclinacion: -2 }] },
    },
    efectos: [
      { tipo: 'zetas', sobre: 'guardia', t: 'p94', hasta: 'p99', escala: 1.4 },
      { tipo: 'brillos', en: [-9, 0.9, -2], t: 'p96', dur: 2.2, n: 5, escala: 0.8 },
    ],
    alFotograma(_, { piezas }) { piezas.galera_ataque.visible = false; },
  },

  // 13 · p99-p103 · Al amanecer, hay setenta (muralla_mar, amanecer; el capitán se despereza y se queda helado)
  {
    plato: 'muralla_mar', de: 'p99', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { a: 'capitan', plano: 'americano', lado: 10, focal: 45, empuje: 0.05 },
      { t: 'p101', a: 'capitan', plano: 'americano', lado: 6, focal: 58, dur: 0.3, empuje: 0.05 },
    ],
    actores: {
      capitan: { en: 'capitan', mira: 'izq', pose: 'arriba', expresion: 'dormido',
        acciones: [
          { t: 'p100', expresion: 'neutro', bote: true },
          { t: 'p101', pose: 'taparse', expresion: 'sorpresa', mira: 'der', bote: true },
        ] },
    },
    efectos: [{ tipo: 'exclamacion', junto: 'capitan', t: 'p101', dir: 1, escala: 1.2 }],
    sacudidas: [{ t: 'p101', fuerza: 1.2 }],
  },

  // 14 · p104-p110 · barcos enemigos del lado equivocado de la cadena. (picado sobre la flota, la cadena al fondo)
  {
    plato: 'muralla_mar', de: 'p104', luz: 'amanecer',
    camara: [
      { pos: [0, 2.0, 3.8], mira: [0, 0.5, -20], focal: 22, empuje: 0 },
      { t: 'p104+0.25', pos: [0, 5.6, 2.4], mira: [0, -14, -27], focal: 24, dur: 0.5, empuje: 0.008 },
    ],
    actores: {
      defensor1: { en: [-1.2, 0, -0.2], mira: 'der', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p107', expresion: 'miedo', bote: true }] },
      defensor2: { en: [1.2, 0, -0.2], mira: 'izq', pose: 'abajo', expresion: 'sorpresa',
        acciones: [{ t: 'p108', expresion: 'miedo', bote: true }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'defensor1', t: 'p107', hasta: 'p111' },
      { tipo: 'sudor', sobre: 'defensor2', t: 'p108', hasta: 'p111' },
    ],
    alFotograma(_, { piezas }) { piezas.flota.visible = true; },
  },

  // 15 · p111-p118 · Espera, ¿cómo subes un barco a una colina? (colina, noche azul; contrapicado torcido)
  {
    plato: 'colina', de: 'p111',
    luz: { base: 'noche', sol: { az: 174, el: 17, fuerza: 1.0 }, cielo: { tamDisco: 7.5, halo: 0.85 }, niebla: { cerca: 40, lejos: 320 },
      ambiente: { cielo: [0.55, 0.7, 1.25], suelo: [0.4, 0.5, 0.95] } },
    camara: [
      { pos: [6.0, 5.4, 5.2], mira: [2.2, 7.0, 0.4], focal: 34, balanceo: -12, empuje: 0.05 },
      { t: 'p112', pos: [5.2, 5.45, 4.6], mira: [2.1, 7.1, 0.4], focal: 38, balanceo: -12, dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      remero1: { en: 'remero_q', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [{ t: 'p112', expresion: 'sospecha', bote: true }, { t: 'p115', expresion: 'pensativo' }] },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'remero1', t: 'p112', hasta: 'p119', escala: 1.8 }],
  },

  // 16 · p119-p128 · No hay que cargarlo: el gran enemigo es la fricción. (orilla de tierra; no pueden con la galera)
  {
    plato: 'colina', de: 'p119',
    camara: [
      { pos: [-19, 1.7, 11.5], mira: [-19, 0.6, 6.5], focal: 24, empuje: 0.04 },
      { t: 'p125', pos: [-18.9, 1.5, 10.8], mira: [-18.9, 0.55, 6.3], focal: 21, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      obrero1: { en: [-20.2, 0, 6.5], mira: 'der', pose: 'arriba', expresion: 'dolor',
        acciones: [{ t: 'p122', tiembla: true, dur: 2.2 }, { t: 'p125', cae: true, expresion: 'mareado' }] },
      remero2: { en: [-19, 0, 6.5], mira: 'der', pose: 'arriba', expresion: 'dolor',
        acciones: [{ t: 'p122', tiembla: true, dur: 2.2 }, { t: 'p125+0.1', cae: true, expresion: 'mareado' }] },
      obrero2: { en: [-17.8, 0, 6.5], mira: 'izq', pose: 'arriba', expresion: 'dolor',
        acciones: [{ t: 'p122', tiembla: true, dur: 2.2 }, { t: 'p125+0.05', cae: true, expresion: 'mareado' }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'remero2', t: 'p121', hasta: 'p125' },
      { tipo: 'sudor', sobre: 'obrero1', t: 'p122', hasta: 'p125' },
      { tipo: 'polvo', en: [-19, 0.15, 6.8], t: 'p125', escala: 2.4 },
    ],
    sacudidas: [{ t: 'p125', fuerza: 1.0 }],
  },
];
