// acto4 · planos 16–20 (p132–p182): la pregunta y el mecanismo.
//   16 oficina noche azul: el sheriff, de noche, mira las esposas de la pared.   «But wait, why didn't the sheriff just arrest him?»
//   17 pueblo atardecer (lo imagina): en la tarima, junto a la caja, ante todo el pueblo.   «…counterfeiting machine with tax money.»
//   18 chicago noche: los tres timadores bajo la farola, con su regla.   «Old con men have a rule…»
//   19 oficina noche azul: la caja a la luz de la lámpara y el sheriff, codicioso, detrás.   «The box only fools people…»
//   20 oficina noche azul: el teléfono de la pared suena; el sheriff tapa la caja con los brazos abiertos y no lo coge.
import { rampa, T } from '../ayudas.js';

// Noche de luna en la oficina: azul, pero que se lea (la luna entra por la ventana de la derecha; la lámpara y la vela
// del escritorio ponen el charco cálido sobre la caja y la cara del sheriff).
const NOCHE_AZUL = {
  base: 'noche',
  sol: { az: 96, el: 30, color: [0.42, 0.58, 1.0], fuerza: 1.3, luna: true },
  ambiente: { cielo: [0.12, 0.2, 0.86], suelo: [0.1, 0.12, 0.56] },
  tarjeta: { dir: 0.6, amb: 3.0 }, puntuales: 0.5,
  grado: { exposicion: 1.2, saturacion: 1.12, contraste: 1.06, vineta: 0.3, resplandor: 0.9 },
};

// Las palancas de la caja suben y bajan (función pura de t).
function palancas(piezas, t, desde, hasta) {
  const caja = piezas.caja;
  if (!caja || t < T(desde) || t > T(hasta)) return;
  const pa = caja.userData.partes || {};
  for (let i = 0; i < 3; i++) if (pa['palanca' + i]) pa['palanca' + i].rotation.z = Math.sin((t - T(desde)) * 9 + i * 2.1) * 0.45;
}

