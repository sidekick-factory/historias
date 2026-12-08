// Acto 2 · la burla y la escalada · planos 7 a 12 (p53 – p105, 14,54 – 29,09 s). Muro, oficina, cuarto, muro (atardecer).
import { T } from '../ayudas.js';

export default [
  // 7 · p53–p64 · «Insistió, con la prueba en el muro de una amiga de Zuckerberg.»
  {
    plato: 'muro', de: 'p53', luz: 'dia', multitudes: [],
    camara: [
      { a: ['khalil', 'lucia'], plano: 'americano', lado: -14, focal: 35, empuje: 0.05 },
      { t: 'p60', a: ['khalil', 'lucia'], alto: 4.2, lado: -14, focal: 35, dur: 0.35, empuje: 0.03 },
    ],
    actores: {
      khalil: {
        en: 'khalil_amiga', mira: 'izq', pose: 'abajo', expresion: 'serio',
        acciones: [{ t: 'p57', pose: 'senalar', bote: true }, { t: 'p60', expresion: 'pillo' }],
      },
      lucia: {
        en: 'lucia', mira: 'der', pose: 'abajo', expresion: 'neutro',
        acciones: [{ t: 'p57', expresion: 'sorpresa' }, { t: 'p62', pose: 'taparse', expresion: 'miedo' }],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'lucia', t: 'p62' },
      { tipo: 'brillos', en: [-5, 1.35, -5.6], t: 'p57', dur: 0.8 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.nota_jefe.visible = false;
      piezas.nota_amiga.visible = t >= T('p57');
    },
  },

  // 8 · p65–p74 · «El empleado contestó: “Lo siento, esto no es un error”.»
  {
    plato: 'oficina', de: 'p65', luz: 'dia',
    camara: [
      { a: 'gerardo', plano: 'medio', lado: 8, focal: 45, empuje: 0.05 },
      { t: 'p70', a: 'gerardo', plano: 'primer', lado: 8, focal: 45, dur: 0.9, mov: 'suave', empuje: 0.08 },
    ],
    actores: {
      gerardo: {
        en: 'gerardo', mira: 'der', pose: 'cruzados', expresion: 'pillo',
        habla: [['p68', 'p69f'], ['p70', 'p74f']],
        acciones: [{ t: 'p68', expresion: 'pillo', bote: true }, { t: 'p70', expresion: 'serio', mira: 'izq' }, { t: 'p72', bote: true }],
      },
    },
    efectos: [{ tipo: 'enfado', junto: 'gerardo', t: 'p72', dir: 1, escala: 0.8 }],
  },

  // 9 · p75–p87 · «Entonces el investigador pensó: “Si no me creen, se lo digo al jefe”.»
  {
    plato: 'cuarto', de: 'p75', luz: 'noche',
    camara: [
      { a: 'khalil', plano: 'medio', lado: 12, focal: 35, empuje: 0.05 },
      { t: 'p79', a: 'khalil', plano: 'primer', lado: 12, focal: 35, dur: 0.3, empuje: 0.06 },
      { t: 'p83', a: ['khalil', 'portatil'], plano: 'americano', lado: 24, altura: 18, focal: 35, dur: 0.35, empuje: 0.05 },
    ],
    foco: 'khalil',
    actores: {
      khalil: {
        en: 'khalil', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p79', expresion: 'pillo', bote: true },
          { t: 'p83', expresion: 'enfado', pose: 'senalar', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'khalil', t: 'p78' },
      { tipo: 'enfado', junto: 'khalil', t: 'p84', dir: -1, escala: 0.8 },
    ],
  },

  // 10 · p88–p94 · «Y escribió en el muro de Zuckerberg:»
  {
    plato: 'muro', de: 'p88', luz: 'atardecer', multitudes: [], transicion: 'fundido',
    camara: [
      { a: ['khalil', 'jefe'], alto: 4.6, lado: -8, apunta: 0.45, focal: 35, empuje: 0.05 },
    ],
    actores: {
      khalil: {
        en: 'khalil_jefe', mira: 'der', pose: 'senalar', expresion: 'serio',
        acciones: [{ t: 'p91', expresion: 'pillo' }, { t: 'p94', pose: 'celebrar', expresion: 'contento', bote: true }],
      },
      jefe: { en: 'jefe', mira: 'der', pose: 'abajo', expresion: 'neutro', cara: [0.6, 0] },
    },
    efectos: [{ tipo: 'brillos', en: [3, 1.8, -5.6], t: 'p94', dur: 0.8 }],
    alFotograma(_, { t, piezas }) {
      piezas.nota_jefe.visible = t >= T('p94');
    },
  },

  // 11 · p95–p99 · «“Perdón por romper tu privacidad”.»
  {
    plato: 'muro', de: 'p95', luz: 'atardecer', multitudes: [],
    camara: [{ a: 'nota_jefe', alto: 4.4, lado: -4, apunta: 0.5, focal: 35, empuje: 0.04 }],
    actores: {},
    efectos: [{ tipo: 'brillos', en: [3, 1.8, -5.6], t: 'p95', dur: 1.2 }],
  },

  // 12 · p100–p105 · «¿Cómo pudo un desconocido escribir ahí?»
  {
    plato: 'muro', de: 'p100', luz: 'atardecer', multitudes: ['publico_duda'],
    camara: [
      { a: 'jefe', plano: 'americano', lado: -10, focal: 35, empuje: 0 },
      { t: 'p102', a: 'jefe', plano: 'conjunto', lado: -10, focal: 35, mov: 'suave', dur: 1.2, empuje: 0 },
    ],
    actores: {
      jefe: {
        en: 'jefe', mira: 'izq', pose: 'rascar', expresion: 'sorpresa',
        acciones: [{ t: 'p103', expresion: 'pensativo' }],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'jefe', t: 'p100' }],
  },
];
