// acto2 — la burla: planos 6-10 (p45 a p78). Soporte de Intel, la sala de dirección (jefe y usuario) y el grito del profesor.
export default [
  // 6 · p45–p55 · "He told Intel its chip was broken. They brushed him off."
  {
    plato: 'soporte', de: 'p45', transicion: 'fundido',
    camara: [{ a: 'tecnico', plano: 'medio', lado: 10, focal: 35, empuje: 0.05 }],
    actores: {
      tecnico: {
        en: 'tec', mira: 'izq', pose: 'llamar', objeto: 'telefono', mano: 'der', expresion: 'serio',
        acciones: [
          { t: 'p49', expresion: 'pensativo' },
          { t: 'p52', pose: 'encoger', expresion: 'aburrido', objeto: null, mira: 'der' },
          { t: 'p53', pose: 'saludar' },
        ],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'tecnico', t: 'p53', hasta: 'p55f' }],
  },

  // 7 · p56–p63 · "It's an extremely minor technical problem," they said.
  {
    plato: 'intel', de: 'p56', multitudes: [],
    camara: [{ a: 'jefe', plano: 'medio', lado: -10, focal: 35, empuje: 0.05 }],
    actores: {
      jefe: {
        en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: ['p56', 'p63f'],
        acciones: [
          { t: 'p58', pose: 'abrir' },
          { t: 'p60', expresion: 'risa' },
          { t: 'p62', pose: 'saludar' },
        ],
      },
    },
  },

  // 8 · p64–p70 · "The average spreadsheet user would hit it"
  {
    plato: 'intel', de: 'p64', multitudes: [],
    camara: [{ a: 'usuario', plano: 'medio', lado: 12, focal: 35, desplaza: [-0.12, 0], empuje: 0.04 }],
    actores: {
      usuario: {
        en: 'usuario', mira: 'der', pose: 'teclear', expresion: 'aburrido',
        acciones: [{ t: 'p68', expresion: 'dormido', pose: 'abajo' }],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'usuario', t: 'p69', hasta: 'p70f' }],
  },

  // 9 · p71–p75 · "once every twenty-seven thousand years"
  {
    plato: 'intel', de: 'p71', multitudes: [],
    camara: [
      { a: [-0.45, 1.25, -1.4], plano: 'conjunto', lado: -8, focal: 30, empuje: 0.02 },
      { t: 'p73', a: [-0.45, 1.55, -1.8], plano: 'conjunto', lado: -6, focal: 30, desplaza: [0, 0.1], empuje: 0.03 },
    ],
    actores: {
      jefe: {
        en: [-1.0, 0, -0.2], mira: 'der', pose: 'jarras', expresion: 'risa', habla: ['p71', 'p75f'],
        acciones: [{ t: 'p73', bote: true }, { t: 'p74', tiembla: true, dur: 1.2 }],
      },
    },
    efectos: [{ tipo: 'brillos', en: 'monitor', t: 'p73', dur: 1.5 }],
    sacudidas: [{ t: 'p74', fuerza: 1.2 }],
  },

  // 10 · p76–p78 · "Twenty-seven thousand years?"
  {
    plato: 'oficina', de: 'p76',
    camara: [{ a: 'profesor', plano: 'primer', focal: 40, empuje: 0.06 }],
    actores: {
      profesor: { en: 'prof', mira: 'der', pose: 'taparse', expresion: 'grito', habla: ['p76', 'p78f'] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'profesor', t: 'p76' }],
    sacudidas: [{ t: 'p76', fuerza: 1.4 }],
  },
];
