// Celda de deudores: piedra azulada, luna por la ventana alta, un candil cálido, reja delante con hueco para la cara.
import '../piezas/carcel-reja.js';
import '../piezas/carcel-catre.js';
import '../piezas/carcel-candil.js';
import '../piezas/carcel-detalles.js';

export default {
  luz: { base: 'interior_frio', sol: { az: 150, el: 48, color: [0.62, 0.78, 1.25], fuerza: 1.5 }, ambiente: { cielo: [0.55, 0.62, 0.95], suelo: [0.5, 0.5, 0.75] }, puntuales: 1 },
  cielo: { nubes: 0 },
  sala: {
    ancho: 3.8, fondo: 5, alto: 2.8, pared: { tipo: 'sillares', color: '#7b86c8' }, suelo: { tipo: 'adoquin', color: '#7c86b8' }, techo: '#2f3568',
    zocalo: '#4a5188', zocaloAlto: 0.28, sombra: true,
    huecos: [{ pared: 'fondo', x: -0.75, y: 1.75, ancho: 0.62, alto: 0.95 }],
  },
  marcas: {
    celda: [0, 0, 0.5],          // Tudor
    barrotes: [0, 0, 2],         // la reja, delante
    catre: [-1.0, 0, -1.95],
    cartel: [0.92, 1.8, -2.49],
    ventana: [-0.75, 1.75, -2.5],
    candil: [1.62, 1.9, -2.49],
  },
  piezas: [
    // fondo: la pared con ventana, cartel, catre
    ['ventana', { en: [-0.75, 1.75, -2.5], ancho: 0.62, alto: 0.95, marco: '#3a3f60', cruz: true, id: 'ventana' }],
    ['cartel', { tipo: 'pared', texto: 'DEUDAS', en: [0.92, 1.8, -2.49], ancho: 0.95, altoCartel: 0.4, fondo: '#b8322b', colorTexto: '#fff1c9', id: 'cartel_deudas' }],
    ['carcel_catre', { en: [-1.0, 0, -2.0], id: 'catre' }],
    ['cuadro', { en: [1.45, 1.0, -2.49], ancho: 0.4, alto: 0.45, tipo: 'mapa', marco: '#7a5a33' }],
    ['carcel_candil', { en: [1.62, 1.9, -2.49], id: 'candil' }],
    // pared izquierda y derecha
    ['carcel_candil', { en: [1.89, 2.1, 0.2], gira: -90, luz: false }],
    ['estante', { en: [-1.88, 1.5, -0.9], gira: 90, ancho: 0.9, lleno: true }],
    ['cuadro', { en: [1.89, 1.7, -1.3], gira: -90, ancho: 0.5, alto: 0.4, tipo: 'abstracto', marco: '#7a5a33' }],
    // suelo y cosas de la celda
    ['alfombra', { en: [0.2, 0.02, -0.9], ancho: 1.2, largo: 1.4, color: '#6b3a3a', borde: '#b88a3a', motivo: '#4a2a3a' }],
    ['taburete', { en: [1.3, 0, -1.7] }],
    ['vela', { en: [1.3, 0.45, -1.7], luz: false, alto: 0.2 }],
    ['cubo', { en: [1.45, 0, -0.5], agua: '#4a7fc0' }],
    ['fardo', { en: [-1.3, 0, -0.5], n: 2, color: '#c9ab78' }],
    ['libros', { en: [-1.35, 0, 0.1], n: 4, apilados: true, semilla: 3 }],
    ['roca', { en: [1.0, 0, 1.1], tam: 0.35, color: '#8a90b8', semilla: 4 }],
    ['saco', { en: [-1.45, 0, 1.2], alto: 0.55, tumbado: true }],
    ['monedas', { en: [0.55, 0.02, 0.9], n: 3, tipo: 'monton', radio: 0.05 }],
    ['carcel_detalles', { en: [0, 0, 0], ancho: 3.8, fondo: 5, alto: 2.8 }],
    ['barril', { en: [1.4, 0, 0.9], alto: 0.8 }],
    ['caja', { en: [-1.5, 0, -1.2], tam: 0.5, tipo: 'madera', gira: 15 }],
    ['jarra', { en: [-1.5, 0.5, -1.2], tipo: 'jarra', color: '#b5583a' }],
    ['hierba', { en: [-1.1, 0, 0.8], alto: 0.2, ancho: 0.5, color: '#c9a94e', n: 16 }],
    // reja delante
    ['carcel_reja', { en: [0, 0, 2], ancho: 3.8, alto: 2.6, hueco: 1.4, baseHueco: 0.5, id: 'reja' }],
  ],
  banco: {
    centro: [0, 1.2, 0.5], amplitud: 5,
    figurantes: [[0, 0, 0.5], [-1.2, 0, 0.9]],
    camaras: [
      { pos: [0, 1.4, 4.7], mira: [0, 1.25, 0.5], focal: 38 },
      { pos: [2.6, 1.9, 5.5], mira: [-0.2, 1.2, -0.5], focal: 30 },
      { pos: [0, 1.5, 3.7], mira: [0, 1.4, 0.5], focal: 45 },
    ],
  },
};
