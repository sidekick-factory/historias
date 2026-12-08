// Plató «caribe» · isla de Martinica (trópico), luz `dia` con el sol alto. Planos 1, 8 y 9.
//   Mar turquesa en tres bandas (profundo, medio, bajío) a y ≈ -0,17 / -0,14 / -0,11; la arena está en y = 0.
//   La orilla es z = zOrilla(x) (arena hacia +Z): -3,6 de media y una ENSENADA (z = 0,75) entre x = -1 y 8,4.
//   El embarcadero de tablones corre a lo largo de la ensenada (x -0,1..8,3, z 0,45..1,45) y el barco_hielo
//   atraca a su lado, en el mar, en la marca `embarcadero` [3, 0, -1] (reposo del `barco`).
//   Fondo: isla lejana con palmeras (`isla`, z -34), volcán verde y montañas de fondo.
import '../piezas/hielo.js';
import '../piezas/caribe-playa.js';
import '../piezas/caribe-embarcadero.js';
import '../piezas/caribe-isla.js';
import '../piezas/caribe-canoa.js';
import '../piezas/caribe-sombrilla.js';
import '../piezas/caribe-cocos.js';
import '../piezas/caribe-boya.js';
import '../piezas/caribe-estrella.js';
import { zOrilla } from '../piezas/caribe-playa.js';

const marcas = {
  embarcadero: [3, 0, -1],        // donde atraca el barco (centro del casco, proa a +X)
  pila: [-1.5, 0, 1],             // la pila de hielo descargada (id pila_caribe)
  tudor: [-0.2, 0, 2],
  comprador: [1.6, 0, 1.8],
  // plano 1: el barco recorre el mar de izquierda a derecha (y = 0; alFotograma: position.set(x, 0, z))
  mar_ini: [-13, 0, -19],
  mar_fin: [3, 0, -19],
  cam1: [-1.5, 0.5, -4.5],        // cámara sugerida del plano 1 (sobre el agua, a ras): pos; mira [0, 2.6, -19], focal 28
  isla: [4, 0, -36],              // la isla de fondo
  muelle: [4.1, 0.32, 0.95],      // centro de la cubierta del embarcadero (y = superficie de los tablones)
  orilla: [-6, 0, zOrilla(-6)],
};

const PALMAS = '#3dbb4a';
const palma = (x, z, alto, semilla, extra = {}) => ['arbol', { en: [x, 0, z], tipo: 'palmera', alto, semilla, color: PALMAS, ...extra }];
const arbusto = (x, z, flores, semilla, alto = 1.1) => ['arbusto', { en: [x, 0, z], alto, color: '#3fae45', flores, semilla }];
const roca = (x, z, tam, semilla, y = 0) => ['roca', { en: [x, y, z], tam, semilla, color: '#8f8aa0', musgo: semilla % 2 === 0 }];

// manchas de espuma sobre el agua (charcos blancos planos): bajío z > -10, banda media z < -10
const espuma = [[1.8, -8.0, 1.8], [-0.4, -9.2, 2.6], [3.6, -6.6, 1.4], [-4.8, -8.4, 2.0], [6.4, -9.0, 2.2], [0.8, -13, 3.0], [-5, -14.5, 2.6], [5, -15.5, 2.4], [-1.5, -17, 2.8]]
  .map(([x, z, a]) => ['charco', { en: [x, z > -10 ? -0.12 : -0.15, z], ancho: a, fondo: a * 0.17, color: '#ffffff', borde: null }]);

