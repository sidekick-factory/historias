// acto5 (el remate): planos 20-25, p175-p213. Washington cree → emboscada → flota japonesa ardiendo → cripto tenía razón → Midway bebe → bote vacío.
import { T, entre } from '../ayudas.js';

const USA = ['usa1', 'usa2', 'usa3'];
const JAP = ['jap1', 'jap2', 'jap3', 'jap4'];

export default [
  // 20 · p175-p180 · "Now Washington believes him,"
  {
    plato: 'washington', de: 'p187',
    camara: [
      { a: [-0.5, 0.45, 0.4], alto: 3.0, lado: -8, focal: 40, empuje: 0.04 },
      { t: 'p189', a: [-0.45, 0.6, 0.4], alto: 2.5, lado: -8, focal: 40, dur: 0.6, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      almirante: { en: 'almirante', mira: 'der', pose: 'sostener', objeto: 'pergamino', expresion: 'serio',
        acciones: [
          { t: 'p189', expresion: 'sorpresa', salta: 0.06, dur: 0.25 },
          { t: 'p190', expresion: 'pensativo', pose: 'pensar' },
        ] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'almirante', t: 'p189' }],
    alFotograma(_, { t, piezas }) {
      if (t >= T('p188')) piezas.mapa_w.userData.partes.chin_midway.visible = true;
    },
  },

  // 21 · p181-p185 · "and three American carriers wait in ambush."
  {
    plato: 'mar', de: 'p193', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { a: [-2, 1.2, -22], alto: 16, lado: 12, altura: 5, focal: 35, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [13, 2.5, -33], t: 'p196', escala: 1.5 },
    ],
    alFotograma(_, { t, piezas }) {
      const X = [-8, -2, 4];
      USA.forEach((k, i) => {
        piezas[k].position.set(X[i], 0.03 * Math.sin(t * 1.6 + i * 2), -22);
        piezas.bote.visible = false;
      });
      JAP.forEach((k) => { piezas[k].visible = false; });
    },
  },

  // 22 · p186-p193 · "Within a day, four Japanese carriers are gone."
  {
    plato: 'mar', de: 'p199', luz: 'amanecer',
    camara: [
      { a: [-2, 0.6, -6], alto: 14, lado: -18, altura: 4.5, focal: 35 },
      { t: 'p203', a: [2, 0.6, -6], alto: 14, lado: -18, altura: 4.5, focal: 35, dur: 2.0, mov: 'suave' },
    ],
    actores: {},
    sacudidas: [{ t: 'p201', fuerza: 1.2 }, { t: 'p202', fuerza: 1.4 }, { t: 'p204', fuerza: 1.6 }, { t: 'p205', fuerza: 1.8 }],
    efectos: [
      { tipo: 'explosion', en: 'jap1', desplaza: [0, 1.2, 0], t: 'p201', escala: 2.2 },
      { tipo: 'humo', en: 'jap1', desplaza: [0, 1.5, 0], t: 'p201', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap2', desplaza: [0, 1.2, 0], t: 'p202', escala: 2.2 },
      { tipo: 'humo', en: 'jap2', desplaza: [0, 1.5, 0], t: 'p202', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap3', desplaza: [0, 1.2, 0], t: 'p204', escala: 2.2 },
      { tipo: 'humo', en: 'jap3', desplaza: [0, 1.5, 0], t: 'p204', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap4', desplaza: [0, 1.2, 0], t: 'p205', escala: 2.2 },
      { tipo: 'humo', en: 'jap4', desplaza: [0, 1.5, 0], t: 'p205', dur: 2, escala: 2 },
    ],
    alFotograma(_, { t, piezas }) {
      const cuando = ['p201', 'p202', 'p204', 'p205'];
      JAP.forEach((k, i) => {
        const arde = t >= T(cuando[i]);
        piezas[k].visible = !arde;
        piezas[k + 'f'].visible = arde;
        const y = arde ? -0.05 * Math.min(1, (t - T(cuando[i])) * 0.5) : 0;
        piezas[k + 'f'].position.y = y;
      });
      USA.forEach((k) => { piezas[k].visible = false; });
      piezas.bote.visible = false;
    },
  },

  // 23 · p194-p202 · "The admirals were wrong, and the codebreaker was right."
  {
    plato: 'washington', de: 'p208',
    camara: [
      { a: [0.6, 1.35, 0.5], alto: 5.0, lado: 0, focal: 35, empuje: 0.03 },
    ],
    actores: {
      almirante: { en: [-0.55, 0, 0.4], mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [{ t: 'p210', cara: [0.2, -0.5] }] },
      cripto: { en: [4.2, 0, 0.7], mira: 'izq', visible: false, pose: 'abajo', expresion: 'orgulloso',
        acciones: [
          { t: 'p208', visible: true, anda: [1.75, 0, 0.7], dur: 1.2 },
          { t: 'p209+0.4', pose: 'jarras', expresion: 'orgulloso', mira: 'izq' },
          { t: 'p215', salta: 0.12, dur: 0.3, expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'almirante', t: 'p211', hasta: 'p217' },
      { tipo: 'brillos', sobre: 'cripto', t: 'p215' },
    ],
  },

  // 24 · p203-p208 · "Midway never ran short of water."
  {
    plato: 'midway', de: 'p219', luz: 'amanecer',
    camara: [
      { a: 'jefe', alto: 2.5, lado: 10, focal: 40, empuje: 0.05 },
    ],
    actores: {
      jefe: { en: 'jefe_radio', mira: 'izq', pose: 'sostener', objeto: 'cubo', expresion: 'contento',
        acciones: [
          { t: 'p221', inclinacion: -6, expresion: 'risa' },
          { t: 'p224', inclinacion: 0, expresion: 'contento', salta: 0.08, dur: 0.25 },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'jefe', ancla: 'manoDer', t: 'p222' },
      { tipo: 'salpicadura', actor: 'jefe', ancla: 'manoDer', t: 'p221', n: 6 },
    ],
    alFotograma(_, { piezas }) {
      for (const k of ['barril_1', 'barril_2', 'barril_3', 'barril_4', 'cartel_agua']) if (piezas[k]) piezas[k].visible = false;
    },
  },

  // 25 · p209-p213 · "Japan ran short of carriers."
  {
    plato: 'mar', de: 'p225', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: [0, 0.2, 0.4], alto: 5, lado: 0, altura: 3, focal: 35, empuje: 0.04 },
      { t: 'p227', a: 'japones', plano: 'medio', lado: 0, focal: 40, dur: 1.2, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      japones: { en: [0, 0.1, 0.4], mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [
          { t: 'p227', expresion: 'mareado', tiembla: true, dur: 0.5 },
          { t: 'p229', expresion: 'sorpresa', cara: [0.4, 0.3] },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'japones', t: 'p227', hasta: 'p229f' },
      { tipo: 'interrogacion', sobre: 'japones', t: 'p229' },
    ],
    alFotograma(_, { piezas }) {
      for (const k of [...USA, ...JAP, 'jap1f', 'jap2f', 'jap3f', 'jap4f']) if (piezas[k]) piezas[k].visible = false;
    },
  },
];
