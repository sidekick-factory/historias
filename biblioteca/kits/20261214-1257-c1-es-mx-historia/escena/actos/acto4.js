// acto4 — planos 16–21 (p151–p210, 45.0–60.0 s): la comparación de los faros, el paso vacío al amanecer, Aníbal sale con el
// botín, Roma se burla de Fabio, el guiño de Fabio y el buey que abre la puerta.
import '../piezas/bueyfuego.js';
import { T, rampa, suave, lleva } from '../ayudas.js';

const lerp = (a, b, k) => a + (b - a) * k;

export default [
  // 16 · carretera de noche: dos faros avanzan hacia la cámara; ráfaga al peatón que se lo imagina (bombilla)
  {
    plato: 'carretera', de: 'p151', transicion: 'fundido',
    camara: [
      { pos: [0.6, 0.8, 10], mira: [-0.6, 3.8, -26], focal: 28, empuje: 0.03 },
      { t: 'p158', a: 'centinela', plano: 'americano', apunta: 0.55, lado: 14, altura: 2, focal: 30, desplaza: [0.22, 0], empuje: 0.02, desenfoque: 0 },
    ],
    actores: {
      centinela: {
        en: 'peaton', mira: 'izq', pose: 'pensar', expresion: 'pensativo', objeto: null, visible: false, cara: [0.6, 0.1],
        acciones: [
          { t: 'p158-0.05', visible: true },
          { t: 'p163', expresion: 'sorpresa', pose: 'senalar' },
        ],
      },
    },
    efectos: [
      { tipo: 'bombilla', sobre: 'centinela', t: 'p163', dur: 1.2 },
      { tipo: 'brillos', sobre: 'centinela', t: 'p165', dur: 0.9 },
    ],
    alFotograma(_, { t, piezas }) {
      // el coche viene de lejos y se queda en el fondo: solo se ven los faros acercándose
      const k = rampa(t, 'p151', 'p166f');
      if (piezas.coche) piezas.coche.position.set(-1, 0, lerp(-30, -5, k * (2 - k)));
    },
  },

  // 17 · el paso vacío al amanecer: rocas, el escudo caído, ni un alma
  {
    plato: 'paso', de: 'p167', luz: 'amanecer', transicion: 'fundido', multitudes: [],
    camara: [
      { pos: [0.6, 1.1, 5.6], mira: [-0.4, 1.0, -4], focal: 28, empuje: 0.05 },
    ],
    actores: {},
    efectos: [
      { tipo: 'polvo', en: [0.5, 0, -3], t: 'p168', dur: 1.6, escala: 1.2 },
      { tipo: 'polvo', en: 'escudo', t: 'p172', dur: 1.2 },
    ],
  },

  // 18 · Aníbal al frente cruza el hueco, el ejército detrás y el carro del botín
  {
    plato: 'paso', de: 'p175', luz: 'amanecer', multitudes: ['tropa'],
    camara: [
      { a: 'aniba', plano: 'americano', altura: -8, lado: 10, focal: 30, sigue: true, empuje: 0 },
      { t: 'p180', a: [3.5, 0.8, -6.2], plano: 'entero', lado: 38, altura: -3, focal: 32, empuje: 0 },
      { t: 'p181', a: [3.5, 0.8, -5.0], mov: 'lineal', dur: 1.0, plano: 'entero', lado: 38, altura: -3, focal: 32, empuje: 0 },
    ],
    actores: {
      aniba: {
        en: [0, 0, -4.4], mira: 'der', pose: 'jarras', expresion: 'orgulloso',
        acciones: [
          { t: 'p175', anda: [0, 0, -0.9], vel: 1.7 },
          { t: 'p180', bote: true },
          { t: 'p182', expresion: 'contento' },
        ],
      },
    },
    efectos: [
      { tipo: 'monedas', en: [3.5, 1.4, -5.5], t: 'p181', dur: 1.3, n: 14 },
    ],
    alFotograma(_, { t, piezas, camara }) {
      // el carro del botín sale de detrás del risco y marcha junto al ejército (a 1,7 m/s, como la tropa)
      const dt = t - T('p175');
      if (piezas.botin) {
        piezas.botin.position.set(3.5, 0, -8.1 + 1.7 * dt);
        const r = (-1.7 * dt) / 0.55;
        const p = piezas.botin.userData.partes || {};
        if (p.rueda_izq) p.rueda_izq.rotation.z = r;
        if (p.rueda_der) p.rueda_der.rotation.z = r;
      }
    },
  },

  // 19 · Roma se burla de Fabio
  {
    plato: 'colina', de: 'p183', luz: 'amanecer', multitudes: ['romanos'],
    camara: [
      { pos: [-0.1, 1.7, 5.9], mira: [-0.2, 1.0, 0], focal: 30, empuje: 0.03 },
      { t: 'p188', pos: [-0.3, 1.4, 4.0], mira: [0, 1.15, 0], focal: 40, empuje: 0.03 },
    ],
    actores: {
      fabio: { en: 'fabio', mira: 'der', pose: 'encoger', expresion: 'triste', cara: [0.2, -0.2],
        acciones: [{ t: 'p188', expresion: 'enfado', pose: 'abajo' }] },
      centinela: { en: [-1.1, 0, 0.5], mira: 'der', pose: 'senalar', expresion: 'risa', objeto: null,
        acciones: [{ t: 'p185', bote: true }, { t: 'p189', salta: 0.15, dur: 0.3 }] },
      minucio: { en: [-2.0, 0, 0.1], mira: 'der', pose: 'senalar', expresion: 'risa', objeto: null,
        acciones: [{ t: 'p187', pose: 'abajo', bote: true }, { t: 'p190', bote: true }] },
    },
    efectos: [
      { tipo: 'sudor', sobre: 'fabio', t: 'p188', dur: 1.4 },
      { tipo: 'enfado', junto: 'fabio', t: 'p189', dur: 1.2, dir: 1 },
    ],
  },

  // 20 · primer plano de Fabio: guiño y orgullo
  {
    plato: 'colina', de: 'p191', luz: 'amanecer', multitudes: [],
    camara: [
      { a: 'fabio', plano: 'primer', apunta: 0.85, lado: 6, focal: 50, empuje: 0.05 },
    ],
    actores: {
      fabio: { en: 'fabio', mira: 'der', pose: 'cruzados', expresion: 'guino', cara: [0.3, 0.05],
        acciones: [{ t: 'p194', expresion: 'orgulloso' }, { t: 'p197', bote: true }] },
    },
    efectos: [
      { tipo: 'brillos', sobre: 'fabio', t: 'p197', dur: 1.0 },
    ],
  },

  // 21 · el paso abierto y el buey tranquilo en primer término
  {
    plato: 'paso', de: 'p199', luz: 'amanecer', multitudes: [],
    camara: [
      { pos: [0.6, 0.6, 9.8], mira: [0.5, 0.05, 3.5], focal: 40, empuje: 0.02 },
      { t: 'p205', pos: [0, 2.6, 10], mira: [0, 2.8, -6], focal: 26, empuje: 0.02 },
    ],
    actores: {},
    efectos: [
      { tipo: 'brillos', en: 'buey_final', desplaza: [0, 1.7, 0], t: 'p208', dur: 1.2 },
      { tipo: 'polvo', en: [-0.5, 0, -6], t: 'p205', dur: 1.4, escala: 1.4 },
    ],
    alFotograma(_, { t, plato, piezas }) {
      if (!piezas.buey_fin) {
        const g = plato.pon(['bueyfuego', { en: 'buey_final', gira: [0, -50, 0], id: 'buey_fin', llama: false, lena: false, color: '#7a4a2a', mancha: '#d8c4a8' }]);
        plato.reposo(g, { visible: false });
      }
      const b = piezas.buey_fin;
      b.visible = true;
      const p = b.userData.partes || {};
      if (p.cabeza) p.cabeza.rotation.z = -0.08 + 0.07 * Math.sin(t * 2.4);
    },
  },
];
