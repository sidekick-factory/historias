// ACTO 4 · el mecanismo (planos 15-19, p135-p187): la balanza de la mente, la parada de camión, la ratonera.
import { inclinaBalanza, disparaRatonera } from '../piezas/mente-ayudas.js';
import { T, rampa, suave } from '../ayudas.js';

// Bote amortiguado tras un golpe en `desde` (segundos absolutos): 0 antes, oscila y se apaga.
const rebote = (t, desde, amp = 1, hz = 3.2, caida = 4.5) => {
  const s = t - T(desde);
  return s < 0 ? 0 : amp * Math.exp(-s * caida) * Math.sin(s * hz * 2 * Math.PI);
};

export default [
  // ── 15 · p135–p141 · la moneda de +$1 cae en el plato izquierdo (mente, noche violeta propia: sin `luz`)
  {
    plato: 'mente', de: 'p135', transicion: 'fundido',
    camara: [
      { pos: [-1.1, 1.8, 6.8], mira: [-1.1, 1.0, 0], focal: 24, empuje: 0.05 },
      { t: 'p138', pos: [-1.3, 1.6, 4.6], mira: [-1.9, 1.0, 0], focal: 30, empuje: 0.05, dur: 0.35 },
    ],
    actores: {
      beto: {
        en: 'beto', mira: 'der', pose: 'pensar', expresion: 'pensativo',
        acciones: [
          { t: 'p137', pose: 'senalar', expresion: 'sorpresa' },
          { t: 'p139', pose: 'celebrar', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: [-1.8, 2.3, -0.4], t: 'p138', dur: 1.2 },
      { tipo: 'bombilla', sobre: 'beto', t: 'p139' },
    ],
    alFotograma(_, { t, piezas }) {
      const caer = rampa(t, 'p136', 'p138');
      inclinaBalanza(piezas, -4 * suave(t, 'p138', 'p138+0.3') + rebote(t, 'p138', 2.2));
      if (piezas.moneda1) {
        piezas.moneda1.position.y += 5 * (1 - caer * caer);
        piezas.moneda1.visible = t >= T('p136');
      }
    },
  },

  // ── 16 · p142–p153 · la montaña de «lo que ya ofreciste» cae al plato derecho y la balanza se hunde
  {
    plato: 'mente', de: 'p142',
    camara: [
      { pos: [-0.9, 2.5, 9.4], mira: [-0.9, 2.0, 0], focal: 26, empuje: 0.04 },
      { t: 'p149', pos: [-0.8, 2.1, 7.9], mira: [-0.8, 1.5, 0], focal: 26, empuje: 0.05, dur: 0.4 },
    ],
    sacudidas: [{ t: 'p149', fuerza: 1.8 }],
    actores: {
      beto: {
        en: 'beto', mira: 'der', pose: 'senalar', expresion: 'sorpresa',
        acciones: [
          { t: 'p145', pose: 'encoger', expresion: 'nervioso' },
          { t: 'p149', pose: 'taparse', expresion: 'miedo', tiembla: true, dur: 0.8 },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'beto', t: 'p146' },
      { tipo: 'polvo', en: [1.8, 1.4, 0.3], t: 'p149', escala: 1.8 },
      { tipo: 'sudor', sobre: 'beto', t: 'p150', hasta: 'p153f' },
    ],
    alFotograma(_, { t, piezas }) {
      if (piezas.montana) piezas.montana.visible = t >= T('p146');
      const caer = rampa(t, 'p147', 'p149');
      const g = -4 + 25 * suave(t, 'p149', 'p149+0.45') + rebote(t, 'p149+0.45', 2.5, 2.6, 3.5);
      inclinaBalanza(piezas, g, { caida: 8 * (1 - caer * caer) });
    },
  },

  // ── 17 · p154–p166 · esperar el camión: el reloj de la calle gira rapidísimo
  {
    plato: 'parada', de: 'p154', luz: 'atardecer', transicion: 'fundido',
    camara: [
      { pos: [2.2, 1.8, 6.4], mira: [0.8, 1.0, 0], focal: 26, empuje: 0.04 },
      { t: 'p160', pos: [1.7, 3.2, 3.3], mira: [1.8, 3.3, -0.4], focal: 40, empuje: 0.05, dur: 0.3 },
      { t: 'p163', pos: [0.4, 1.5, 3.8], mira: [0, 1.2, 0.6], focal: 40, empuje: 0.04, dur: 0.3 },
    ],
    actores: {
      beto: {
        en: 'beto', mira: 'izq', pose: 'cruzados', expresion: 'aburrido',
        acciones: [
          { t: 'p157', mira: 'der', bote: true },
          { t: 'p159', mira: 'izq' },
          { t: 'p163', expresion: 'dormido', pose: 'abajo', mira: 'der' },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', en: [1.8, 4.2, -0.4], t: 'p160', escala: 1.3 },
      { tipo: 'zetas', sobre: 'beto', t: 'p163', hasta: 'p166f' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = Math.max(0, t - T('p160'));
      if (piezas.reloj) {
        const P = piezas.reloj.userData.partes;
        P.minutero.rotation.z = -k * 15;
        P.horaria.rotation.z = -k * 1.25;
      }
    },
  },

  // ── 18 · p167–p173 · irse es aceptar que los tiraste: dos pasos, mira el reloj y vuelve
  {
    plato: 'parada', de: 'p167', luz: 'atardecer',
    camara: [
      { a: 'beto', alto: 4.6, apunta: 0.88, lado: 6, sigue: true, empuje: 0.035 },
    ],
    actores: {
      beto: {
        en: 'beto', mira: 'izq', pose: 'jarras', expresion: 'enfado',
        acciones: [
          { t: 'p168', anda: 'beto_sale', dur: 0.75, pose: 'abajo' },
          { t: 'p170', mira: 'izq', cara: [0.8, 0.9], expresion: 'miedo' },
          { t: 'p171+0.1', anda: 'beto', dur: 0.7, cara: [0, 0] },
          { t: 'p172', expresion: 'triste', pose: 'encoger', mira: 'der' },
        ],
      },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'beto', t: 'p170', hasta: 'p173f' },
    ],
    alFotograma(_, { t, piezas }) {
      const k = Math.max(0, t - T('p160'));
      if (piezas.reloj) {
        const P = piezas.reloj.userData.partes;
        P.minutero.rotation.z = -k * 15;
        P.horaria.rotation.z = -k * 1.25;
      }
    },
  },

  // ── 19 · p174–p187 · la ratonera con el billete de 20 de cebo; salta en «trampa» (p186)
  {
    plato: 'mente', de: 'p174', transicion: 'fundido',
    camara: [
      { pos: [8, 2.5, 7.2], mira: [8, 0.45, 0], focal: 30, empuje: 0.05 },
      { t: 'p182', pos: [8, 1.9, 5.4], mira: [8, 0.45, 0], focal: 30, mov: 'suave', dur: 1.2, empuje: 0.05 },
      { t: 'p186', pos: [8, 1.3, 5.6], mira: [8, 0.6, 0], focal: 30, mov: 'corte', empuje: 0.03 },
    ],
    sacudidas: [{ t: 'p186', fuerza: 2.2 }],
    actores: {
      beto: {
        en: 'beto_trampa', mira: 'der', agachado: true, pose: 'abajo', expresion: 'codicia',
        acciones: [
          { t: 'p175', anda: [6.9, 0, 1.0], dur: 3.4 },
          { t: 'p186', agacha: false, salta: 0.5, dur: 0.5, tiembla: true, expresion: 'grito', pose: 'arriba' },
        ],
      },
      lupe: {
        en: 'lupe_trampa', mira: 'izq', agachado: true, pose: 'abajo', expresion: 'codicia',
        acciones: [
          { t: 'p175', anda: [9.2, 0, 1.0], dur: 3.4 },
          { t: 'p183', expresion: 'nervioso' },
          { t: 'p186', agacha: false, salta: 0.5, dur: 0.5, tiembla: true, expresion: 'grito', pose: 'arriba' },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'lupe', t: 'p180' },
      { tipo: 'destello', en: [8, 0.7, -0.4], t: 'p186', escala: 1.4 },
      { tipo: 'estrellas', sobre: 'beto', t: 'p186+0.1', hasta: 'p187f' },
      { tipo: 'estrellas', sobre: 'lupe', t: 'p186+0.1', hasta: 'p187f' },
      { tipo: 'polvo', en: [8, 0, -0.2], t: 'p186+0.1' },
    ],
    alFotograma(_, { t, piezas }) {
      disparaRatonera(piezas, rampa(t, 'p186', 'p186+0.12'));
    },
  },
];
