// acto3 (planos 13-17, p99-p132): la espera y la pregunta. El millonario espera una hora sentado mientras el banco se llena.
import { T, rampa, esconde } from '../ayudas.js';

export default [
  // ---- 13 · «Y espera una hora.» El reloj corre, la luz pasa a atardecer; baja al millonario sentado ----
  {
    plato: 'banco', de: 'p99',
    luz: { de: 'interior_calido', a: 'atardecer', desde: 'p99', hasta: 'p104' },
    camara: [
      { a: 'reloj', plano: 'primer', lado: 0, altura: 0, focal: 40, empuje: 0.05 },
      { t: 'p101', a: [2.35, 0.45, 2.7], alto: 3.2, apunta: 0.5, lado: -12, altura: 2, focal: 40, mov: 'suave', dur: 0.8, empuje: 0.05 },
    ],
    actores: {
      millonario: {
        en: 'espera_sentado', mira: 'izq', pose: 'cruzados', expresion: 'aburrido', agachado: true,
        acciones: [
          { t: 'p102', expresion: 'dormido' },
          { t: 'p103', expresion: 'serio', bote: true },
        ],
      },
    },
    efectos: [{ tipo: 'zetas', sobre: 'millonario', t: 'p102', hasta: 'p103' }],
    alFotograma(_, { t, piezas }) {
      const k = Math.max(0, t - T('p99'));
      const r = piezas.reloj && piezas.reloj.userData.partes;
      if (r) {
        r.minutero.rotation.z -= k * 9;      // una hora en dos segundos
        r.horaria.rotation.z -= k * 0.75;
      }
    },
  },

  // ---- 14 · «Entran clientes, salen clientes, los cajeros cuentan fajos.» Ajetreo, ya de tarde ----
  {
    plato: 'banco', de: 'p105', luz: 'atardecer', transicion: 'corte',
    camara: [
      { a: [0.5, 0, 1.2], alto: 7.2, apunta: 0.5, lado: 4, altura: 5, focal: 28, empuje: 0.05 },
      { t: 'p108', a: [-0.6, 0, 1.0], alto: 6.2, apunta: 0.5, lado: -6, altura: 5, focal: 28, mov: 'suave', dur: 1.4, empuje: 0.05 },
    ],
    actores: {
      millonario: { en: 'espera_sentado', mira: 'izq', pose: 'cruzados', expresion: 'serio', agachado: true },
      cajero1: {
        en: 'cajero1', mira: 'der', pose: 'frotar', expresion: 'neutro',
        acciones: [{ t: 'p107', expresion: 'contento' }, { t: 'p109', expresion: 'codicia', bote: true }],
      },
      cajero2: {
        en: 'cajero2', mira: 'izq', pose: 'frotar', expresion: 'neutro',
        acciones: [{ t: 'p108', expresion: 'contento' }, { t: 'p110', expresion: 'codicia', bote: true }],
      },
      apostador1: {
        en: 'puerta', mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [
          { t: 'p105', anda: 'cliente2', dur: 1.6 },
          { t: 'p108+0.3', mira: 'der', anda: 'cliente3', dur: 1.0 },
        ],
      },
      apostador2: {
        en: 'cliente1', mira: 'der', pose: 'abajo', expresion: 'serio',
        acciones: [
          { t: 'p104+0.2', anda: 'cliente3', dur: 0.6 },
          { t: 'p105', anda: 'puerta', dur: 1.8 },
          { t: 'p108+0.5', visible: false },
        ],
      },
    },
    efectos: [
      { tipo: 'billetes', en: [-1.1, 1.5, 0.2], t: 'p109', hasta: 'p110f', n: 10 },
    ],
    alFotograma(_, { piezas }) { esconde(piezas.maletin); },
  },

  // ---- 15 · «Y el millonario, cada minuto, confía más.» Primer plano, sonriente y asintiendo ----
  {
    plato: 'banco', de: 'p111', luz: 'atardecer',
    camara: [
      { pos: [2.9, 1.35, 5.4], mira: [2.35, 1.2, 2.7], focal: 36, empuje: 0.08, foco: 'millonario', desenfoque: 11 },
    ],
    actores: {
      millonario: {
        en: 'espera_sentado', mira: 'izq', pose: 'cruzados', expresion: 'serio', agachado: true,
        acciones: [
          { t: 'p112', expresion: 'contento', bote: true },
          { t: 'p114', bote: true },
          { t: 'p115', bote: true },
          { t: 'p116', expresion: 'risa', bote: true },
        ],
      },
      apostador1: {
        en: 'cliente3', mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p111', anda: [0.2, 0, 1.3], dur: 2.2 }, { t: 'p116', anda: [0.9, 0, 1.0], dur: 1.5 }],
      },
      apostador2: {
        en: [-0.5, 0, 2.6], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p111', anda: [0.5, 0, 2.0], dur: 1.8 }, { t: 'p115', anda: [1.3, 0, 1.4], dur: 1.6 }],
      },
      cajero2: { en: 'cajero2', mira: 'izq', pose: 'frotar', expresion: 'contento' },
      cajero1: { en: 'cajero1', mira: 'der', pose: 'frotar', expresion: 'contento' },
    },
    efectos: [{ tipo: 'corazones', sobre: 'millonario', t: 'p114', hasta: 'p117f' }],
    alFotograma(_, { piezas }) { esconde(piezas.maletin); },
  },

  // ---- 16 · «Espera, ¿cómo cae en un banco falso alguien tan desconfiado?» Dentro de su cabeza ----
  {
    plato: 'mente', de: 'p118', transicion: 'fundido',
    camara: [
      { pos: [1.4, 2.8, 4.6], mira: [-0.6, 1.25, -1.4], focal: 30, empuje: 0.03 },
      { t: 'p123', pos: [0.6, 2.2, 3.6], mira: [-1.4, 1.3, -2.2], focal: 30, mov: 'suave', dur: 1.2, empuje: 0.03 },
    ],
    actores: {
      millonario: {
        en: 'centro', mira: 'izq', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p119', expresion: 'sospecha' },
          { t: 'p125', expresion: 'sorpresa' },
        ],
      },
    },
    efectos: [{ tipo: 'interrogacion', sobre: 'millonario', t: 'p119', hasta: 'p127f', escala: 5 }],
  },

  // ---- 17 · «Verás, nadie revisó los costales.» Un costal sin abrir en primer término; él, al fondo, mira el bullicio ----
  {
    plato: 'banco', de: 'p128', luz: 'interior_frio', transicion: 'destello',
    camara: [
      { pos: [-2.0, 0.8, 5.0], mira: [-3.2, 1.25, 1.0], focal: 36, empuje: 0.04, foco: 'millonario', desenfoque: 7 },
    ],
    actores: {
      millonario: {
        en: [-2.7, 0, 0.4], mira: 'izq', expresion: 'contento', pose: 'jarras',
        acciones: [{ t: 'p130', expresion: 'risa', bote: true }],
      },
      cajero1: { en: 'cajero1', mira: 'der', pose: 'frotar', expresion: 'contento' },
      apostador1: { en: [-0.4, 0, 0.9], mira: 'izq', pose: 'abajo', expresion: 'contento', acciones: [{ t: 'p129', anda: [-1.3, 0, 0.9], dur: 2 }] },
    },
    efectos: [{ tipo: 'brillos', en: [-3.1, 0.7, 2.6], t: 'p130', hasta: 'p132f' }],
    alFotograma(_, { piezas }) { esconde(piezas.maletin); },
  },
];
