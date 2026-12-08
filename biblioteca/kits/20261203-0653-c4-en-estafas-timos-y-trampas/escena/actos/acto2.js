// ACTO 2 · la burla y la subida de la puja (p47–p85, 13,4–25,7 s). Todo en «gradas» (la clase vista desde la tarima).
// Cada plano lleva UNA multitud. Luz: 6 y 7 la del plató (día); 8, 9 y 10 atardecer.
const LUZ8 = { base: 'atardecer', sol: { az: -65, el: 14 } };
export default [
  // 6 · p47–p58 · «The class laughs. "A twenty for a buck? That's free money, professor!"»
  { plato: 'gradas', de: 'p47', multitudes: ['publico_risa'],
    camara: [
      { pos: [0.2, 1.7, 5.6], mira: [0.2, 0.95, 1.0], focal: 20, empuje: 0.04 },
      { t: 'p50', a: 'dan', alto: 3.4, apunta: 0.6, lado: -8, focal: 28, empuje: 0.04 },
      { t: 'p55', a: 'dan', plano: 'medio', apunta: 0.75, focal: 40, lado: -8, empuje: 0.06 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', expresion: 'risa', pose: 'abajo',
        acciones: [{ t: 'p49', bote: true }, { t: 'p57', expresion: 'codicia', bote: true }] },
      tito: { en: 'tito', mira: 'izq', expresion: 'risa', pose: 'abajo',
        acciones: [{ t: 'p48+0.1', bote: true }, { t: 'p58', expresion: 'pillo', bote: true }] },
      dan: { en: 'dan', mira: 'izq', expresion: 'risa', pose: 'abajo', agachado: true, habla: ['p50', 'p58f'],
        acciones: [
          { t: 'p50', agacha: false, salta: 0.18, dur: 0.35, pose: 'senalar', cara: [0.3, 0.2] },
          { t: 'p55', expresion: 'codicia', pose: 'arriba', bote: true },
        ] },
    },
    efectos: [
      { tipo: 'notas', sobre: 'ruben', t: 'p47', dur: 1.6, dir: -1 },
      { tipo: 'notas', sobre: 'tito', t: 'p48', dur: 1.6 },
      { tipo: 'monedas', actor: 'dan', ancla: 'manoDer', t: 'p56', n: 10 },
    ] },

  // 7 · p59–p66 · «Hands fly up. Two dollars. Five. Ten. Fifteen.»
  { plato: 'gradas', de: 'p59', multitudes: ['publico_vitorea'],
    camara: [
      { pos: [-0.25, 1.7, 4.9], mira: [-0.25, 1.0, 1.6], focal: 20, empuje: 0.03 },
      { t: 'p60', pos: [1.2, 1.7, 4.9], mira: [1.2, 1.0, 1.6], focal: 20, mov: 'lineal', dur: 7, empuje: 0.02 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', expresion: 'codicia', pose: 'abajo',
        acciones: [
          { t: 'p60', pose: 'arriba', bote: true },
          { t: 'p62', expresion: 'grito', bote: true },
          { t: 'p65', expresion: 'codicia', bote: true },
        ] },
      tito: { en: 'tito', mira: 'izq', expresion: 'codicia', pose: 'abajo',
        acciones: [
          { t: 'p61', pose: 'arriba', bote: true },
          { t: 'p64', expresion: 'grito', bote: true },
          { t: 'p66', expresion: 'codicia', bote: true },
        ] },
      dan: { en: 'dan', mira: 'izq', expresion: 'codicia', pose: 'arriba',
        acciones: [{ t: 'p63', salta: 0.15, dur: 0.3 }] },
    },
    efectos: [
      { tipo: 'monedas', actor: 'ruben', ancla: 'manoDer', t: 'p62', n: 8 },
      { tipo: 'monedas', actor: 'tito', ancla: 'manoIzq', t: 'p64', n: 8 },
      { tipo: 'monedas', actor: 'ruben', ancla: 'manoDer', t: 'p65', n: 8 },
      { tipo: 'monedas', actor: 'tito', ancla: 'manoIzq', t: 'p66', n: 10 },
    ] },

  // 8 · p67–p76 · «Soon, just two guys are left, staring each other down.»
  { plato: 'gradas', de: 'p67', luz: LUZ8, multitudes: ['publico'], transicion: 'barrido',
    camara: [
      { pos: [0, 1.7, 6.4], mira: [0, 1.0, 2.4], focal: 28, empuje: 0.02 },
      { t: 'p73', pos: [0, 1.6, 6.3], mira: [0, 1.0, 2.4], focal: 30, mov: 'suave', dur: 1.3, empuje: 0.04 },
    ],
    actores: {
      ruben: { en: 'ruben', mira: 'der', expresion: 'serio', pose: 'jarras',
        acciones: [{ t: 'p70', cara: [0.4, 0] }, { t: 'p73', anda: [-0.6, 0, 2.4], dur: 1.0 }, { t: 'p74+0.3', expresion: 'nervioso', inclinacion: 5 }, { t: 'p76', inclinacion: 9, bote: true }] },
      tito: { en: 'tito', mira: 'izq', expresion: 'serio', pose: 'cruzados',
        acciones: [{ t: 'p70', cara: [0.4, 0] }, { t: 'p73', anda: [0.6, 0, 2.4], dur: 1.0 }, { t: 'p74+0.5', expresion: 'nervioso', inclinacion: -5 }, { t: 'p76', inclinacion: -9, bote: true }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'ruben', t: 'p73', hasta: 'p77' },
      { tipo: 'sudor', sobre: 'tito', t: 'p74', hasta: 'p77' },
    ] },

  // 9 · p77–p79 · «Eighteen. Nineteen. Twenty.»  (cortes: Tito, Ruben, Tito)
  { plato: 'gradas', de: 'p77', luz: LUZ8, multitudes: ['publico'],
    camara: [
      { a: 'tito', plano: 'medio', apunta: 0.7, lado: 14, focal: 40, empuje: 0.06 },
      { t: 'p78', a: 'ruben', plano: 'medio', apunta: 0.7, lado: -14, focal: 40, mov: 'corte', empuje: 0.06 },
      { t: 'p79', a: 'tito', plano: 'medio', apunta: 0.7, lado: 10, focal: 40, mov: 'corte', empuje: 0.08 },
    ],
    sacudidas: [{ t: 'p77', fuerza: 0.8 }, { t: 'p78', fuerza: 0.8 }, { t: 'p79', fuerza: 1.2 }],
    actores: {
      tito: { en: [0.6, 0, 2.4], mira: 'izq', expresion: 'serio', pose: 'arriba',
        acciones: [
          { t: 'p77', bote: true },
          { t: 'p78', pose: 'abajo', expresion: 'nervioso' },
          { t: 'p79', pose: 'arriba', expresion: 'serio', bote: true },
        ] },
      ruben: { en: [-0.6, 0, 2.4], mira: 'der', expresion: 'nervioso', pose: 'abajo',
        acciones: [
          { t: 'p78', pose: 'arriba', expresion: 'serio', bote: true },
          { t: 'p79', pose: 'abajo', expresion: 'nervioso' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'tito', t: 'p77', hasta: 'p78' },
      { tipo: 'sudor', sobre: 'ruben', t: 'p78', hasta: 'p79' },
      { tipo: 'sudor', sobre: 'tito', t: 'p79', hasta: 'p80' },
    ] },

  // 10 · p80–p85 · «Then one of them says, "Twenty-one."»
  { plato: 'gradas', de: 'p80', luz: LUZ8, multitudes: ['publico'],
    camara: [
      { a: 'ruben', plano: 'americano', apunta: 0.72, focal: 40, empuje: 0.1 },
      { t: 'p85', a: 'ruben', plano: 'medio', apunta: 0.84, focal: 40, empuje: 0.08 },
    ],
    actores: {
      ruben: { en: [-0.6, 0, 2.4], mira: 'der', expresion: 'serio', pose: 'abajo', cara: [0.3, 0], habla: ['p85', 'p85f'],
        acciones: [
          { t: 'p82', expresion: 'nervioso', cara: [0, 0] },
          { t: 'p85', expresion: 'grito', pose: 'arriba', bote: true },
        ] },
      tito: { en: [0.6, 0, 2.4], mira: 'izq', expresion: 'serio', pose: 'abajo' },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'ruben', t: 'p81', hasta: 'p85' },
      { tipo: 'exclamacion', sobre: 'ruben', t: 'p85' },
    ] },
];
