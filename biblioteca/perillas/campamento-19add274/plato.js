// campamento — el campamento nocturno del geólogo (Wyoming, EE. UU., 1872): hoguera, tienda, tocón con las tres piedras, rama con frutas, trípode de topógrafo.
import '../piezas/campamento-piedras.js';
import '../piezas/campamento-rama.js';
import '../piezas/campamento-percha.js';
import '../piezas/campamento-teodolito.js';

export default {
  luz: {
    base: 'noche',
    sol: { az: 120, el: 38, color: [0.5, 0.58, 1.0], fuerza: 0.95, luna: true },
    ambiente: { cielo: [0.16, 0.22, 0.66], suelo: [0.26, 0.12, 0.46] },
    cielo: { arriba: '#0b0f6e', medio: '#2f1fa6', horizonte: '#6a46d6', estrellas: 1 },
    niebla: { color: '#2e2a9a', cerca: 24, lejos: 200 },
    grado: { saturacion: 1.3, contraste: 1.08, vineta: 0.3, resplandor: 1.0 },
  },
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'tierra', color: '#c58a5a' } },
  fondos: [
    { tipo: 'montanas', distancia: 330, alto: 90, base: -8, color: '#2d2a9a', color2: '#4a3cc0', semilla: 4, bruma: 0.35 },
    { tipo: 'colinas', distancia: 150, alto: 28, base: -3, color: '#3b3aa6', color2: '#5a40b8', semilla: 9, bruma: 0.25 },
  ],
  marcas: {
    hoguera: [-1.6, 0, -1.0],
    tocon: [1.6, 0, -0.8],
    geologo: [0.3, 0, 0.4],
    rama: [0.3, 1.2, 0.1],
    mesa_tocon: [1.6, 0.55, -0.8],
  },
  piezas: [
    // --- lo grande, al fondo: mesas de arenisca y colinas en silueta ---
    ['roca', { en: [-9, 0, -17], tam: 7, color: '#6a52b8', semilla: 3 }],
    ['roca', { en: [-4, 0, -19], tam: 5, color: '#7a5ec0', semilla: 8 }],
    ['roca', { en: [6, 0, -18], tam: 8, color: '#6a52b8', semilla: 5 }],
    ['roca', { en: [12, 0, -14], tam: 5.5, color: '#7a5ec0', semilla: 12 }],
    ['roca', { en: [-14, 0, -11], tam: 4.5, color: '#6a52b8', semilla: 6 }],
    ['colina', { en: [-16, 0, -62], radio: 30, alto: 11, color: '#3a2c9c' }],
    ['colina', { en: [34, 0, -58], radio: 24, alto: 8, color: '#43339f' }],
    ['colina', { en: [0, 0, -26], radio: 14, alto: 5, color: '#4a3ea0' }],
    ['colina', { en: [-18, 0, -22], radio: 10, alto: 3.5, color: '#5a46b0' }],
    ['arbol', { en: [-6.5, 0, -8], tipo: 'pino', alto: 6.5, color: '#1f8f6a', semilla: 2 }],
    ['arbol', { en: [7.5, 0, -7], tipo: 'pino', alto: 5.5, color: '#1b7f66', semilla: 5 }],
    ['arbol', { en: [-9.5, 0, -5], tipo: 'pino', alto: 7, color: '#1f8f6a', semilla: 7 }],
    ['arbol', { en: [4.2, 0, -10], tipo: 'pino', alto: 8, color: '#1b7f66', semilla: 9 }],

    // --- la tienda, detrás del geólogo, encendida por el fuego ---
    ['tienda', { en: [-0.4, 0, -4.4], radio: 1.9, alto: 3.1, color: '#efe6cc', color2: '#c4ab74', gira: -6, id: 'tienda' }],
    ['saco', { en: [1.4, 0, -3.5], gira: 20 }],
    ['saco', { en: [1.95, 0, -3.2], tumbado: true, gira: -25 }],

    // --- la hoguera (centro-izquierda) y su asiento ---
    ['hoguera', { en: 'hoguera', id: 'hoguera', tam: 1.1, fuerza: 3.4, alcance: 11 }],
    ['tronco', { en: [-1.8, 0, 0.55], largo: 2.0, radio: 0.22, gira: [0, 12, 0] }],
    ['tocon', { en: [-3.2, 0, -0.2], alto: 0.42, radio: 0.3 }],
    ['roca', { en: [-3.0, 0, -2.0], tam: 0.7, color: '#8f84c8', semilla: 14 }],
    ['roca', { en: [-0.5, 0, -1.7], tam: 0.45, color: '#8f84c8', semilla: 2 }],

    // --- la mesa de las piedras: el tocón grande a la derecha de la hoguera ---
    ['tocon', { en: 'tocon', id: 'tocon', alto: 0.55, radio: 0.85, color: '#9a6638' }],
    ['campamento_piedras', { en: [1.6, 0.55, -0.8], id: 'piedras' }],
    ['roca', { en: [2.7, 0, -0.5], tam: 0.6, color: '#8f84c8', semilla: 21 }],
    ['roca', { en: [0.7, 0, -1.7], tam: 0.38, color: '#9a8ed0', semilla: 31 }],

    // --- la percha con la rama y las frutas (sobre la marca `rama`) ---
    ['campamento_percha', { en: [0.3, 0, 0.1], alto: 1.15, ancho: 0.55 }],
    ['campamento_rama', { en: 'rama', id: 'rama' }],

    // --- primer término ---
    ['saco', { en: [2.5, 0, 1.0], tumbado: true, gira: 40 }],
    ['roca', { en: [2.0, 0, 1.5], tam: 0.35, color: '#9a8ed0', semilla: 41 }],
    ['hierba', { en: [3.1, 0, 0.9], escala: 0.9, color: '#6fae3f', semilla: 2 }],
    ['hierba', { en: [-0.3, 0, 1.9], escala: 0.8, color: '#6fae3f', semilla: 5 }],
    ['roca', { en: [-1.0, 0, 1.6], tam: 0.3, color: '#9a8ed0', semilla: 43 }],

    // --- equipo del geólogo ---
    ['campamento_teodolito', { en: [-4.2, 0, -2.4], gira: 18, id: 'teodolito' }],
    ['caja', { en: [3.4, 0, -2.4], tam: [0.9, 0.6, 0.6], gira: -14 }],
    ['caja', { en: [3.5, 0.6, -2.4], tam: [0.7, 0.5, 0.55], gira: 8 }],
    ['caja', { en: [2.5, 0, -2.9], tam: [0.8, 0.8, 0.8], gira: 30 }],
    ['lampara', { en: [3.4, 1.1, -2.4], tipo: 'mesa', fuerza: 1.2 }],
    ['barril', { en: [4.4, 0, -1.6], alto: 0.85, radio: 0.32 }],
    ['fardo', { en: [-2.3, 0, -3.0], n: 3 }],
    ['cuadro', { en: [0.55, 1.1, -4.3], tipo: 'mapa', ancho: 0.8, alto: 0.6 }],
    ['valla', { en: [-6.5, 0, -2.8], largo: 3, tipo: 'estacas', gira: 80 }],

    // --- matorral y hierba: rompen las líneas y llenan el primer término ---
    ['arbusto', { en: [-4.8, 0, -0.5], color: '#3fb08a', alto: 1.0, semilla: 3 }],
    ['arbusto', { en: [4.9, 0, -3.5], color: '#33a07c', alto: 1.3, semilla: 8 }],
    ['arbusto', { en: [5.4, 0, 0.4], color: '#3fb08a', alto: 0.9, semilla: 6 }],
    ['arbusto', { en: [-2.5, 0, -6.2], color: '#33a07c', alto: 1.4, semilla: 11 }],
    ['arbusto', { en: [2.4, 0, -6.4], color: '#3fb08a', alto: 1.2, semilla: 13 }],
    ['arbusto', { en: [-6.2, 0, -5.4], color: '#33a07c', alto: 1.5, semilla: 15 }],
    ['cactus', { en: [6.4, 0, -5.2], alto: 1.6, flor: false }],
    ['hierba', { dispersa: { n: 18, zona: [-7, -6, 7, 3.2], semilla: 4, libre: [[0.3, 0.3, 1.3], [-1.6, -1, 1.1], [1.6, -0.8, 1.2]], separa: 1.0, escala: [0.6, 1.0] }, color: '#6fae3f' }],
    ['roca', { dispersa: { n: 9, zona: [-8, -7, 8, 2.5], semilla: 17, libre: [[0.3, 0.3, 1.4], [-1.6, -1, 1.3], [1.6, -0.8, 1.4]], separa: 1.6, escala: [0.18, 0.4] }, color: '#8f84c8' }],
  ],
  banco: {
    centro: [0, 0.8, -1], amplitud: 12,
    figurantes: [[-0.7, 0, 0.9], [0.55, 0, -0.1]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -6, focal: 40 },
      { pos: [0.5, 1.5, 1.2], mira: [0.2, 1.45, 0.3], focal: 50 },
      { pos: [1.0, 1.35, 3.4], mira: [1.0, 0.8, -0.8], focal: 35 },
      { a: 'rama', alto: 1.3, apunta: 0.55, focal: 40 },
      { pos: [1.6, 1.05, 0.6], mira: [1.6, 0.7, -0.8], focal: 40 },
      { pos: [0, 2.2, 7.5], mira: [0, 1.0, -1.5], focal: 28 },
    ],
  },
};
