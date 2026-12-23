// acto1 — planos 1–5 (p0–p44): gancho y situación (obra → junta).
export default [
  // 1 · «They billed a city a hundred and eighty thousand dollars»: la etiqueta «$179,729» sobre el montón de sillas
  {
    plato: 'obra', de: 0, luz: 'dia', multitudes: [],
    camara: [
      { a: [-2.25, 1.0, 1.8], alto: 4.4, focal: 35, empuje: 0.05 },
      { t: 'p4', a: 'jefe', plano: 'medio', apunta: 0.75, focal: 45, empuje: 0.06 },
    ],
    actores: {
      jefe: { en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: ['p0', 'p8f'],
        acciones: [{ t: 'p7', expresion: 'codicia' }] },
      oficinista: { en: [-0.5, 0, 0.5], mira: 'izq', pose: 'pensar', expresion: 'neutro',
        acciones: [{ t: 'p4', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'jefe', ancla: 'pecho', t: 'p2', dur: 1.4 },
      { tipo: 'monedas', actor: 'jefe', ancla: 'manoDer', t: 'p8', n: 8 },
    ],
  },
  // 2 · «for three tables and forty chairs»: las filas se cuentan
  {
    plato: 'obra', de: 'p9', luz: 'dia', multitudes: [],
    camara: [
      { pos: [-0.8, 4.6, 7.0], mira: [-1.0, 0.4, -1.5], focal: 30, empuje: 0.04 },
    ],
    actores: {
      oficinista: { en: [-2.6, 0, 0.4], mira: 'der', pose: 'senalar', expresion: 'pensativo',
        acciones: [{ t: 'p13', expresion: 'sorpresa', pose: 'arriba' }] },
      jefe: { en: [1.5, 0, 0.5], mira: 'izq', pose: 'jarras', expresion: 'contento',
        acciones: [{ t: 'p13', expresion: 'risa' }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'oficinista', t: 'p13' },
      { tipo: 'polvo', en: 'sillas', t: 'p13+0.1' },
    ],
  },
  // 3 · «You see, New York was building one courthouse»: el juzgado en obras, contrapicado
  {
    plato: 'obra', de: 'p15', luz: 'dia', multitudes: ['obreros'], transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [1.5, 0.7, 6.5], mira: [0.3, 3.4, -8], focal: 20, empuje: 0.02 },
    ],
    actores: {
      jefe: { en: [-0.6, 0, 2.2], mira: 'der', pose: 'jarras', expresion: 'orgulloso', cara: [0.2, 0.6],
        acciones: [{ t: 'p21', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'polvo', en: [-1.5, 0, -6.5], t: 'p19', n: 10 },
      { tipo: 'polvo', en: [2.5, 0, -6.5], t: 'p20', n: 10 },
    ],
  },
  // 4 · «and the budget was two hundred fifty thousand dollars»: cartel de presupuesto y su saquito
  {
    plato: 'obra', de: 'p22', luz: 'dia', multitudes: [],
    camara: [
      { a: [-3.9, 0.95, 0.6], alto: 3.4, focal: 35, empuje: 0.05 },
      { t: 'p27', a: [-3.7, 0.9, 0.8], alto: 2.5, focal: 35, empuje: 0.06 },
    ],
    actores: {
      oficinista: { en: [-3.0, 0, 1.0], mira: 'izq', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p27', expresion: 'sorpresa' }] },
    },
    efectos: [
      { tipo: 'monedas', en: 'saquito', t: 'p27', n: 6, escala: 0.6 },
    ],
  },
  // 5 · «The boss, a big man with a diamond pin, had a system»: el jefe en su despacho y la pizarra
  {
    plato: 'junta', de: 'p31', luz: 'interior_calido', transicion: 'fundido',
    camara: [
      { a: 'jefe', plano: 'medio', focal: 40, empuje: 0.05 },
      { t: 'p36', a: 'jefe', plano: 'detalle', apunta: 0.7, focal: 45, empuje: 0.04 },
      { t: 'p40', a: ['pizarra_sistema', 'jefe'], alto: 3.6, focal: 35, empuje: 0.05 },
    ],
    actores: {
      jefe: { en: 'jefe', mira: 'der', pose: 'jarras', expresion: 'orgulloso', habla: ['p31', 'p42f'],
        acciones: [{ t: 'p40', expresion: 'pillo', mira: 'izq' }] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'jefe', ancla: 'pecho', t: 'p36', dur: 1.5 },
      { tipo: 'bombilla', sobre: 'jefe', t: 'p40' },
    ],
  },
];
