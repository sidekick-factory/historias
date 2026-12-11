// acto 3 · la pregunta y el valle (P11–P15, p91–p125): colina vacía → fundido al valle con niebla → Napoleón y Soult.
import { esconde } from '../ayudas.js';

export default [
  // P11 · «¿Y el resto del ejército francés?» — la cima ya vacía (sin lazo) y un ruso rezagado que no entiende nada.
  {
    plato: 'colina', de: 'p93', luz: 'dia', multitudes: [],
    camara: [
      { pos: [-0.2, 0.6, 6.2], mira: [-0.2, 3.3, -6], focal: 28, empuje: 0.1 },
    ],
    actores: {
      general1: {
        en: [-0.7, 0, 2.2], mira: 'der', pose: 'pensar', expresion: 'sospecha', cara: [0.3, 0.6],
        acciones: [
          { t: 'p95', pose: 'rascar', expresion: 'pensativo', cara: [0.2, 0.9] },
          { t: 'p97', expresion: 'sorpresa', cara: [0, 0.2] },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', en: [0, 7.3, -12], t: 'p93', hasta: 'p104', escala: 5 },
      { tipo: 'interrogacion', sobre: 'general1', t: 'p96', hasta: 'p104', escala: 1.2 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.lazo); },
  },

  // P12 · «Verás, está escondido en el valle, bajo la niebla,» — fundido al valle; Napoleón pide silencio.
  {
    plato: 'valle', de: 'p100', transicion: 'fundido', multitudes: ['escondidos'],
    camara: [
      { pos: [0.3, 0.7, 4.4], mira: [-0.1, 1.2, -8], focal: 26, empuje: 0.045 },
    ],
    actores: {
      napoleon: {
        en: [-0.4, 0, 1.1], mira: 'der', pose: 'alto', expresion: 'pillo', cara: [0.5, 0],
        acciones: [
          { t: 'p102', pose: 'pensar', expresion: 'guino', bote: true },
          { t: 'p104', pose: 'cruzados' },
          { t: 'p105', expresion: 'pillo', cara: [0.9, 0.1] },
        ],
      },
    },
    efectos: [
      { tipo: 'humo', en: [0, 0.2, -5], t: 'p100', hasta: 'p106', escala: 2.2, n: 8 },
      { tipo: 'humo', en: [-3, 0.2, -4], t: 'p101', hasta: 'p106', escala: 2, n: 6 },
    ],
  },

  // P13 · «bajo la niebla, al pie de la colina.» — la cámara sube desde el suelo hasta ver la colina enorme y vacía.
  {
    plato: 'valle', de: 'p106', multitudes: ['escondidos'],
    luz: { base: 'amanecer', sol: { az: 166, el: 10 }, niebla: { color: '#d9e5f5', cerca: 2.5, lejos: 38 },
      cielo: { arriba: '#9bb0d8', medio: '#c4d0e9', horizonte: '#d9e5f5', disco: '#fff1d0', tamDisco: 3.6, halo: 0.9, estrellas: 0 } },
    camara: [
      { pos: [0.4, 0.4, 6], mira: [0, 1.0, -7], focal: 28, empuje: 0.03 },
      { t: 'p108', pos: [0.4, 0.8, 3.2], mira: [0, 5.6, -26], focal: 24, mov: 'suave', dur: 1.5, empuje: 0.02 },
    ],
    actores: {
      napoleon: {
        en: [-0.5, 0, -1.6], mira: 'der', pose: 'cruzados', expresion: 'pillo', cara: [0.6, 0.1],
        acciones: [
          { t: 'p109', expresion: 'serio', cara: [0.5, 0.9] },
        ],
      },
    },
    efectos: [{ tipo: 'humo', en: [0, 0.2, -5], t: 'p106', hasta: 'p113', escala: 2.2, n: 8 }],
  },

  // P14 · «Napoleón le pregunta a su mariscal: ¿Cuánto tardas en subir?» — los dos miran a la cima; Soult duda.
  {
    plato: 'valle', de: 'p115', multitudes: ['escondidos'],
    camara: [
      { a: ['napoleon', 'soult'], alto: 3.0, lado: 8, focal: 40, apunta: 0.6, empuje: 0.04 },
      { t: 'p120', a: ['napoleon', 'soult'], alto: 2.4, lado: 5, focal: 40, apunta: 0.65, mov: 'suave', dur: 1.0, empuje: 0.06 },
    ],
    actores: {
      napoleon: {
        en: 'napoleon', mira: 'der', pose: 'senalar', expresion: 'pillo', cara: [0.6, 0.7], habla: ['p115', 'p123f'],
        acciones: [
          { t: 'p120', cara: [0.9, 0.1], expresion: 'pillo' },
        ],
      },
      soult: {
        en: 'soult', mira: 'izq', pose: 'alto', expresion: 'serio', cara: [0.3, 0.7],
        acciones: [
          { t: 'p116', miraA: 'napoleon' },
          { t: 'p122', expresion: 'pensativo', cara: [0.2, 0.6] },
        ],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'soult', t: 'p122', hasta: 'p124', escala: 1.5 }],
  },

  // P15 · «Menos de veinte minutos, señor.» — Soult, confiado, la mano al pecho; Napoleón se frota las manos.
  {
    plato: 'valle', de: 'p124', multitudes: ['escondidos'],
    camara: [
      { a: 'soult', plano: 'primer', lado: -8, focal: 40, apunta: 0.8, empuje: 0.06 },
      { t: 'p127', a: ['soult', 'napoleon'], alto: 2.6, lado: -8, focal: 40, apunta: 0.62, dur: 0.3, empuje: 0.04 },
    ],
    actores: {
      napoleon: {
        en: [-0.6, 0, 1.0], mira: 'der', pose: 'frotar', expresion: 'pillo', cara: [0.7, 0.2],
        acciones: [{ t: 'p127', expresion: 'guino', bote: true }],
      },
      soult: {
        en: [0.6, 0, 0.4], mira: 'izq', pose: 'alto', expresion: 'orgulloso', habla: ['p124', 'p127f'],
        acciones: [{ t: 'p126', expresion: 'orgulloso', bote: true }],
      },
    },
    efectos: [{ tipo: 'brillos', sobre: 'soult', t: 'p126', hasta: 'p127f' }],
  },
];
