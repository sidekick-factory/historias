// Acto 5 (planos 19-22, p176-p210): el cierre. El geólogo avisó, los banqueros se fiaron de Tiffany, todos se señalan.
import { lleva, anclaDe, esconde, rampa } from '../ayudas.js';

export default [
  // ---- 19 · p176-p181 · el banquero lee «FRAUDE» (banco, atardecer) ----
  {
    plato: 'banco', de: 'p176', luz: 'atardecer', transicion: 'destello',
    camara: [
      { pos: [0.8, 1.4, 0.8], mira: [0, 1.35, -1.6], focal: 35, empuje: 0.06 },
      { t: 'p181', pos: [0.55, 1.4, 0.2], mira: [0, 1.4, -1.6], focal: 38, mov: 'rafaga', dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      banquero: { en: 'jefe', mira: 'der', pose: 'sostener', expresion: 'serio', habla: false,
        acciones: [
          { t: 'p178', expresion: 'sorpresa', bote: true },
          { t: 'p181', expresion: 'miedo', pose: 'taparse', tiembla: true, dur: 0.8 },
        ] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'banquero', t: 'p181' },
      { tipo: 'sudor', sobre: 'banquero', t: 'p179', hasta: 'p182' },
    ],
    sacudidas: [{ t: 'p181', fuerza: 1.2 }],
    alFotograma(_, { t, piezas, camara }) {
      esconde(piezas.costal);
      // el telegrama, en la mano del banquero hasta que lo suelta de golpe en «fraude»
      lleva(piezas.telegrama, anclaDe('banquero', 'manoDer'), { camara, acerca: 0.12, escala: 1.5, gira: [0, 0, -6] });
      if (t >= window.__corto.tiempo('p181')) esconde(piezas.telegrama);
    },
  },

  // ---- 20 · p182-p189 · los banqueros, con las manos en la cabeza, miran a Tiffany (banco, amanecer) ----
  {
    plato: 'banco', de: 'p182', luz: 'amanecer',
    camara: [
      { pos: [0.65, 1.8, 6.0], mira: [0.65, 1.45, 1.6], focal: 24, empuje: 0.05 },
      { t: 'p186', pos: [0.7, 1.7, 5.6], mira: [0.7, 1.4, 1.6], focal: 24, mov: 'rafaga', dur: 0.4, empuje: 0.05 },
    ],
    actores: {
      banquero: { en: [-0.5, 0, 1.6], mira: 'der', pose: 'taparse', expresion: 'llorando',
        acciones: [{ t: 'p185', tiembla: true, dur: 0.7 }] },
      banquero2: { en: [0.35, 0, 1.6], mira: 'der', pose: 'taparse', expresion: 'enfado',
        acciones: [{ t: 'p184', expresion: 'miedo', bote: true }] },
      banquero3: { en: [1.2, 0, 1.6], mira: 'der', pose: 'taparse', expresion: 'miedo',
        acciones: [{ t: 'p188', expresion: 'llorando', bote: true }] },
      tiffany: { en: [3.3, 0, 1.6], mira: 'izq', pose: 'jarras', expresion: 'orgulloso',
        acciones: [{ t: 'p184', anda: [2.0, 0, 1.6], dur: 1.2 }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'banquero', t: 'p183', hasta: 'p190' },
      { tipo: 'sudor', sobre: 'banquero2', t: 'p184', hasta: 'p190' },
      { tipo: 'sudor', sobre: 'banquero3', t: 'p186', hasta: 'p190' },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.telegrama); esconde(piezas.costal); },
  },

  // ---- 21 · p190-p195 · Tiffany mira la piedra al revés con la lupa (joyería) ----
  {
    plato: 'joyeria', de: 'p190',
    camara: [
      { a: 'tiffany', alto: 1.7, apunta: 0.8, lado: -8, focal: 45, empuje: 0.06 },
      { t: 'p193', a: 'tiffany', alto: 1.5, apunta: 0.8, lado: -8, focal: 45, mov: 'suave', dur: 0.6, empuje: 0.06 },
    ],
    actores: {
      tiffany: { en: 'tiffany', mira: 'izq', pose: 'sostener', objeto: 'lupa', mano: 'izq', expresion: 'nervioso',
        acciones: [
          { t: 'p192', expresion: 'sospecha', bote: true },
          { t: 'p194', cara: [0.3, -0.4] },
        ] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'tiffany', t: 'p191' },
      { tipo: 'sudor', sobre: 'tiffany', t: 'p193', hasta: 'p196' },
    ],
  },

  // ---- 22 · p196-p210 · todos se señalan unos a otros (banco, amanecer) ----
  {
    plato: 'banco', de: 'p196', luz: 'amanecer',
    camara: [
      { pos: [0.0, 1.45, 4.6], mira: [0.0, 1.35, 0.3], focal: 26, empuje: 0.05 },
      { t: 'p206', pos: [0.0, 1.4, 4.0], mira: [0.0, 1.3, 0.2], focal: 26, mov: 'suave', dur: 1.2, empuje: 0.06 },
    ],
    actores: {
      banquero: { en: [-0.85, 0, 0.7], miraA: 'banquero2', pose: 'senalar', expresion: 'enfado',
        acciones: [{ t: 'p203', expresion: 'sospecha' }, { t: 'p210', pose: 'abajo', expresion: 'sorpresa', bote: true }] },
      banquero2: { en: [-0.45, 0, -0.5], miraA: 'banquero3', pose: 'senalar', expresion: 'sospecha',
        acciones: [{ t: 'p203', expresion: 'enfado' }, { t: 'p210', pose: 'abajo', expresion: 'sorpresa', bote: true }] },
      banquero3: { en: [0.45, 0, -0.5], miraA: 'tiffany', pose: 'senalar', expresion: 'enfado',
        acciones: [{ t: 'p203', expresion: 'sospecha' }, { t: 'p210', pose: 'abajo', expresion: 'sorpresa', bote: true }] },
      tiffany: { en: [0.85, 0, 0.7], miraA: 'banquero', pose: 'senalar', expresion: 'nervioso',
        acciones: [{ t: 'p203', expresion: 'miedo' }, { t: 'p210', pose: 'abajo', expresion: 'sorpresa', bote: true }] },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'banquero', t: 'p206' },
      { tipo: 'interrogacion', sobre: 'banquero2', t: 'p207' },
      { tipo: 'interrogacion', sobre: 'banquero3', t: 'p208' },
      { tipo: 'interrogacion', sobre: 'tiffany', t: 'p209' },
      { tipo: 'sudor', sobre: 'tiffany', t: 'p198', hasta: 'p205' },
    ],
    alFotograma(_, { piezas }) {
      esconde(piezas.telegrama); esconde(piezas.costal);
      // la mesa se encoge a una mesita en el centro del corro, con la escritura del cerro encima
      if (piezas.mesa) piezas.mesa.scale.x = 0.3;
      if (piezas.escritura) { piezas.escritura.position.set(0, 0.76, 0.7); piezas.escritura.scale.setScalar(1.7); }
    },
  },
];
