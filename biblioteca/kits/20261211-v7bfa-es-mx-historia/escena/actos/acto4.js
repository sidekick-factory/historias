// acto4 — planos 17–21 (p143 → p199): la pregunta, el mecanismo en el despacho de noche, el chisme, Sicilia y Grecia.
import { esconde } from '../ayudas.js';

const NOCHE = { base: 'interior_frio', sol: { fuerza: 0.25 } };

export default [
  // 17 · «But why did he believe it? People rarely double-check a secret» — Hitler lee la carta bajo la lámpara
  {
    plato: 'despacho', de: 'p143', luz: NOCHE, transicion: 'corte',
    camara: [
      { pos: [-0.1, 1.55, 0.3], mira: [-0.5, 1.5, -2], focal: 40, empuje: 0.05 },
      { t: 'p149', pos: [0.15, 1.55, -0.2], mira: [-0.5, 1.5, -2], focal: 45, mov: 'suave', dur: 1.8, empuje: 0.05 },
    ],
    actores: {
      hitler: {
        en: [-0.5, 0, -2], mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'izq', expresion: 'pensativo',
        habla: false,
        acciones: [
          { t: 'p144', pose: 'frotar', expresion: 'sospecha' },
          { t: 'p149', expresion: 'pensativo', cara: [0.5, 0.2] },
          { t: 'p152', expresion: 'contento', pose: 'sostener' },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'hitler', t: 'p144', hasta: 'p149' },
      { tipo: 'brillos', actor: 'hitler', ancla: 'manoIzq', t: 'p152', dur: 0.8 },
    ],
  },

  // 18 · «that confirms their fears. Hitler was obsessed with the Balkans, so the letters felt true»
  {
    plato: 'despacho', de: 'p154', luz: NOCHE, transicion: 'corte',
    camara: [
      { pos: [-0.45, 1.5, 0.5], mira: [-0.5, 1.5, -3.2], focal: 30, empuje: 0.04 },
      { t: 'p158', a: 'hitler', plano: 'primer', lado: 12, focal: 40, dur: 0.3, empuje: 0.06 },
      { t: 'p165', pos: [-0.4, 1.55, 0.7], mira: [-0.45, 1.55, -3.4], focal: 30, dur: 0.3, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p168', fuerza: 1.2 }],
    actores: {
      hitler: {
        en: [-0.5, 0, -2], mira: 'der', pose: 'sostener', objeto: 'pergamino', mano: 'izq', expresion: 'contento',
        acciones: [
          { t: 'p156', expresion: 'miedo' },
          { t: 'p158', pose: 'senalar', expresion: 'miedo', cara: [0.8, 0.3] },
          { t: 'p160', expresion: 'sorpresa', cara: [0.9, 0.35] },
          { t: 'p164', pose: 'celebrar', expresion: 'risa' },
          { t: 'p167', pose: 'sostener', expresion: 'orgulloso' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'hitler', t: 'p156', hasta: 'p160' },
      { tipo: 'brillos', en: [0.41, 2.2, -4.2], t: 'p168', dur: 0.9, escala: 1.4 },
    ],
  },

  // 19 · el chisme: dos ayudantes junto a la cafetera; el papel corre hasta la puerta
  {
    plato: 'despacho', de: 'p170', luz: 'interior_calido', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { pos: [-1.0, 1.5, 1.6], mira: [-2.5, 1.3, -2.6], focal: 30, empuje: 0.04 },
      { t: 'p182', a: 'ayudante2', plano: 'americano', lado: 0, sigue: true, dur: 0.5, mov: 'suave' },
    ],
    actores: {
      ayudante: {
        en: 'ayud_cafe1', mira: 'der', pose: 'llamar', expresion: 'pillo',
        habla: [['p170', 'p175f']],
        acciones: [
          { t: 'p176', pose: 'senalar', mira: 'der', expresion: 'risa' },
          { t: 'p179', objeto: 'pergamino', mano: 'izq' },
          { t: 'p181', pose: 'ofrecer', expresion: 'pillo' },
          { t: 'p182', objeto: null, pose: 'abajo' },
        ],
      },
      ayudante2: {
        en: 'ayud_cafe2', mira: 'izq', pose: 'llamar', expresion: 'pillo',
        acciones: [
          { t: 'p176', pose: 'abajo', expresion: 'sorpresa' },
          { t: 'p182', objeto: 'pergamino', mano: 'der', expresion: 'nervioso', anda: [-1.1, 0, 0.9], dur: 0.45 },
          { t: 'p183+0.1', anda: [4.5, 0, 0.9], vel: 5.5, expresion: 'pillo' },
        ],
      },
    },
    efectos: [
      { tipo: 'notas', sobre: 'ayudante', t: 'p176', hasta: 'p180' },
      { tipo: 'exclamacion', sobre: 'ayudante2', t: 'p181' },
      { tipo: 'polvo', en: [-1.1, 0, 0.9], t: 'p183+0.1' },
    ],
  },

  // 20 · «On July ninth, the Allies land in Sicily»
  {
    plato: 'sicilia', de: 'p186', transicion: 'fundido',
    camara: [
      { pos: [-3.2, 0.9, 2.2], mira: [-1.5, 2.1, -9], focal: 24, empuje: 0.03 },
      { t: 'p190', pos: [-1.6, 1.0, -0.4], mira: [-1.5, 1.7, -7], focal: 28, dur: 0.35, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p190', fuerza: 1.0 }],
    actores: {},
    efectos: [
      { tipo: 'salpicadura', en: [-2.6, 0, -5.2], t: 'p190', dur: 1.0, escala: 1.4 },
      { tipo: 'salpicadura', en: [0.8, 0, -4.6], t: 'p192', dur: 1.0, escala: 1.4 },
      { tipo: 'polvo', en: [-1.2, 0, -3.8], t: 'p193' },
    ],
  },

  // 21 · «while Hitler's reserves guard Greece»
  {
    plato: 'grecia', de: 'p195', transicion: 'barrido',
    multitudes: ['guardia'],
    camara: [
      { pos: [0.3, 1.3, 0.2], mira: [0, 1.3, -3.8], focal: 34, empuje: 0.04 },
      { t: 'p198', pos: [-0.2, 1.3, -0.6], mira: [0, 1.4, -3.8], focal: 36, mov: 'suave', dur: 1.2, empuje: 0.03 },
    ],
    actores: {},
    efectos: [
      { tipo: 'zetas', en: [-0.9, 1.9, -3.6], t: 'p199', hasta: 'p202' },
      { tipo: 'zetas', en: [1.7, 1.9, -3.9], t: 'p199+0.2', hasta: 'p202' },
    ],
    alFotograma(_, { piezas }) {
      esconde(piezas.tanque1); esconde(piezas.canon1); esconde(piezas.carro1);
    },
  },
];
