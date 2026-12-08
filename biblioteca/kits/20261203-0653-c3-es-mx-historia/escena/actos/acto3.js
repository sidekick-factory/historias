// acto3 · India (planos 14–17, p110 → p135): ciento ochenta toneladas, cuatro meses de viaje, la burla y las cien toneladas enteras.
import { rampa, suave, pulso } from '../ayudas.js';

const MAR = -0.55;

export default [
  // 14 · «Entonces manda ciento ochenta toneladas…» · muelle, atardecer. El barco enorme (filas 4) cargado por la grúa.
  {
    plato: 'muelle', de: 'p110', transicion: 'fundido', luz: 'atardecer', multitudes: [],
    camara: [
      { pos: [-1.8, 1.5, 6.2], mira: [1.4, 0.9, -0.5], focal: 30, empuje: 0.04 },
      { t: 'p112', pos: [5.5, 2.0, 8], mira: [2.5, 2.0, -3], focal: 26, empuje: 0.05 },
    ],
    actores: {
      tudor: {
        en: 'tudor', mira: 'der', pose: 'jarras', expresion: 'contento',
        acciones: [
          { t: 'p111', pose: 'senalar', expresion: 'orgulloso', mira: 'der' },
          { t: 'p113', bote: true, expresion: 'orgulloso' },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'cima', t: 'p113', dur: 1.2, n: 14 },
      { tipo: 'brillos', en: [4, 2.2, -4], t: 'p114', dur: 1.2 },
    ],
    alFotograma(_, { t, piezas }) {
      piezas.barco_carga.visible = true;
      piezas.barco_amarrado.visible = false;
      piezas.contenedor.visible = false;
      const p = piezas.grua.userData.partes;
      p.pescante.rotation.y += 0.22 * Math.sin(t * 1.3);
      p.red.position.y += 0.35 * Math.sin(t * 1.9);
      piezas.barco_carga.position.y += 0.04 * Math.sin(t * 1.6);
    },
  },

  // 15 · «a la India, cuatro meses de viaje.» · el barco cargado se aleja; atardecer → noche.
  {
    plato: 'muelle', de: 'p115', transicion: 'corte', multitudes: [],
    luz: { de: 'atardecer', a: 'noche', desde: 'p115', hasta: 'p121f' },
    camara: [
      { pos: [-0.5, 2.6, 9], mira: [5, 2.4, -10], focal: 26, empuje: 0.02 },
      { t: 'p118', pos: [1.0, 2.8, 8], mira: [9, 2.4, -16], focal: 26, mov: 'suave', dur: 2.5, empuje: 0.02 },
    ],
    actores: {
      tudor: {
        en: [2.9, 0, -1.2], mira: 'der', espaldas: true, pose: 'saludar', expresion: 'contento',
        acciones: [
          { t: 'p118', pose: 'abajo', expresion: 'pensativo' },
          { t: 'p121', pose: 'cruzados', expresion: 'nervioso' },
        ],
      },
    },
    efectos: [
      { tipo: 'onda', en: [9, -0.4, -26], t: 'p118', dur: 1.5 },
      { tipo: 'brillos', en: [4.5, 1.8, -6], t: 'p115', dur: 1.0, n: 8 },
    ],
    alFotograma(_, { t, piezas }) {
      const k = suave(t, 'p115', 'p122');
      const b = piezas.barco_carga;
      b.visible = true;
      piezas.barco_amarrado.visible = false;
      piezas.contenedor.visible = false;
      b.position.set(4 + 9 * k, MAR, -4 - 24 * k);
      b.scale.setScalar(1 - 0.45 * k);
      b.rotation.y = -0.12 * k;
    },
  },

  // 16 · «¡Le va a llegar un barco de agua tibia!» · Calcuta; el mercader se ríe y la multitud se parte de risa.
  {
    plato: 'calcuta', de: 'p122', transicion: 'corte', multitudes: ['risa'],
    camara: [
      { a: 'mercader', plano: 'americano', lado: -12, focal: 28, apunta: 0.6, empuje: 0.04 },
      { t: 'p128', pos: [-0.6, 1.4, 5.2], mira: [0.3, 1.5, 0], focal: 24, empuje: 0.03 },
    ],
    actores: {
      mercader: {
        en: 'mercader', mira: 'der', pose: 'senalar', expresion: 'risa', habla: ['p122', 'p130f'],
        acciones: [
          { t: 'p124', bote: true },
          { t: 'p127', pose: 'senalar', expresion: 'grito', bote: true },
          { t: 'p128', pose: 'jarras', expresion: 'risa', bote: true },
          { t: 'p129', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'exclamacion', sobre: 'mercader', t: 'p126' },
    ],
    alFotograma(_, { piezas }) {
      // el barco aún está lejos, río arriba: es del que se burlan
      const b = piezas.barco_india;
      b.position.set(10.5, -0.4, -3);
    },
  },

  // 17 · «Pero llegan cien toneladas, enteras.» · el barco atraca con el hielo intacto; el mercader, boquiabierto.
  {
    plato: 'calcuta', de: 'p131', transicion: 'destello', multitudes: ['quieta'],
    camara: [
      { pos: [1.0, 4.6, 8.5], mira: [4.0, 2.2, -3], focal: 26, empuje: 0.03 },
      { t: 'p133', a: 'mercader', plano: 'americano', lado: -45, focal: 26, apunta: 0.62, desplaza: [-0.18, 0], empuje: 0.05 },
      { t: 'p135', pos: [3.0, 3.9, 4.5], mira: [3.0, 2.0, -3], focal: 30, empuje: 0.04, dur: 0.3 },
    ],
    actores: {
      mercader: {
        en: 'mercader', mira: 'der', pose: 'jarras', expresion: 'sorpresa',
        acciones: [
          { t: 'p132', pose: 'abrir' },
          { t: 'p134', pose: 'atras', expresion: 'miedo', bote: true },
        ],
      },
    },
    efectos: [
      { tipo: 'brillos', en: 'hielo', t: 'p131', dur: 2.0, n: 16 },
      { tipo: 'exclamacion', sobre: 'mercader', t: 'p133' },
      { tipo: 'brillos', en: 'hielo', t: 'p134', dur: 1.0, n: 18 },
    ],
    alFotograma(_, { t, piezas }) {
      // llega deslizándose desde la derecha y se asienta en el atraque
      const k = suave(t, 'p131', 'p133+0.4');
      const b = piezas.barco_india;
      b.position.set(3 + 6 * (1 - k), -0.4, -3);
    },
  },
];
