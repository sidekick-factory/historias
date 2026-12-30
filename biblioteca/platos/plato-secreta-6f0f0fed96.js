// Plató secreta: una cámara secreta de piedra con velas en Londres, Reino Unido, 1925 (fábula de los estafadores): sillares violeta, columnas, mesa larga con tres encapuchados y un sello de lacre dorado con corona colgado de una cadena.
import '../piezas/secreta-sello.js';
import '../piezas/secreta-sigilo.js';
import '../piezas/secreta-arcada.js';
import '../piezas/secreta-nervios.js';

// Sala de 10 × 9,5 m, techo a 5,8 m (fondo en z = −4,75; paredes en x = ±5). Los encapuchados forman un arco ante la mesa;
// el sello (centro en y = 2,7) cuelga de una cadena de 2,2 m sobre la mesa. Al fondo, sobre su tarima, un trono vacío: el del rey.
export default {
  luz: {
    base: 'noche',
    sol: { az: 15, el: 38, color: [0.62, 0.42, 1.0], fuerza: 0.5 },
    ambiente: { cielo: [0.27, 0.17, 0.52], suelo: [0.26, 0.14, 0.32] },
    tarjeta: { dir: 0.5, amb: 2.9 },
    puntuales: 1.15,
    grado: { exposicion: 1.02, saturacion: 1.3, contraste: 1.12, vineta: 0.3, resplandor: 0.85 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'baldosa', color: '#6a4fa6' }, y: -0.03 },
  sala: {
    ancho: 10, fondo: 9.5, alto: 5.8,
    pared: { tipo: 'sillares', color: '#5a78b8' },
    pared_fondo: { tipo: 'sillares', color: '#4f6cb0' },
    suelo: { tipo: 'baldosa', color: '#6a4fa6' },
    techo: '#35256e',
    zocalo: { tipo: 'sillares', color: '#4a3590' }, zocaloAlto: 0.5,
    sombra: false,
  },
  marcas: {
    enc1: [-1.7, 0, -1.0], enc2: [0, 0, -1.9], enc3: [1.7, 0, -1.0],
    sello: [0, 2.7, -1.5], mesa: [0, 0.78, -1.35], trono: [0, 0, -3.7], centro: [0, 0, -1.4],
  },
  piezas: [
    // ---- suelo: el círculo ritual bajo la mesa y alfombra hacia el trono ----
    ['secreta_sigilo', { en: [0, 0, -1.4], radio: 3.3 }],
    ['alfombra', { en: [0, 0.02, -3.0], ancho: 1.7, largo: 3.4, color: '#7a1a5a', borde: '#f2b82b', motivo: '#4a0f6a' }],

    // ---- fondo: arcadas, tapices, columnas y el trono vacío ----
    ['secreta_arcada', { en: [-3.6, 0, -4.74], ancho: 1.9, alto: 3.8 }],
    ['secreta_arcada', { en: [3.6, 0, -4.74], ancho: 1.9, alto: 3.8 }],
    ['cortina', { en: [0, 0, -4.7], ancho: 3.6, alto: 5.2, color: '#a01c3a', abierta: true }],
    ['trono', { en: [0, 0, -3.7], color: '#b3202c', tarima: true, escala: 1.15 }],
    ['tapiz', { en: [-1.75, 4.5, -4.72], ancho: 0.9, alto: 3.2, color: '#2a3a8a', color2: '#f2b82b', emblema: 'corona' }],
    ['tapiz', { en: [1.75, 4.5, -4.72], ancho: 0.9, alto: 3.2, color: '#2a3a8a', color2: '#f2b82b', emblema: 'corona' }],
    ['columna', { en: [-2.5, 0, -4.2], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [2.5, 0, -4.2], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['candelabro', { en: [-3.6, 0, -4.1], luz: true, fuerza: 1.5, alcance: 7, escala: 1.4 }],
    ['candelabro', { en: [3.6, 0, -4.1], luz: true, fuerza: 1.5, alcance: 7, escala: 1.4 }],

    // ---- paredes laterales: arcadas con estandartes, columnas, braseros ----
    ['secreta_arcada', { en: [-4.99, 0, -2.2], gira: 90, ancho: 1.9, alto: 3.8 }],
    ['secreta_arcada', { en: [-4.99, 0, 1.2], gira: 90, ancho: 1.9, alto: 3.8 }],
    ['secreta_arcada', { en: [4.99, 0, -2.2], gira: -90, ancho: 1.9, alto: 3.8 }],
    ['secreta_arcada', { en: [4.99, 0, 1.2], gira: -90, ancho: 1.9, alto: 3.8 }],
    ['columna', { en: [-4.45, 0, -3.8], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [-4.45, 0, -0.5], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [-4.45, 0, 2.9], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [4.45, 0, -3.8], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [4.45, 0, -0.5], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['columna', { en: [4.45, 0, 2.9], alto: 5.8, radio: 0.4, color: '#9f88e0' }],
    ['estandarte', { en: [-4.98, 5.0, -0.5], gira: 90, ancho: 0.9, alto: 2.6, color: '#a01c3a', color2: '#f2b82b', emblema: 'corona' }],
    ['estandarte', { en: [4.98, 5.0, -0.5], gira: -90, ancho: 0.9, alto: 2.6, color: '#8a1f7a', color2: '#f2b82b', emblema: 'corona' }],
    ['brasero', { en: [-4.0, 0, 1.2], luz: false }],
    ['brasero', { en: [4.0, 0, 1.2], luz: false }],

    // ---- techo con nervios ----
    ['secreta_nervios', { en: [0, 5.8, 0], ancho: 10, fondo: 9.5, n: 5 }],

    // ---- la mesa larga y lo que hay encima (tablero a 0,78) ----
    ['mesa', { en: [0, 0, -1.35], largo: 2.8, ancho: 0.9, color: '#4a2a5a', mantel: '#b3202c', id: 'mesa_sec' }],
    ['candelabro', { en: [-1.0, 0.79, -1.35], palmatoria: true, luz: true, fuerza: 1.1, alcance: 5, escala: 1.5 }],
    ['candelabro', { en: [1.0, 0.79, -1.35], palmatoria: true, luz: true, fuerza: 1.1, alcance: 5, escala: 1.5 }],
    ['contrato', { en: [-0.45, 0.79, -1.1], tumbado: true, ancho: 0.55 }],
    ['libros', { en: [0.55, 0.79, -1.55], n: 4, semilla: 3 }],
    ['jarra', { en: [0.2, 0.79, -1.2], tipo: 'copa' }],
    ['jarra', { en: [-0.15, 0.79, -1.6], tipo: 'copa' }],
    ['cofre', { en: [3.5, 0, 1.6], gira: -25, escala: 0.9 }],
    ['libros', { en: [-3.6, 0, 1.8], n: 6, semilla: 5 }],
    ['barril', { en: [-3.9, 0, -3.3], alto: 0.9 }],
    ['barril', { en: [-3.5, 0, -2.6], alto: 0.8 }],

    // ---- el sello de lacre colgado sobre la mesa ----
    ['secreta_sello', { en: [0, 2.7, -1.5], id: 'sello_oro' }],
  ],
  banco: {
    centro: [0, 1.5, -1.4],
    amplitud: 12,
    figurantes: [[-1.7, 0, -1.0], [1.7, 0, -1.0]],
    camaras: [
      { a: [0, 1.2, -1.4], alto: 7.4, lado: -14, focal: 35, empuje: 0 },
      { a: [0, 2.7, -1.5], alto: 4.4, altura: -30, apunta: 0.5, focal: 35, empuje: 0 },
      { pos: [-3.5, 1.2, 4.0], mira: [0.3, 2.0, -2.5], focal: 24, empuje: 0 },
    ],
  },
};
