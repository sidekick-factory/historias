// Scriptorium, Roma, 354 d. C.: la mesa de un escriba con libros y un gran calendario
import '../piezas/scriptorio-calendario.js';
import '../piezas/scriptorio-libro354.js';
import '../piezas/scriptorio-rollos.js';

// Sala de 6,4 x 6,4 x 3,4 m: el fondo en z = -3,2. La cámara mira desde +Z (sin pared de frente).
export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 58, el: 30, color: [1.0, 0.74, 0.42], fuerza: 1.05 },
    ambiente: { cielo: [0.55, 0.4, 0.52], suelo: [0.34, 0.22, 0.42] },
    grado: { saturacion: 1.22, contraste: 1.1, vineta: 0.26 },
  },
  cielo: { nubes: 5 },
  sala: {
    ancho: 6.4, fondo: 6.4, alto: 3.4, sombra: true,
    pared: { tipo: 'enlucido', color: '#d4583a' },
    pared_fondo: { tipo: 'enlucido', color: '#f0b04a' },
    suelo: { tipo: 'tablones', color: '#9a5c38' },
    techo: '#e0905a',
    zocalo: '#7a2a5a', zocaloAlto: 0.55,
    huecos: [{ pared: 'fondo', x: 2.45, y: 0.95, ancho: 0.95, alto: 1.5 }],
  },
  marcas: {
    mesa: [-1.1, 0.78, -1.9],
    vec: [1.0, 0, -1.45],
    calendario: [-0.3, 2.1, -3.15],
    libro: [-1.0, 0.9, -1.75],
    centro: [0, 0, -1.5],
  },
  piezas: [
    // pared del fondo
    ['scriptorio_calendario', { en: [-0.3, 2.1, -3.19], id: 'calendario' }],
    ['reloj_pared', { en: [1.6, 2.4, -3.19], radio: 0.34, hora: 3.0, anda: true, velocidad: 200, id: 'reloj' }],
    ['ventana', { en: [2.45, 0.95, -3.2], ancho: 0.95, alto: 1.5, cortinas: null, id: 'ventana' }],
    ['estanteria', { en: [-2.65, 0, -3.02], ancho: 1, alto: 2.4, fondo: 0.32, baldas: 5, semilla: 4 }],
    ['scriptorio_rollos', { en: [-1.82, 0.05, -3.19], ancho: 0.75, alto: 1.5 }],
    ['estante', { en: [-1.82, 2.2, -3.19], ancho: 0.8, lleno: true, semilla: 3 }],
    ['estandarte', { en: [3.17, 3.15, -2.3], gira: -90, ancho: 0.9, alto: 1.6, color: '#b3202c', color2: '#ffd400', emblema: 'sol' }],
    ['cuadro', { en: [2.5, 2.55, -3.19], ancho: 0.6, alto: 0.5, tipo: 'mapa', semilla: 2 }],
    // pared izquierda y derecha
    ['tapiz', { en: [-3.17, 3.0, -1.2], gira: 90, ancho: 1.3, alto: 2.0, color: '#7b1a8e', color2: '#ffd400', emblema: 'sol' }],
    ['cofre', { en: [-2.85, 0, 0.4], gira: 90, ancho: 0.95, color: '#8a4a22' }],
    ['antorcha', { en: [3.18, 2.0, -0.6], gira: -90, luz: false }],
    ['cortina', { en: [3.15, 0, -2.0], gira: -90, ancho: 1.4, alto: 2.7, color: '#7b1a8e', abierta: true }],
    // suelo y mesa del escriba
    ['alfombra', { en: [-0.7, 0.01, -1.6], gira: 90, ancho: 2.0, largo: 3.2, color: '#a52a3c', borde: '#ffd400', motivo: '#5a1230' }],
    ['mesa', { en: [-1.1, 0, -1.9], largo: 2.3, ancho: 0.95, color: '#a9703c', mantel: '#2f55c8', id: 'mesa' }],
    ['scriptorio_libro354', { en: [-1.0, 0.78, -1.75], id: 'libro' }],
    ['scriptorio_pergamino', { en: [-1.85, 0.78, -2.05], gira: 15 }],
    ['candelabro', { en: [-0.25, 0.78, -2.1], palmatoria: true, luz: true, fuerza: 1.4, alcance: 5 }],
    ['libros', { en: [-0.2, 0.78, -1.75], n: 4, semilla: 5 }],
    ['jarra', { en: [-0.55, 0.78, -2.15], tipo: 'copa' }],
    ['taburete', { en: [-2.55, 0, -1.6], color: '#8a4a22' }],
    ['silla', { en: [-1.7, 0, -0.85], gira: 160, cojin: '#b3202c' }],
    // esquinas y relleno
    ['brasero', { en: [2.6, 0, -2.55], luz: true, fuerza: 2.0, alcance: 6 }],
    ['jarra', { en: [2.85, 0, -1.2], tipo: 'anfora', color: '#d9602a' }],
    ['jarra', { en: [-2.9, 0, -2.45], tipo: 'anfora', color: '#2f6fe0' }],
    ['jarra', { en: [2.2, 0, -3.0], tipo: 'anfora', color: '#e8b04a' }],
    ['maceta', { en: [2.85, 0, 0.0], alto: 1.2 }],
    ['saco', { en: [-2.75, 0, -0.5], alto: 0.7 }],
    ['escritorio', { en: [2.2, 0, -1.9], gira: -90, color: '#a9703c', cajones: true }],
    ['libros', { en: [-2.5, 0, -0.2], n: 5, semilla: 8 }],
    ['jarron', { en: [2.2, 0.75, -1.75], alto: 0.4, color: '#22a84a', flores: true }],
    ['estante', { en: [3.17, 1.7, -1.1], gira: -90, ancho: 1.0, lleno: true, semilla: 6 }],
    ['alfombra', { en: [1.6, 0.012, -0.2], gira: 0, ancho: 1.1, largo: 1.6, redonda: true, color: '#22a84a', borde: '#ffd400', motivo: '#1a6a30' }],
    ['lampara', { en: [-1.9, 3.4, -0.6], tipo: 'techo', alto: 0.9, color: '#d9a21a', luz: true, fuerza: 1.2, alcance: 7 }],
    ['scriptorio_vigas', { en: [0, 3.1, -2.6], n: 5, sep: 1.3 }],
    ['banderines', { en: [-3.1, 3.3, -3.0], gira: -90, largo: 6, n: 12, caida: 0.5, colores: ['#e0145a', '#ffd400', '#2f6fe0', '#22a84a'] }],
  ],
  banco: {
    centro: [0, 1.2, -1.5],
    amplitud: 6,
    figurantes: [[1.0, 0, -1.45], [2.1, 0, -0.5]],
    camaras: [
      { pos: [0.3, 1.9, 3.2], mira: [-0.2, 1.5, -2], focal: 24 },                                   // general
      { pos: [-0.3, 1.7, -0.5], mira: [-0.3, 1.45, -3.19], focal: 35 },                              // P8 detalle del calendario
      { pos: [0.1, 1.5, -1.3], mira: [0.0, 1.25, -3.19], focal: 35 },                                // P10 fila de hojas
      { a: 'figurante1', plano: 'medio', lado: 14, focal: 40 },                                      // P8 medio de vec
      { pos: [-1.0, 1.75, -0.7], mira: [-1.0, 0.82, -1.75], focal: 35 },                             // P12 primer del libro
      { pos: [0.5, 1.6, -1.2], mira: [0.53, 1.25, -3.19], focal: 50 },                               // P20 detalle de DEC 25
      { pos: [0.9, 1.7, 0.6], mira: [1.1, 1.9, -3.0], focal: 35 },                                   // P21 medio con el reloj
      { pos: [0.45, 1.6, -0.8], mira: [0.5, 1.3, -3.19], focal: 40 },                                // P22 marcas DEC 25 y DEC 21
    ],
  },
};