const piezas = [
  // el mar en tres bandas de turquesa, la arena y su orilla
  ['mar', { en: [0, -0.2, -600], ancho: 2400, fondo: 1210, color: '#0e8fd8' }],
  ['mar', { en: [0, -0.17, -17], ancho: 600, fondo: 14, color: '#16c3d4', velocidad: 0.5 }],
  ['mar', { en: [0, -0.14, -2], ancho: 600, fondo: 16, color: '#63f0d8', velocidad: 0.4 }],
  ['caribe_playa', {}],

  // el fondo: isla con palmeras, una islita y el volcán detrás
  ['caribe_isla', { en: marcas.isla, id: 'isla', radio: 16, semilla: 3, palmas: 11, altoPalma: 14 }],
  ['caribe_isla', { en: [-46, 0, -60], radio: 9, palmas: 5, semilla: 8, gira: 10, altoPalma: 14 }],
  ['caribe_isla', { en: [58, 0, -75], radio: 11, palmas: 6, semilla: 5, altoPalma: 14 }],

  // el embarcadero, el barco, la pila, el charco
  ['caribe_embarcadero', { en: [4.1, 0, 0.95], id: 'embarcadero' }],
  ['barco_hielo', { en: marcas.embarcadero, id: 'barco', filas: 3, color: '#1f5fae', color2: '#ffd23f' }],
  ['pila_hielo', { en: marcas.pila, id: 'pila_caribe', n: 9, semilla: 4 }],
  ['charco', { en: [-1.5, 0.02, 1.15], id: 'charco', ancho: 4.4, fondo: 2.8, color: '#3aa9ff', borde: '#c9a468', escala: 0.02 }],

  // palmeras de la orilla: detrás de Tudor, a la izquierda, a la derecha y en primer término
  palma(-2.9, -1.6, 8.5, 2),
  palma(-5.6, -2.4, 10, 6),
  palma(-8.8, -1.2, 8, 9),
  palma(-12.5, 0.8, 9.5, 4),
  palma(10.2, -1.6, 9.5, 3),
  palma(12.8, 1.2, 8, 7),
  palma(15.5, -2.2, 10.5, 5),
  palma(-7.2, 5.4, 8.2, 1),
  palma(9.8, 6.4, 7.4, 11),
  palma(0.6, -2.4, 5.8, 13),      // palmera joven en la punta de la arena, al lado de la ensenada

  // el mar de primer término del plano 1: una boya, manchas de espuma y una barquita lejana
  ['caribe_boya', { en: [-0.3, -0.1, -8.4], escala: 0.7 }],
  ['caribe_boya', { en: [4.6, -0.1, -11.5], color: '#ffd23f', escala: 0.9 }],
  ...espuma,
  // la aldea, a la izquierda: chozas y el puesto de fruta
  ['choza', { en: [-9.4, 0, 2.2], radio: 2.0, alto: 1.8, color: '#f1d28f', semilla: 2 }],
  ['choza', { en: [-13.6, 0, -0.8], radio: 1.8, alto: 1.7, color: '#f4a87a', semilla: 4, gira: 20 }],
  ['choza', { en: [-12.2, 0, 4.8], radio: 1.6, alto: 1.6, color: '#8fd9c9', semilla: 7, gira: -15 }],
  ['puesto', { en: [-5.4, 0, 3.2], color: '#ffc21f', color2: '#ffffff', genero: 'fruta', semilla: 3 }],
  ['caribe_cocos', { en: [-3.3, 0, 3.6], n: 9 }],
  ['banderines', { en: [-8.4, 3.6, -0.3], largo: 8, n: 14 }],
  ['barril', { en: [-6.9, 0, 2.2], alto: 0.9 }],
  ['caja', { en: [-7.7, 0, 3.8], tam: 0.8, gira: 20 }],
  ['caja', { en: [-7.6, 0.8, 3.7], tam: 0.6, gira: -10 }],
  ['saco', { en: [-4.2, 0, 4.7], gira: 25, alto: 0.7 }],

  // la ensenada y el embarcadero: cajas, barriles, canoa, rocas
  ['caribe_canoa', { en: [6.4, 0, 3.9], gira: -10 }],
  ['barril', { en: [7.6, 0.32, 0.8], alto: 0.9, radio: 0.34 }],
  ['caja', { en: [6.6, 0.32, 1.0], tam: 0.75, gira: 12 }],
  ['caja', { en: [1.6, 0.32, 0.9], tam: 0.55, gira: -18 }],
  ['fardo', { en: [3.9, 0.32, 1.1], n: 3 }],
  roca(-2.8, 0.5, 1.3, 2, -0.1),
  roca(8.9, 0.4, 1.1, 4, -0.1),
  roca(-4.6, -3.1, 1.6, 6, -0.1),
  roca(11.8, -3.8, 1.9, 8, -0.1),
  roca(2.6, -4.6, 0.9, 10, -0.12),

  // estrellas de mar y un tronco de playa en primer término
  ['caribe_estrella', { en: [-2.3, 0.015, 4.2], gira: 20 }],
  ['caribe_estrella', { en: [3.1, 0.015, 4.8], gira: 55, color: '#ffb347' }],
  ['caribe_estrella', { en: [0.9, 0.015, 3.9], gira: 8, tam: 0.22 }],
  ['tronco', { en: [-5.2, 0, 5.2], largo: 2.2, radio: 0.2, gira: 12, color: '#b79a6a' }],

  ['hierba', { en: [-2.9, 0, 4.9], n: 16, ancho: 0.9, alto: 0.45, color: '#7fc83c' }],
  ['hierba', { en: [2.4, 0, 5.3], n: 16, ancho: 0.9, alto: 0.5, color: '#6fbf3a', semilla: 3 }],
  ['hierba', { en: [-0.6, 0, 5.8], n: 12, ancho: 0.7, alto: 0.4, color: '#8fd04a', semilla: 5 }],
  ['caribe_cocos', { en: [4.4, 0, 3.4], n: 4, semilla: 9 }],

  // sombrillas, flores, arbustos y hierba: el color de la arena
  ['caribe_sombrilla', { en: [-9, 0, 7.5], color: '#ff3d81', color2: '#fff4d6', gira: 10 }],
  ['caribe_sombrilla', { en: [12.5, 0, 6.8], color: '#1fb5a6', color2: '#ffe14a' }],
  arbusto(-3.6, 5.6, '#ff3d81', 1),
  arbusto(3.8, 5.4, '#ffd23f', 2, 0.9),
  arbusto(-10.6, 8, '#ffffff', 3),
  arbusto(8, 3.0, '#ff3d81', 4, 1.0),
  arbusto(13.6, 5.4, '#ffd23f', 5),
  arbusto(-15.8, 2.5, '#ff7ab8', 6, 1.3),
  ['flores', { en: [-1.4, 0, 5.6], ancho: 1.4, colores: ['#ff3d81', '#ffd23f', '#ffffff'] }],
  ['flores', { en: [4.9, 0, 4.6], ancho: 1.2, colores: ['#b06cff', '#ff5d73', '#ffffff'] }],
  ['flores', { en: [-6.6, 0, 6.6], ancho: 1.5, colores: ['#ffd23f', '#ff3d81'] }],
  ['hierba', { dispersa: { n: 26, zona: [-18, 0.8, 18, 9], semilla: 8, libre: [[-0.2, 2, 1.8], [-1.5, 1, 2], [1.6, 1.8, 1.4], [4, 1.2, 4]], separa: 1.6, escala: [0.9, 1.5] }, color: '#7fc83c', alto: 0.6 }],
];