export default [
  // ---------------------------------------------------------------- 16 · ¿por qué no lo detuvo?
  {
    plato: 'oficina', de: 'p136', transicion: 'fundido', luz: NOCHE_AZUL,
    camara: [
      { a: ['sheriff', 'esposas'], plano: 'medio', lado: -14, altura: 2, balanceo: -6, focal: 40, desplaza: [0.04, 0.16], empuje: 0.05 },
      { t: 'p140', a: ['sheriff', 'esposas'], plano: 'primer', lado: -8, altura: 4, balanceo: -6, focal: 45, desplaza: [0.04, 0.16], dur: 0.35, empuje: 0.07 },
    ],
    actores: {
      sheriff: {
        en: 'silla', agachado: true, mira: 'der', pose: 'pensar', expresion: 'pensativo', cara: [0.4, 0.5],
        acciones: [
          { t: 'p137', bote: true },
          { t: 'p139', pose: 'rascar', expresion: 'sospecha', cara: [0.7, 0.6] },
        ],
      },
    },
    efectos: [
      { tipo: 'interrogacion', sobre: 'sheriff', t: 'p137' },
      { tipo: 'brillos', en: [2.05, 1.72, -2.9], t: 'p141', n: 6, escala: 0.6 },
    ],
    alFotograma(_, { t, piezas }) {
      // las esposas se mecen en su clavo cuando se habla de detenerlo
      const e = piezas.esposas; if (!e) return;
      e.scale.multiplyScalar(1.7);   // atrezo grande: que se lean en el plano medio
      const pa = e.userData.partes || {};
      const k = rampa(t, 'p140', 'p142f');
      const a = Math.sin((t - T('p140')) * 10) * 0.25 * (1 - k * 0.5) * (t >= T('p140') ? 1 : 0);
      if (pa.argolla_izq) pa.argolla_izq.rotation.z += a;
      if (pa.argolla_der) pa.argolla_der.rotation.z += a;
    },
  },

  // ---------------------------------------------------------------- 17 · tendría que confesarlo ante todo el pueblo
  {
    plato: 'pueblo', de: 'p143', transicion: 'destello', luz: 'atardecer', multitudes: ['vecinos'],
    camara: [
      { pos: [-32.1, 3.7, 10.5], mira: [-31.9, 1.75, -1.4], focal: 50, empuje: 0.03 },
      { t: 'p152', pos: [-31.9, 3.0, 7.6], mira: [-32.2, 1.9, -1.45], focal: 75, dur: 0.35, empuje: 0.04 },
    ],
    actores: {
      sheriff: {
        en: 'tarima', mira: 'der', pose: 'encoger', expresion: 'nervioso', cara: [-0.3, 0],
        acciones: [
          { t: 'p148', pose: 'abajo', expresion: 'nervioso', tiembla: true, dur: 0.5 },
          { t: 'p153', pose: 'senalar', expresion: 'miedo' },
          { t: 'p155', pose: 'taparse', expresion: 'grito', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'sheriff', t: 'p148' },
      { tipo: 'brillos', en: [-31.1, 2.0, -1.4], t: 'p152', n: 8 },
      { tipo: 'exclamacion', sobre: 'sheriff', t: 'p155' },
      { tipo: 'exclamacion', en: [-33.6, 2.3, 2.6], t: 'p155', escala: 0.8 },
      { tipo: 'exclamacion', en: [-30.4, 2.3, 2.9], t: 'p155+0.08', escala: 0.8 },
      { tipo: 'exclamacion', en: [-32.0, 2.3, 4.2], t: 'p155+0.16', escala: 0.8 },
    ],
  },

  // ---------------------------------------------------------------- 18 · la regla de los timadores
  {
    plato: 'chicago', de: 'p157', transicion: 'fundido', multitudes: [],
    camara: [
      { a: ['timador1', 'conde', 'timador2'], plano: 'americano', altura: 3, focal: 38, empuje: 0.04 },
      { t: 'p165', a: ['timador1', 'conde', 'timador2'], plano: 'medio', altura: 3, focal: 40, dur: 0.3, empuje: 0.06 },
    ],
    actores: {
      timador1: { en: 'timador1', mira: 'der', pose: 'cruzados', expresion: 'pillo', acciones: [
        { t: 'p159', bote: true }, { t: 'p162', bote: true }, { t: 'p165', expresion: 'guino', bote: true },
      ] },
      conde: { en: 'conde', mira: 'izq', pose: 'saludar', expresion: 'pillo', acciones: [
        { t: 'p159', bote: true }, { t: 'p162', bote: true },
        { t: 'p163', pose: 'senalar', expresion: 'orgulloso' },
        { t: 'p165', pose: 'saludar', expresion: 'guino', bote: true },
      ] },
      timador2: { en: 'timador2', mira: 'izq', pose: 'jarras', expresion: 'pillo', acciones: [
        { t: 'p159', bote: true }, { t: 'p162', bote: true }, { t: 'p165', expresion: 'guino', bote: true },
      ] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'conde', t: 'p165', n: 10 },
    ],
  },

  // ---------------------------------------------------------------- 19 · solo engaña a quien quiere delinquir
  {
    plato: 'oficina', de: 'p169', transicion: 'corte', luz: NOCHE_AZUL,
    camara: [
      { a: ['caja', 'sheriff'], plano: 'medio', lado: -10, altura: 4, apunta: 0.5, focal: 35, desplaza: [0.03, 0.07], empuje: 0.05 },
      { t: 'p176', a: ['caja', 'sheriff'], plano: 'medio', lado: -6, altura: 4, apunta: 0.6, focal: 42, desplaza: [0.03, 0.1], dur: 0.35, empuje: 0.08 },
    ],
    actores: {
      sheriff: {
        en: [1.38, 0, -0.95], mira: 'izq', pose: 'frotar', expresion: 'codicia', cara: [0.4, -0.4],
        acciones: [
          { t: 'p172', bote: true },
          { t: 'p174', expresion: 'risa', pose: 'celebrar' },
          { t: 'p176', pose: 'frotar', expresion: 'codicia' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: 'ranura', t: 'p174', n: 14 },
      { tipo: 'brillos', en: [0.25, 1.15, -0.5], t: 'p171', n: 8 },
    ],
    alFotograma(_, { t, piezas }) { palancas(piezas, t, 'p172', 'p179f'); },
  },

  // ---------------------------------------------------------------- 20 · y los delincuentes no llaman a la policía
  {
    plato: 'oficina', de: 'p180', transicion: 'corte', luz: NOCHE_AZUL,
    camara: [
      // desde la izquierda y delante: el sheriff, la caja delante de él y el teléfono de la pared caben en el mismo eje
      { pos: [-1.0, 2.5, 1.8], mira: [0.9, 1.15, -1.6], focal: 32, empuje: 0.05 },
      { t: 'p183', pos: [-0.4, 2.3, 0.9], mira: [0.8, 1.2, -1.7], focal: 36, dur: 0.3, empuje: 0.08 },
    ],
    sacudidas: [{ t: 'p181', fuerza: 0.6 }],
    actores: {
      sheriff: {
        en: [0.4, 0, -1.7], mira: 'der', pose: 'abrir', expresion: 'nervioso', cara: [0.6, 0.2],
        acciones: [
          { t: 'p181', expresion: 'miedo', bote: true },
          { t: 'p183', mira: 'izq', expresion: 'nervioso', tiembla: true, dur: 0.6 },
          { t: 'p185', mira: 'der', expresion: 'miedo' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'sheriff', t: 'p181' },
      { tipo: 'notas', en: [2.5, 1.75, -2.8], t: 'p181+0.1', n: 4 },
      { tipo: 'exclamacion', sobre: 'sheriff', t: 'p183' },
    ],
    alFotograma(_, { t, piezas }) {
      // el teléfono suena: las campanillas se agitan y la caja tiembla en la pared (a golpes de timbre)
      const tel = piezas.telefono; if (!tel || t < T('p181')) return;
      const s = t - T('p181');
      const timbre = Math.sin(s * Math.PI / 0.7) > -0.2 ? 1 : 0;   // timbrazos de ~0,55 s con un respiro
      const vib = Math.sin(s * 70) * timbre;
      const pa = tel.userData.partes || {};
      if (pa.campanas) pa.campanas.rotation.z = vib * 0.14;
      tel.position.x += vib * 0.012;
      tel.rotation.z = vib * 0.03;
    },
  },
];
