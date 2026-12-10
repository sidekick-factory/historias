// Plató cuarto: cuarto de estudiante universitario de los años 60, atardecer (6 × 6 × 3 m). Cama a lo largo de la pared del
// fondo cubierta de cajas azules con botones (la historia: plano 10, el hacker vende una al estudiante), póster, banderín
// de universidad, escritorio con flexo a la derecha, estantería y ventana con el sol bajo a la izquierda.
// Adaptado de la biblioteca (plato-cuarto-619c88654b: sala con ventana, mesa al fondo, alfombra y trastos de suelo).
// Marcas: hacker, estudiante, cama, cajaMano (donde se pasa la caja), billetes. Pieza movible: id 'cajaMano'.
import '../piezas/cuarto-caja-azul.js';
import '../piezas/cuarto-banderin.js';

const TAB = 0.75;
const COLCHON = 0.568;   // altura de la manta (0,565)
const K = 1.5;           // las cajas se agrandan para que se lean en plano general

export default {
  luz: 'atardecer',
  cielo: { nubes: 0 },
  sala: {
    ancho: 6, fondo: 6, alto: 3,
    pared: '#d9a45c', suelo: 'tablones', techo: '#8a4b3a',
    zocalo: '#f3e6c8', zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: -1.5, y: 1.0, ancho: 1.3, alto: 1.35 }],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 30, base: -6, luces: true, encendidas: 0.2, semilla: 4 },
    { tipo: 'ciudad', distancia: 40, alto: 14, base: -4, luces: true, encendidas: 0.15, semilla: 9 },
  ],
  marcas: {
    centro: [0, 0, -0.8],
    hacker: [-0.8, 0, -0.3],
    estudiante: [0.8, 0, -0.3],
    cama: [-0.3, 0, -2],
    cajaMano: [-0.4, 1.0, -0.3],     // donde el hacker tiende la caja
    billetes: [0.45, 1.0, -0.3],     // donde el estudiante tiende el fajo
    escritorio: [2.0, 0, -2.6],
    ventana: [-1.5, 1.0, -2.95],
  },
  piezas: [
    // ---- pared del fondo ----
    ['ventana', { id: 'ventana', en: [-1.5, 1.0, -3], ancho: 1.3, alto: 1.35, cortinas: '#c0392b' }],
    ['banderines', { en: [0, 2.78, -2.94], largo: 5.6, n: 13, caida: 0.35 }],
    ['cartel', { tipo: 'pared', en: [0, 1.85, -2.99], texto: 'PEACE\nLOVE', ancho: 0.8, altoCartel: 1.1, fondo: '#7b3fb5', colorTexto: '#ffd23f', dosCaras: false }],
    ['cuarto_banderin', { en: [1.95, 1.95, -2.99], largo: 1.0, alto: 0.4, color: '#d62f2f', letra: '#ffd23f', texto: 'STATE U' }],
    ['estanteria', { en: [-2.55, 0, -2.82], ancho: 0.8, alto: 2.0, semilla: 5 }],
    ['maceta', { en: [-2.55, 2.0, -2.82], alto: 0.4, tipo: 'cactus', tiesto: '#3d7fd9', semilla: 2 }],
    ['planta', { en: [-0.75, 0, -2.75], alto: 1.0, maceta: '#c96f4a', color: '#4faa3c', semilla: 3 }],

    // ---- la cama y las seis cajas azules ----
    ['cama', { id: 'cama', en: [-0.3, 0, -2], color: '#c0392b', madera: '#7a4a2a', sabana: '#f3e6c8', almohadas: 1 }],
    ['cuarto_caja_azul', { id: 'caja1', en: [-0.35, COLCHON, -1.55], gira: 10, escala: K }],
    ['cuarto_caja_azul', { id: 'caja2', en: [0.12, COLCHON, -1.6], gira: -14, escala: K }],
    ['cuarto_caja_azul', { id: 'caja3', en: [0.55, COLCHON, -1.5], gira: 18, escala: K }],
    ['cuarto_caja_azul', { id: 'caja4', en: [-0.2, COLCHON, -2.2], gira: -20, escala: K }],
    ['cuarto_caja_azul', { id: 'caja5', en: [0.32, COLCHON, -2.25], gira: 6, escala: K }],
    ['cuarto_caja_azul', { id: 'caja6', en: [0.32, COLCHON + 0.11, -2.25], gira: 40, escala: K }],   // apilada sobre la 5

    // ---- el escritorio, a la derecha ----
    ['escritorio', { id: 'escritorio', en: [2.0, 0, -2.6], ancho: 1.5, color: '#b97a45', patas: '#3a3d4a' }],
    ['lampara_flexo', { en: [2.5, TAB, -2.75], gira: -25, color: '#2fa8a0', colorLuz: '#ffd9a0', fuerza: 1.4, alcance: 3.2 }],
    ['libros', { en: [1.55, TAB, -2.7], n: 4, semilla: 5 }],
    ['jarron', { en: [2.15, TAB, -2.72], alto: 0.2, color: '#d62f2f', franja: '#ffd23f', flores: false }],
    ['telefono', { en: [1.7, TAB + 0.005, -2.4], gira: 10, tumbado: true, alto: 0.22, texto: '' }],
    ['silla_oficina', { en: [1.85, 0, -1.7], gira: 215, color: '#2f9a8a' }],
    ['papelera', { en: [2.65, 0, -1.9], papeles: 5, color: '#d62f2f', semilla: 3 }],

    // ---- pared izquierda ----
    ['cuadro', { en: [-2.99, 1.75, -1.0], gira: 90, tipo: 'paisaje', ancho: 0.9, alto: 0.7, semilla: 3 }],
    ['estante', { en: [-2.99, 1.2, 0.5], gira: 90, ancho: 0.9, lleno: true, semilla: 4 }],
    ['saco', { en: [-2.3, 0.2, -0.9], alto: 0.55, color: '#e0742f', tumbado: true, parche: false }],
    ['caja', { en: [-2.45, 0, -1.7], tam: [0.55, 0.45, 0.5], tipo: 'carton', gira: 15 }],
    ['caja', { en: [-2.45, 0.45, -1.7], tam: [0.4, 0.3, 0.4], tipo: 'carton', gira: -12 }],

    // ---- lado derecho ----
    ['lampara', { tipo: 'pie', en: [2.65, 0, -0.9], color: '#c0392b', colorLuz: '#ffb36b', fuerza: 1.0, alcance: 4 }],
    ['maceta', { en: [2.7, 0, 0.3], alto: 0.9, tipo: 'hojas', semilla: 2 }],
    ['cuadro', { en: [2.99, 1.7, -0.3], gira: -90, tipo: 'abstracto', ancho: 0.8, alto: 0.6, semilla: 8 }],

    // ---- suelo, centro y primer término ----
    ['alfombra', { en: [0, 0.012, -0.5], ancho: 3.0, largo: 2.2, color: '#2f8f8a', borde: '#ffd23f', motivo: '#d9553d' }],
    ['libros', { en: [-1.75, 0, 0.3], n: 4, semilla: 7 }],
    ['libros', { en: [1.7, 0, 0.55], n: 3, semilla: 2 }],
    ['cubo', { en: [-1.55, 0, 1.1], alto: 0.3, color: '#9aa4b2', agua: null }],
    ['lampara', { tipo: 'techo', en: [0.3, 3, -0.6], alto: 0.4, color: '#f2c230', luz: false }],
    ['caja', { en: [1.2, 0.012, 1.0], tam: [0.45, 0.07, 0.45], tipo: 'carton', color: '#e3b46a', gira: 18 }],

    // ---- la caja que se pasa de mano en mano (alFotograma la mueve) ----
    ['cuarto_caja_azul', { id: 'cajaMano', en: [-0.4, 1.0, -0.3], gira: [8, -30, 6], escala: 1.15 }],
  ],
  banco: {
    centro: [0, 1.0, -1.2],
    amplitud: 6,
    figurantes: [[-0.8, 0, -0.3], [0.8, 0, -0.3]],
    camaras: [
      // 10 conjunto: los dos de pie y la cama de cajas detrás
      { pos: [0, 1.9, 3.7], mira: [0, 0.8, -1.4], focal: 30 },
      // 10 medio a las manos, desde el lado
      { pos: [1.3, 1.2, 2.6], mira: [0, 1.05, -0.3], focal: 62 },
      // comprobación: la cama y las cajas de cerca
      { pos: [0.2, 1.7, 0.6], mira: [0, 0.6, -2], focal: 34 },
    ],
  },
};
