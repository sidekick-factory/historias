// monasterio — la celda de Dionisio (Roma, Italia, 525)
// Celda de monje de piedra, de noche, con velas: mesa con ábaco y pergamino, cama, estantes con libros, ventana arqueada con cielo
// estrellado y una estrella grande, y el cartel «AÑO 1» colgado de la pared. Luz interior_calido (naranja de velas contra sombras azul violeta).
import '../piezas/monasterio-abaco.js';
import '../piezas/monasterio-cartel.js';
import '../piezas/monasterio-estrella.js';
import '../piezas/monasterio-ventana.js';
import '../piezas/monasterio-vigas.js';
import '../piezas/monasterio-rollo.js';

const ZB = -2.8;           // cara interior de la pared del fondo
export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 62, el: 36, color: [1.0, 0.64, 0.32], fuerza: 0.85 },
    ambiente: { cielo: [0.26, 0.27, 0.62], suelo: [0.26, 0.18, 0.4] },
    cielo: { arriba: '#0b1246', medio: '#1c2a7e', horizonte: '#3d4cae', disco: '#1c2a7e', tamDisco: 0.1, halo: 0, estrellas: 1 },
    niebla: { color: '#1c2a7e', cerca: 60, lejos: 500 },
    tarjeta: { dir: 0.62, amb: 1.7 }, puntuales: 1.15,
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.3, resplandor: 1.0 },
  },
  sala: {
    ancho: 6.6, fondo: 5.6, alto: 3.4, grosor: 0.5,
    pared: { tipo: 'sillares', color: '#b49c9a', junta: '#3f3358', filas: 5, columnas: 3, metros: 1.6 },
    suelo: { tipo: 'tablones', color: '#9a6238', tablas: 6, metros: 1.8 },
    techo: '#46304f',
    zocalo: '#8d7488', zocaloAlto: 0.35,
    huecos: [{ pared: 'fondo', x: -0.6, y: 1.15, ancho: 1.2, alto: 2.0, arco: true }],
  },
  marcas: {
    centro: [0, 0, 0],
    monje: [-0.6, 0, 0.3],
    abaco: [0.3, 0.78, 0.55],
    ventana: [-0.6, 2.15, ZB],
    estrella: [-0.6, 2.45, ZB - 0.3],
    cartel: [0.95, 2.2, ZB + 0.05],
    mesa: [0.55, 0.78, 0.5],
  },
  piezas: [
    ['monasterio_vigas', { en: [0, 3.4, 0], ancho: 6.6, fondo: 5.6, n: 4 }],
    // ventana y cielo
    ['monasterio_ventana', { en: [-0.6, 1.15, ZB], ancho: 1.2, alto: 2.0, grosor: 0.5, id: 'ventana' }],
    ['monasterio_estrella', { en: [-0.6, 2.45, ZB - 0.3], radio: 0.36, id: 'estrella' }],
    ['vela', { en: [-1.15, 1.2, ZB + 0.12], alto: 0.3, fuerza: 0.7 }],
    // cartel y tapiz
    ['monasterio_cartel', { en: [0.95, 2.75, ZB + 0.01], id: 'cartel_ano1' }],
    ['tapiz', { en: [2.65, 2.9, ZB + 0.01], ancho: 0.95, alto: 1.7, color: '#2a3f9e', color2: '#f2c230', emblema: 'cruz' }],
    // cama y estantes
    ['cama', { en: [-2.3, 0, ZB + 0.65], ancho: 1.0, color: '#3b57c4', madera: '#7a4524', sabana: '#e9dfc9' }],
    ['estante', { en: [-2.35, 1.75, ZB + 0.01], ancho: 1.3, lleno: true, semilla: 2 }],
    ['estante', { en: [-2.35, 2.5, ZB + 0.01], ancho: 1.3, lleno: true, semilla: 5 }],
    ['vela', { en: [-1.95, 1.75, ZB + 0.15], alto: 0.26, fuerza: 0.6 }],
    // alfombra, mesa y lo que lleva
    ['alfombra', { en: [0, 0.02, 0.75], ancho: 2.8, largo: 2.4, color: '#1f6f8f', borde: '#e3b33d', motivo: '#174a63' }],
    ['mesa', { en: [0.55, 0, 0.5], largo: 1.5, ancho: 0.9, color: '#b57a40', id: 'mesa' }],
    ['monasterio_abaco', { en: [0.3, 0.78, 0.55], id: 'abaco' }],
    ['monasterio_rollo', { en: [1.0, 0.78, 0.35], gira: -12 }],
    ['candelabro', { en: [1.15, 0.78, 0.75], palmatoria: true, fuerza: 1.2, alcance: 4.2 }],
    ['libros', { en: [0.8, 0.78, 0.8], n: 3, semilla: 4 }],
    ['jarra', { en: [-0.05, 0.78, 0.25], tipo: 'jarra', color: '#c0502f' }],
    // suelo y rincones
    ['taburete', { en: [-1.55, 0, 1.0], color: '#9a5a2e' }],
    ['vela', { en: [-1.55, 0.45, 1.0], alto: 0.3, fuerza: 0.9 }],
    ['taburete', { en: [1.35, 0, 1.45], gira: 40, color: '#9a5a2e' }],
    ['libros', { en: [-1.15, 0.02, 1.5], n: 4, semilla: 9 }],
    ['cubo', { en: [-2.5, 0, 0.6], agua: '#4a9fe0' }],
    ['candelabro', { en: [2.25, 0, ZB + 0.55], fuerza: 1.5, alcance: 5 }],
    ['barril', { en: [2.85, 0, -1.7], alto: 1.0 }],
    ['saco', { en: [2.7, 0, -0.9], alto: 0.75 }],
    ['saco', { en: [2.95, 0, -0.5], alto: 0.6, tumbado: true }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.4, 0], amplitud: 8,
    figurantes: [[-0.6, 0, 0.3], [2.4, 0, -1.2]],
    camaras: [
      { a: [0, 1.5, -0.5], alto: 6.4, apunta: 0.5, lado: 0, altura: 4, focal: 30 },                         // general
      { a: 'figurante1', plano: 'medio', focal: 35 },                                                       // plano 17: medio del monje
      { pos: [0.2, 1.7, 2.9], mira: [0.2, 1.9, -2], focal: 24 },                                          // plano 17: con el cartel
      { pos: [-0.6, 2.3, -0.3], mira: [-0.6, 2.2, -3], focal: 40 },                                                // plano 18: la estrella
      { pos: [0.3, 1.5, 1.9], mira: [0.3, 0.7, 0.55], focal: 40 },                      // plano 18: el ábaco
      { a: 'figurante1', plano: 'primer', focal: 50 },                                                      // plano 21: cara
    ],
  },
};
