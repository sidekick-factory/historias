// acto2 — la burla: planos 6-10 (p45 a p78). Soporte de Intel, la sala de dirección (jefe y usuario) y el grito del profesor.
export default [
  // 6 · p45–p55 · "He told Intel its chip was broken. They brushed him off."
  {
    plato: 'soporte', de: 'p47', transicion: 'fundido',
    camara: [{ a: 'tecnico', plano: 'medio', lado: 10, focal: 35, empuje: 0.05 }],
    actores: {
      tecnico: {
        en: 'tec', mira: 'izq', pose: 'llamar', objeto: 'telefono', mano: 'der', expresion: 'serio',
        acciones: [
          { t: 'p51', expresion: 'pensativo' },
          { t: 'p54', pose: 'encoger', expresion: 'aburrido', objeto: null, mira: 'der' },
          { t: 'p55', pose: 'saludar' },
        ],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'tecnico', t: 'p55', hasta: 'p57f' }],
  },

  // 7 · p56–p63 · "It's an extremely minor technical problem," they said.
  {
    plato: 'intel', de: 'p58', multitudes: [],
    camara: [{ a: 'jefe', plano: 'medio', lado: -10, focal: 35, empuje: 0.05 }],
    actores: {
      jefe: {
        en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: ['p58', 'p65f'],
        acciones: [
          { t: 'p60', pose: 'abrir' },
          { t: 'p62', expresion: 'risa' },
          { t: 'p64', pose: 'saludar' },
        ],
      },
    },
  },

  // 8 · p64–p70 · "The average spreadsheet user would hit it"
  {
    plato: 'intel', de: 'p66', multitudes: [],
    camara: [{ a: 'usuario', plano: 'medio', lado: 12, focal: 35, desplaza: [-0.12, 0], empuje: 0.04 }],
    actores: {
      usuario: {
        en: 'usuario', mira: 'der', pose: 'teclear', expresion: 'aburrido',
        acciones: [{ t: 'p70', expresion: 'dormido', pose: 'abajo' }],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'usuario', t: 'p71', hasta: 'p72f' }],
  },

  // 9 · p71–p75 · "once every twenty-seven thousand years"
  {
    plato: 'intel', de: 'p73', multitudes: [],
    camara: [
      { a: [-0.45, 1.25, -1.4], plano: 'conjunto', lado: -8, focal: 30, empuje: 0.02 },
      { t: 'p75', a: [-0.45, 1.55, -1.8], plano: 'conjunto', lado: -6, focal: 30, desplaza: [0, 0.1], empuje: 0.03 },
    ],
    actores: {
      jefe: {
        en: [-1.0, 0, -0.2], mira: 'der', pose: 'jarras', expresion: 'risa', habla: ['p73', 'p77f'],
        acciones: [{ t: 'p75', bote: true }, { t: 'p76', tiembla: true, dur: 1.2 }],
      },
    },
    efectos: [{ tipo: 'brillos', en: 'monitor', t: 'p75', dur: 1.5 }],
    sacudidas: [{ t: 'p76', fuerza: 1.2 }],
  },

  // 10 · p76–p78 · "Twenty-seven thousand years?"
  {
    plato: 'oficina', de: 'p78',
    camara: [{ a: 'profesor', plano: 'primer', focal: 40, empuje: 0.06 }],
    actores: {
      profesor: { en: 'prof', mira: 'der', pose: 'taparse', expresion: 'grito', habla: ['p78', 'p80f'] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'profesor', t: 'p78' }],
    sacudidas: [{ t: 'p78', fuerza: 1.4 }],
  },
];
