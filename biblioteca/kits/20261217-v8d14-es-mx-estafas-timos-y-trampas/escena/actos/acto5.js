// ACTO 5 · el cambio y el remate (planos 20-23, palabras 187-231): lo atrapan, el diario lo bautiza, los señores quedan de bromistas.
import { rampa, suave, lleva } from '../ayudas.js';

export default [
  // ============================================================ 20 · p187-p200 · la víctima lo ve y llama a un policía
  {
    plato: 'calle', de: 'p180', luz: 'dia', transicion: { tipo: 'barrido', sentido: 'izq' },
    camara: [
      { a: [-0.3, 1.0, 0.4], alto: 7.0, apunta: 0.5, lado: -8, altura: 2, focal: 32, empuje: 0.03 },
      { t: 'p182', a: ['senor', 'timador'], alto: 4.4, apunta: 0.5, lado: 8, altura: 1, focal: 36, sigue: true, dur: 0.5, empuje: 0.05 },
      { t: 'p186', a: ['timador', 'agente'], alto: 3.0, apunta: 0.55, lado: -10, altura: 0, focal: 40, dur: 0.3, empuje: 0.07 },
    ],
    sacudidas: [{ t: 'p186', fuerza: 1.4 }],
    actores: {
      senor: { en: [1.6, 0, 0.4], mira: 'izq', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p182', expresion: 'sorpresa', bote: true }, { t: 'p182', pose: 'senalar', expresion: 'enfado' }, { t: 'p184', pose: 'arriba', expresion: 'enfado', tiembla: true, dur: 0.8 }] },
      timador: { en: [-2.1, 0, 0.5], mira: 'der', pose: 'abajo', expresion: 'contento',
        acciones: [{ t: 'p180', anda: [-1.4, 0, 0.5], dur: 4.0 }, { t: 'p185', expresion: 'miedo', pose: 'arriba' }, { t: 'p186', expresion: 'miedo', tiembla: true, dur: 0.8 }] },
      agente: { en: [4.6, 0, 0.5], mira: 'izq', pose: 'abajo', expresion: 'serio',
        acciones: [{ t: 'p183', anda: [-0.2, 0, 0.5], dur: 2.0 }, { t: 'p186', pose: 'jarras', expresion: 'enfado', bote: true }] },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'senor', t: 'p182' },
      { tipo: 'sudor', sobre: 'timador', t: 'p185', hasta: 'p187' },
      { tipo: 'estrellas', sobre: 'timador', t: 'p186', dur: 0.8 },
    ],
  },
  // ============================================================ 21 · p201-p209 · el diario le da nombre
  {
    plato: 'redaccion', de: 'p188', transicion: { tipo: 'fundido', fotogramas: 7 },
    camara: [
      { a: 'editor', plano: 'medio', lado: 8, altura: 0, focal: 35, empuje: 0.05 },
      { t: 'p191', a: ['editor', 'diario'], alto: 3.6, apunta: 0.5, lado: 0, altura: 0, focal: 35, dur: 0.6, mov: 'suave', empuje: 0.04 },
      { t: 'p192', a: 'diario', alto: 2.4, apunta: 0.55, lado: 0, focal: 35, dur: 0.3, empuje: 0.03 },
    ],
    actores: {
      editor: { en: 'editor', mira: 'der', pose: 'sostener', expresion: 'contento', objeto: 'pergamino',
        acciones: [{ t: 'p189', pose: 'abajo', expresion: 'pillo' }, { t: 'p191', pose: 'senalar', mira: 'der', expresion: 'contento' }, { t: 'p192', pose: 'celebrar', expresion: 'risa', bote: true }] },
    },
    efectos: [{ tipo: 'brillos', en: 'diario', t: 'p192', dur: 1.2, escala: 1.2 }, { tipo: 'notas', junto: 'editor', t: 'p188', dur: 1.4, dir: -1 }],
  },
  // ============================================================ 22 · p210-p219 · los que se rieron son la broma
  {
    plato: 'plaza', de: 'p195', transicion: { tipo: 'fundido', fotogramas: 7 }, multitudes: ['ricos', 'gente'],
    camara: [
      { a: [-0.2, 1.1, 1.4], alto: 3.8, apunta: 0.5, lado: -8, altura: 1, focal: 35, empuje: 0.05 },
      { t: 'p203', a: [0.5, 1.0, -0.8], alto: 4.4, apunta: 0.5, lado: 10, altura: 11, focal: 32, dur: 0.4, empuje: 0.05 },
    ],
    sacudidas: [{ t: 'p203', fuerza: 0.8 }],
    actores: {
      senor: { en: [-1.0, 0, 1.0], mira: 'der', pose: 'sostener', objeto: 'pergamino', expresion: 'sorpresa',
        acciones: [{ t: 'p203', expresion: 'enfado', pose: 'arriba', bote: true }, { t: 'p210', expresion: 'triste', pose: 'encoger' }] },
    },
    efectos: [
      { tipo: 'notas', en: [0.5, 2.2, -0.8], t: 'p199', dur: 2.5, escala: 1.4 },
      { tipo: 'exclamacion', sobre: 'senor', t: 'p203' },
      { tipo: 'sudor', sobre: 'senor', t: 'p208', hasta: 'p214f' },
    ],
  },
  // ============================================================ 23 · p220-fin · «borrowed the word»
  {
    plato: 'plaza', de: 'p217', multitudes: ['agentes', 'gente'],
    camara: [
      { a: [0.4, 1.0, 0.8], plano: 'americano', lado: 0, altura: 2, focal: 38, empuje: 0.03 },
      { t: 'p221', a: [0.4, 2.0, 0.0], alto: 6.5, apunta: 0.5, lado: 0, altura: 4, focal: 32, dur: 3.0, mov: 'suave', empuje: 0.0 },
    ],
    actores: {
      timador: { en: 'timador', mira: 'der', pose: 'cruzados', expresion: 'guino', cara: [0.5, 0],
        acciones: [{ t: 'p218', expresion: 'pillo' }, { t: 'p223', expresion: 'guino', bote: true }] },
      agente: { en: 'agente_izq', mira: 'der', pose: 'jarras', expresion: 'serio' },
    },
    efectos: [{ tipo: 'brillos', en: [0, 4.5, -2.0], t: 'p220', dur: 2.0, escala: 2 }],
    alFotograma(tl, { t, piezas, camara }) {
      const c = piezas.cartel_con; if (!c) return;
      const k = suave(t, 'p220', 'p222');
      lleva(c, [0, 2.2 + 2.3 * k, -4.4 + 2.2 * k], { camara, acerca: 0, escala: 0.3 + 0.7 * k });
    },
  },
];
