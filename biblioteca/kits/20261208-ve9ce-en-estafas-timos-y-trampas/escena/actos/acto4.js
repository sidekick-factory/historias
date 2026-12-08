// acto4 · planos 15-18 (palabras 127-167): la pregunta y el mecanismo (planos.md).
import { T } from '../ayudas.js';

const mochilaTira = (_, { t, piezas }) => {
  if (piezas.mochila) { piezas.mochila.position.x += Math.sin(t * 11) * 0.11; piezas.mochila.rotation.z += Math.sin(t * 11) * 0.12; }
};

export default [
  // 15 · «Espera, ¿veinte años prestándole a una caja que nadie ha visto?»
  { plato: 'salon', de: 'p129', luz: 'noche', transicion: 'destello', multitudes: ['fila'],
    camara: [
      { a: 'caja', plano: 'conjunto', lado: 20, empuje: 0.04 },
      { t: 'p135', a: ['banquero', 'caja'], plano: 'medio', lado: 15 },
    ],
    actores: { banquero: { en: [1.65, 0, -1.45], mira: 'izq', agachado: true, objeto: 'lupa', pose: 'sostener', expresion: 'sospecha',
                           acciones: [{ t: 'p137', expresion: 'pensativo' }] } },
    efectos: [{ tipo: 'interrogacion', sobre: 'banquero', t: 'p129', hasta: 'p139f' }] },

  // 16 · «Pues nadie paga abogados para pelear por una caja vacía.»
  { plato: 'juzgado', de: 'p141', luz: 'interior_frio', transicion: 'barrido',
    camara: [
      { pos: [0.1, 2.3, 4.6], mira: [0.3, 1.0, -1.0], focal: 20, empuje: 0.03 },
      { t: 'p149', a: 'caja', plano: 'medio', lado: 5 },
    ],
    actores: {
      juez: { en: 'juez', expresion: 'aburrido' },
      abogado1: { en: 'abogado1', mira: 'der', pose: 'senalar', expresion: 'grito' },
      abogado2: { en: 'abogado2', mira: 'izq', pose: 'senalar', expresion: 'grito', acciones: [{ t: 'p146', bote: true }] },
      ella: { en: 'ella', mira: 'der', pose: 'ofrecer', expresion: 'enfado' },
      sobrino1: { en: 'sobrino1', mira: 'izq', pose: 'ofrecer', expresion: 'enfado' },
      sobrino2: { en: 'sobrino2', mira: 'izq', pose: 'senalar', expresion: 'enfado' },
    },
    efectos: [
      { tipo: 'billetes', actor: 'sobrino1', ancla: 'manoDer', t: 'p143', n: 14 },
      { tipo: 'billetes', actor: 'ella', ancla: 'manoDer', t: 'p145', n: 14 },
    ] },

  // 17 · «Es como ver a dos niños jaloneando una mochila:»
  { plato: 'patio', de: 'p151', transicion: 'fundido',
    camara: [{ a: ['nino1', 'nino2'], plano: 'medio', lado: 0, empuje: 0.05 }],
    actores: {
      nino1: { en: 'nino1', mira: 'der', pose: 'sostener', expresion: 'enfado', acciones: [{ t: 'p151', tiembla: true, dur: 2.2 }] },
      nino2: { en: 'nino2', mira: 'izq', pose: 'sostener', expresion: 'enfado', acciones: [{ t: 'p151', tiembla: true, dur: 2.2 }] },
    },
    efectos: [{ tipo: 'polvo', en: [0, 0, 0.3], t: 'p156' }],
    alFotograma: mochilaTira },

  // 18 · «nadie pregunta si trae algo, todos suponen que hay algo bueno.»
  { plato: 'patio', de: 'p159',
    camara: [
      { a: 'mochila', plano: 'general', altura: 10, lado: 8, empuje: 0.03 },
      { t: 'p163', a: 'mochila', plano: 'medio', lado: -5 },
    ],
    actores: {
      nino1: { en: 'nino1', mira: 'der', pose: 'sostener', expresion: 'grito', acciones: [{ t: 'p159', tiembla: true, dur: 3 }] },
      nino2: { en: 'nino2', mira: 'izq', pose: 'sostener', expresion: 'enfado', acciones: [{ t: 'p159', tiembla: true, dur: 3 }] },
    },
    efectos: [
      { tipo: 'interrogacion', en: [0, 1.7, 0.1], t: 'p159', hasta: 'p162f' },
      { tipo: 'brillos', en: 'mochila', t: 'p164', n: 14 },
      { tipo: 'corazones', en: [0, 2.4, -2.6], t: 'p166', n: 8 },
    ],
    alFotograma: mochilaTira },
];
