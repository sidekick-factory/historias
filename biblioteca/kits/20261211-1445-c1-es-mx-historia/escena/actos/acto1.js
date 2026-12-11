// acto 1 — P01–P05 (0,00–13,39 s): el gancho y la situación. Plató colina (P01, P02, P04) y campo (P03, P05).
// Napoleón (verde) regala la colina con lazo; guiña; tiene menos soldados; huye con pánico falso; pide la paz temblando.


export default [
  // ───────────────────────── P01 · p0–p7 · la colina regalada ─────────────────────────
  {
    plato: 'colina', de: 0, luz: 'dia', multitudes: [],
    camara: [
      { pos: [0, 1.15, 8.6], mira: [0, 3.0, 0], focal: 26, empuje: 0.05 },
    ],
    actores: {
      napoleon: { en: [-0.85, 0, 4], mira: 'der', pose: 'ofrecer', expresion: 'contento',
        acciones: [{ t: 'p7', expresion: 'pillo' }] },
      general1: { en: [0.85, 0, 4], mira: 'izq', pose: 'arriba', expresion: 'sorpresa',
        acciones: [{ t: 'p3', salta: 0.15, dur: 0.3 }, { t: 'p6', expresion: 'contento' }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 6.6, -10.5], t: 'p0', dur: 1.9, escala: 6 },
    ],
  },

  // ───────────────────────── P02 · p8–p14 · «a propósito» (guiño) ─────────────────────────
  {
    plato: 'colina', de: 'p8', luz: 'dia', multitudes: [],
    camara: [
      { pos: [-0.2, 1.3, 7.3], mira: [-0.9, 2.0, 3], focal: 32, empuje: 0.04 },
      { t: 'p13', pos: [-0.5, 1.5, 6.1], mira: [-1.25, 1.55, 4], focal: 36, empuje: 0.08, dur: 0.35 },
    ],
    actores: {
      napoleon: { en: 'napoleon_regalo', mira: 'der', pose: 'ofrecer', expresion: 'pillo',
        acciones: [{ t: 'p13', expresion: 'guino' }] },
      general1: { en: [0.4, 0, 1.0], mira: 'izq', pose: 'arriba', expresion: 'contento',
        acciones: [{ t: 'p10', salta: 0.5, dur: 0.45, expresion: 'risa' }, { t: 'p12', salta: 0.4, dur: 0.4 }] },
    },
    efectos: [
      { tipo: 'brillos', en: [0, 6.6, -10.5], t: 'p8', dur: 1.2, escala: 5 },
      { tipo: 'brillos', junto: 'napoleon', t: 'p13', dur: 0.8, escala: 0.8 },
    ],
  },

  // ───────────────────────── P03 · p15–p23 · menos soldados que sus enemigos ─────────────────────────
  {
    plato: 'campo', de: 'p15', transicion: 'destello',
    camara: [
      { a: 'napoleon', plano: 'medio', lado: 8, focal: 35, empuje: 0.05 },
      { t: 'p20', pos: [0, 1.1, 5.4], mira: [0, 1.7, -26], focal: 30, empuje: 0.012, dur: 0.35 },
    ],
    actores: {
      napoleon: { en: 'napoleon', mira: 'izq', pose: 'abajo', expresion: 'nervioso',
        acciones: [
          { t: 'p19', expresion: 'miedo' },
          { t: 'p20', en: [0, 0, 1.8], mira: 'izq', expresion: 'miedo' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'napoleon', t: 'p18', hasta: 'p21' },
      { tipo: 'polvo', en: [-5, 0, -24], t: 'p22', dur: 1.2, escala: 4 },
      { tipo: 'polvo', en: [6, 0, -24], t: 'p22+0.15', dur: 1.2, escala: 4 },
    ],
  },

  // ───────────────────────── P04 · p24–p34 · «huye» a toda prisa (pánico falso) ─────────────────────────
  {
    plato: 'colina', de: 'p24', luz: 'atardecer', transicion: { tipo: 'barrido', sentido: 'der' },
    multitudes: ['franceses'],
    camara: [
      { a: 'napoleon', alto: 11, lado: -8, apunta: 0.4, desplaza: [0.2, 0], focal: 35, sigue: true },
      { t: 'p31', a: 'napoleon', alto: 4.5, lado: -8, apunta: 0.55, desplaza: [0.2, 0.05], focal: 35, sigue: true, mov: 'suave', dur: 0.8 },
    ],
    actores: {
      napoleon: { en: [-5, 0, 3.4], mira: 'der', pose: 'abajo', expresion: 'miedo',
        acciones: [
          { t: 'p24', anda: [9, 0, 3.4], dur: 2.95 },
          { t: 'p29', expresion: 'grito' },
          { t: 'p33', expresion: 'pillo' },
          { t: 'p34', expresion: 'guino' },
        ] },
      soult: { en: [-8.2, 0, 4.1], mira: 'der', pose: 'abajo', expresion: 'grito',
        acciones: [{ t: 'p24', anda: [5.8, 0, 4.1], dur: 2.95 }] },
    },
    efectos: [
      { tipo: 'velocidad', junto: 'napoleon', t: 'p24+0.3', hasta: 'p35', dir: -1 },
      { tipo: 'polvo', actor: 'napoleon', ancla: 'pies', t: 'p26', dur: 2.2, n: 12 },
      { tipo: 'polvo', actor: 'soult', ancla: 'pies', t: 'p27', dur: 2, n: 10 },
    ],
    alFotograma(_, { t }) {
      const m = window.__corto.multitudes['colina/franceses'];
      const t0 = window.__corto.tiempo('p24'), dt = Math.max(0, t - t0);
      m.grupo.position.set(-8.5 + 4.75 * dt, 0, -3.5);
      m.grupo.updateMatrixWorld(true);
    },
  },

  // ───────────────────────── P05 · p35–p46 · pide ver al zar, temblando ─────────────────────────
  {
    plato: 'campo', de: 'p35', multitudes: ['franceses_pocos'],
    camara: [
      { a: 'napoleon', alto: 1.95, lado: 32, apunta: 0.72, focal: 35, empuje: 0.04 },
      { t: 'p43', a: 'napoleon', alto: 2.5, lado: 32, apunta: 0.66, focal: 35, empuje: 0.04, dur: 0.5 },
    ],
    actores: {
      napoleon: { en: 'napoleon', mira: 'der', pose: 'frotar', expresion: 'nervioso',
        acciones: [
          { t: 'p41', tiembla: true, dur: 1.5 },
          { t: 'p42', expresion: 'miedo' },
          { t: 'p43', objeto: 'pergamino', mano: 'der', pose: 'sostener' },
          { t: 'p46', expresion: 'pillo' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'napoleon', t: 'p37', hasta: 'p46' },
    ],
  },
];
