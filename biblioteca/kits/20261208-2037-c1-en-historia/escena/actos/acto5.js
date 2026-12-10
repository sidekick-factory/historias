// acto5 (el remate): planos 20-25, p175-p213. Washington cree → emboscada → flota japonesa ardiendo → cripto tenía razón → Midway bebe → bote vacío.
import { T, entre } from '../ayudas.js';

const USA = ['usa1', 'usa2', 'usa3'];
const JAP = ['jap1', 'jap2', 'jap3', 'jap4'];

export default [
  // 20 · p175-p180 · "Now Washington believes him,"
  {
    plato: 'washington', de: 'p175',
    camara: [
      { a: [-0.5, 0.45, 0.4], alto: 3.0, lado: -8, focal: 40, empuje: 0.04 },
      { t: 'p177', a: [-0.45, 0.6, 0.4], alto: 2.5, lado: -8, focal: 40, dur: 0.6, mov: 'suave', empuje: 0.04 },
    ],
    actores: {
      almirante: { en: 'almirante', mira: 'der', pose: 'sostener', objeto: 'pergamino', expresion: 'serio',
        acciones: [
          { t: 'p177', expresion: 'sorpresa', salta: 0.06, dur: 0.25 },
          { t: 'p178', expresion: 'pensativo', pose: 'pensar' },
        ] },
    },
    efectos: [{ tipo: 'exclamacion', sobre: 'almirante', t: 'p177' }],
    alFotograma(_, { t, piezas }) {
      if (t >= T('p176')) piezas.mapa_w.userData.partes.chin_midway.visible = true;
    },
  },

  // 21 · p181-p185 · "and three American carriers wait in ambush."
  {
    plato: 'mar', de: 'p181', luz: 'amanecer', transicion: 'fundido',
    camara: [
      { a: [-2, 1.2, -22], alto: 16, lado: 12, altura: 5, focal: 35, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: [13, 2.5, -33], t: 'p184', escala: 1.5 },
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
    plato: 'mar', de: 'p186', luz: 'amanecer',
    camara: [
      { a: [-2, 0.6, -6], alto: 14, lado: -18, altura: 4.5, focal: 35 },
      { t: 'p190', a: [2, 0.6, -6], alto: 14, lado: -18, altura: 4.5, focal: 35, dur: 2.0, mov: 'suave' },
    ],
    actores: {},
    sacudidas: [{ t: 'p188', fuerza: 1.2 }, { t: 'p189', fuerza: 1.4 }, { t: 'p191', fuerza: 1.6 }, { t: 'p192', fuerza: 1.8 }],
    efectos: [
      { tipo: 'explosion', en: 'jap1', desplaza: [0, 1.2, 0], t: 'p188', escala: 2.2 },
      { tipo: 'humo', en: 'jap1', desplaza: [0, 1.5, 0], t: 'p188', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap2', desplaza: [0, 1.2, 0], t: 'p189', escala: 2.2 },
      { tipo: 'humo', en: 'jap2', desplaza: [0, 1.5, 0], t: 'p189', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap3', desplaza: [0, 1.2, 0], t: 'p191', escala: 2.2 },
      { tipo: 'humo', en: 'jap3', desplaza: [0, 1.5, 0], t: 'p191', dur: 2, escala: 2 },
      { tipo: 'explosion', en: 'jap4', desplaza: [0, 1.2, 0], t: 'p192', escala: 2.2 },
      { tipo: 'humo', en: 'jap4', desplaza: [0, 1.5, 0], t: 'p192', dur: 2, escala: 2 },
    ],
    alFotograma(_, { t, piezas }) {
      const cuando = ['p188', 'p189', 'p191', 'p192'];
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
    plato: 'washington', de: 'p194',
    camara: [
      { a: [0.6, 1.35, 0.5], alto: 5.0, lado: 0, focal: 35, empuje: 0.03 },
    ],
    actores: {
      almirante: { en: [-0.55, 0, 0.4], mira: 'der', pose: 'abajo', expresion: 'triste',
        acciones: [{ t: 'p196', cara: [0.2, -0.5] }] },
      cripto: { en: [4.2, 0, 0.7], mira: 'izq', visible: false, pose: 'abajo', expresion: 'orgulloso',
        acciones: [
          { t: 'p194', visible: true, anda: [1.75, 0, 0.7], dur: 1.2 },
          { t: 'p195+0.4', pose: 'jarras', expresion: 'orgulloso', mira: 'izq' },
          { t: 'p200', salta: 0.12, dur: 0.3, expresion: 'risa' },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'almirante', t: 'p197', hasta: 'p202' },
      { tipo: 'brillos', sobre: 'cripto', t: 'p200' },
    ],
  },

  // 24 · p203-p208 · "Midway never ran short of water."
  {
    plato: 'midway', de: 'p203', luz: 'amanecer',
    camara: [
      { a: 'jefe', alto: 2.5, lado: 10, focal: 40, empuje: 0.05 },
    ],
    actores: {
      jefe: { en: 'jefe_radio', mira: 'izq', pose: 'sostener', objeto: 'cubo', expresion: 'contento',
        acciones: [
          { t: 'p205', inclinacion: -6, expresion: 'risa' },
          { t: 'p208', inclinacion: 0, expresion: 'contento', salta: 0.08, dur: 0.25 },
        ] },
    },
    efectos: [
      { tipo: 'brillos', actor: 'jefe', ancla: 'manoDer', t: 'p206' },
      { tipo: 'salpicadura', actor: 'jefe', ancla: 'manoDer', t: 'p205', n: 6 },
    ],
    alFotograma(_, { piezas }) {
      for (const k of ['barril_1', 'barril_2', 'barril_3', 'barril_4', 'cartel_agua']) if (piezas[k]) piezas[k].visible = false;
    },
  },

  // 25 · p209-p213 · "Japan ran short of carriers."
  {
    plato: 'mar', de: 'p209', luz: 'amanecer', transicion: 'corte',
    camara: [
      { a: [0, 0.2, 0.4], alto: 5, lado: 0, altura: 3, focal: 35, empuje: 0.04 },
      { t: 'p211', a: 'japones', plano: 'medio', lado: 0, focal: 40, dur: 1.2, mov: 'suave', empuje: 0.05 },
    ],
    actores: {
      japones: { en: [0, 0.1, 0.4], mira: 'izq', pose: 'encoger', expresion: 'triste',
        acciones: [
          { t: 'p211', expresion: 'mareado', tiembla: true, dur: 0.5 },
          { t: 'p213', expresion: 'sorpresa', cara: [0.4, 0.3] },
        ] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'japones', t: 'p211', hasta: 'p213f' },
      { tipo: 'interrogacion', sobre: 'japones', t: 'p213' },
    ],
    alFotograma(_, { piezas }) {
      for (const k of [...USA, ...JAP, 'jap1f', 'jap2f', 'jap3f', 'jap4f']) if (piezas[k]) piezas[k].visible = false;
    },
  },
];