export default {
  luz: { base: 'dia', sol: { az: 38, el: 54 }, niebla: { cerca: 150, lejos: 1100 }, grado: { saturacion: 1.22, contraste: 1.08 } },
  cielo: { nubes: 14 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 700, alto: 150, base: -10, color: '#2f9d63', color2: '#58cf86', bruma: 0.35 },
    { tipo: 'colinas', distancia: 520, alto: 36, base: -4, color: '#3fb866', bruma: 0.2 },
  ],
  marcas,
  piezas,
  banco: {
    centro: [1, 0, 0],
    amplitud: 12,
    figurantes: [marcas.tudor, marcas.comprador],
    camaras: [
      { pos: marcas.cam1, mira: [0, 2.6, -19], focal: 28, empuje: 0 },      // plano 1 (el banco mueve el barco al mar)
      { a: 'figurante1', plano: 'americano', lado: -10 },                    // plano 8
      { pos: [1.6, 0.55, 6.8], mira: [-1.1, 1.3, 1], focal: 32, balanceo: -6 },   // plano 9
    ],
    // plano 1 de verdad: el barco en el mar y sin la pila (lo que hará alFotograma en historia.js)
    corto: {
      planos: [
        { plato: 'banco', de: 0, camara: { pos: marcas.cam1, mira: [0, 2.6, -19], focal: 28, empuje: 0 }, actores: {},
          alFotograma(t, { piezas }) { piezas.barco.position.set(-1.5, 0, -19); piezas.pila_caribe.visible = false; piezas.charco.visible = false; } },
        { plato: 'banco', de: 1, camara: { a: 'figurante1', plano: 'americano', lado: -10, empuje: 0 }, actores: { figurante1: { en: marcas.tudor, mira: 'der', pose: 'ofrecer', expresion: 'pillo' }, figurante2: { en: marcas.comprador, mira: 'izq', pose: 'sostener', expresion: 'sospecha' } } },
        { plato: 'banco', de: 2, camara: { pos: [1.6, 0.55, 6.8], mira: [-1.1, 1.3, 1], focal: 32, balanceo: -6, empuje: 0 }, actores: { figurante1: { en: marcas.tudor, mira: 'izq', pose: 'encoger', expresion: 'miedo' }, figurante2: { en: [9, 0, 9], mira: 'izq' } },
          // el plano 9 hacia la mitad: la pila se encoge y el charco crece (lo que hará alFotograma en historia.js)
          alFotograma(t, { piezas }) { piezas.pila_caribe.scale.setScalar(0.55); piezas.charco.scale.setScalar(0.8); } },
      ],
    },
  },
};
