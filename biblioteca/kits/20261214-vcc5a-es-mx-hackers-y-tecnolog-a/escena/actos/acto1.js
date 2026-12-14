// acto1 — gancho y situación: planos 1–5 (p0–p44, 0 a 11.30 s). Siguiente acto: p45.
export default [
  // 1 · p0–p6 · el ordenador nuevo con su ✗ y el profesor sospechando; en p5 sorpresa y ráfaga a su cara
  {
    plato: 'oficina', de: 0,
    camara: [
      { pos: [0.3, 1.35, 1.1], mira: [0.3, 1.2, -1.9], focal: 35, empuje: 0.07 },
      { t: 'p6', a: 'profesor', plano: 'medio', focal: 40, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      profesor: {
        en: [0.75, 0, -1.9], mira: 'izq', pose: 'senalar', expresion: 'sospecha',
        acciones: [{ t: 'p4', expresion: 'sorpresa', bote: true }],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'profesor', t: 'p6' }],
  },

  // 2 · p7–p13 · el jefe de Intel, hombros encogidos y sonrisa, bajo el cartel INTEL
  {
    plato: 'intel', de: 'p8', transicion: 'destello',
    camara: [
      { pos: [-0.8, 1.65, 2.25], mira: [0, 1.55, -1.6], focal: 35, empuje: 0.05 },
    ],
    actores: {
      jefe: {
        en: 'jefe', mira: 'der', pose: 'encoger', expresion: 'pillo',
        acciones: [{ t: 'p15', expresion: 'risa', bote: true }],
      },
    },
  },

  // 3 · p14–p26 · el profesor teclea en su despacho; en p23 la cámara se acerca al ordenador nuevo
  {
    plato: 'oficina', de: 'p17',
    camara: [
      { pos: [1.5, 1.55, 2.1], mira: [0.8, 1.25, -2.4], focal: 35, empuje: 0.05 },
      { t: 'p24', pos: [0.3, 1.4, 0.2], mira: [0.25, 1.2, -2.3], focal: 35, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      profesor: { en: [0.55, 0, -1.9], mira: 'izq', pose: 'teclear', expresion: 'contento' },
    },
    efectos: [{ tipo: 'brillos', en: 'pc_nuevo', t: 'p27', dur: 1 }],
  },

  // 4 · p27–p33 · la pantalla con 1.33373 y la hoja con 1.33382 tachada; luego el profesor, que se rasca
  {
    plato: 'oficina', de: 'p28',
    camara: [
      { pos: [-0.3, 1.2, -0.1], mira: [-0.35, 0.95, -2.5], focal: 35, empuje: 0.06 },
      { t: 'p31', a: 'profesor', plano: 'medio', focal: 40, empuje: 0.06, dur: 0.3 },
    ],
    actores: {
      profesor: {
        en: [0.55, 0, -1.9], mira: 'izq', pose: 'rascar', expresion: 'sospecha',
        acciones: [{ t: 'p31', expresion: 'sospecha', bote: true }],
      },
    },
    efectos: [{ tipo: 'sudor', sobre: 'profesor', t: 'p32', hasta: 'p33f' }],
    sacudidas: ['p33'],
  },

  // 5 · p34–p44 · el profesor se culpa; "old computer": ráfaga al ordenador viejo (✓) y vuelta a él con la idea
  {
    plato: 'oficina', de: 'p34',
    camara: [
      { a: 'profesor', plano: 'medio', focal: 40, empuje: 0.05 },
      { t: 'p38', a: 'pc_viejo', plano: 'medio', focal: 35, empuje: 0.05, dur: 0.35 },
      { t: 'p43', a: 'profesor', plano: 'medio', focal: 40, empuje: 0.06, dur: 0.35 },
    ],
    actores: {
      profesor: {
        en: [0.55, 0, -1.9], mira: 'izq', pose: 'taparse', expresion: 'triste',
        acciones: [{ t: 'p43', pose: 'senalar', expresion: 'sorpresa', bote: true }],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'pc_viejo', t: 'p42', dur: 1 },
      { tipo: 'bombilla', sobre: 'profesor', t: 'p43' },
    ],
  },
];
