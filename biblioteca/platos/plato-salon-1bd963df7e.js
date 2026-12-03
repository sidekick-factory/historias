// Plató salon: el salón acogedor de alguien normal (planos 17 de noche y 23 al amanecer). Ficha en planos.md.
// Sala de 7 × 6 m: el sofá azul contra la pared del fondo, la mesa baja con el portátil delante, la papelera roja junto
// al brazo izquierdo del sofá, la ventana a la izquierda del fondo y la tele en su mueble contra la pared derecha.
import '../piezas/sobre.js';
import '../piezas/salon-mueble.js';
import '../piezas/salon-puf.js';
import '../piezas/salon-radiador.js';
import '../piezas/salon-bolas.js';

const Z = -2.99;          // cara interior de la pared del fondo (+1 cm)
const EJE = -3.125;       // eje del muro del fondo (para la ventana)
const MESA = 0.45;        // altura del tablero de la mesa baja

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  sala: {
    ancho: 7, fondo: 6, alto: 2.9,
    pared: '#d9694c', pared_der: '#e08a4a', suelo: { tipo: 'tablones', color: '#b9824e' }, techo: '#f3e2c4',
    zocalo: '#fbf3e0', zocaloAlto: 0.14, sombra: true,
    huecos: [
      { pared: 'fondo', x: -2.05, y: 0.85, ancho: 1.3, alto: 1.45 },
      { pared: 'izq', x: 1.2, y: 0, ancho: 0.95, alto: 2.05 },
    ],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 60, alto: 14, base: -2, luces: true, encendidas: 0.5 },
    { tipo: 'colinas', distancia: 160, alto: 30, base: -3 },
  ],
  marcas: {
    vecina: [-0.5, 0, -1.2],
    papelera: [-1.55, 0, -1.6],
    portatil: [0.15, MESA, -0.75],
    sofa: [0, 0, -2.45],
    mesa: [0.45, 0, -0.75],
    ventana: [-2.05, 1.5, -2.9],
    tele: [2.65, 0.55, -2.8],
    puerta: [-3.4, 0, 1.2],
  },
  piezas: [
    // fondo: ventana, sofá, cuadros
    ['ventana', { en: [-2.05, 0.85, EJE], ancho: 1.3, alto: 1.45, cortinas: '#e8b02e', id: 'ventana' }],
    ['salon_radiador', { en: [-2.05, 0, Z] }],
    ['maceta', { en: [-2.35, 0.9, -2.82], alto: 0.32, tipo: 'cactus', tiesto: '#2456c8' }],
    ['maceta', { en: [-1.75, 0.9, -2.84], alto: 0.38, tiesto: '#f6c32c', semilla: 3 }],
    ['sofa', { en: [0, 0, -2.45], ancho: 2.2, color: '#3567c9', cojines: 3, patas: '#5b3a29', id: 'sofa' }],
    ['cuadro', { en: [0, 1.78, Z], ancho: 1.1, alto: 0.72, tipo: 'paisaje', semilla: 4 }],
    ['cuadro', { en: [1.05, 2.0, Z], ancho: 0.42, alto: 0.52, tipo: 'paisaje', marco: '#f3efe6', semilla: 9 }],
    ['cuadro', { en: [1.05, 1.42, Z], ancho: 0.42, alto: 0.34, tipo: 'mapa', marco: '#22242e', semilla: 6 }],
    ['planta', { en: [-3.0, 0, -2.6], alto: 1.6, maceta: '#f3efe6', hojas: 13, semilla: 2 }],
    ['lampara', { en: [1.6, 0, -2.6], tipo: 'pie', color: '#f6e3b0', fuerza: 1.8, alcance: 6, id: 'lampara' }],
    ['mesa_simple', { en: [1.7, 0, -1.85], ancho: 0.5, fondo: 0.5, alto: 0.55, redonda: true, color: '#a56c3a' }],
    ['jarron', { en: [1.7, 0.55, -1.85], alto: 0.34, color: '#e23b3b', franja: '#f6e3b0', flores: true }],
    // la tele en su mueble, en el rincón del fondo a la derecha
    ['salon_mueble', { en: [2.65, 0, -2.75], ancho: 1.4 }],
    ['televisor', { en: [2.65, 0.55, -2.8], ancho: 1.05, pantalla: 'grafica', acento: '#ffd23f', fondo: '#123a8a', luz: true, colorLuz: '#9fc6ff', fuerza: 0.9, id: 'tele' }],
    ['lampara', { en: [3.15, 0.55, -2.8], tipo: 'mesa', color: '#e23b3b', fuerza: 0.8, alcance: 3 }],
    ['estante', { en: [2.65, 1.95, Z], ancho: 1.3, semilla: 4 }],
    // pared derecha: estantería y reloj
    ['estanteria', { en: [3.33, 0, -0.9], gira: -90, ancho: 1.0, alto: 2.1, semilla: 3, color: '#f1e4c8' }],
    ['reloj_pared', { en: [3.49, 2.3, -1.9], gira: -90, hora: 22.4, anda: false }],
    // pared izquierda: puerta y otro cuadro
    ['puerta_interior', { en: [-3.5, 0, 1.2], gira: 90, color: '#f1e4c8', marco: '#fbf3e0' }],
    ['cuadro', { en: [-3.49, 1.7, -0.9], gira: 90, ancho: 0.8, alto: 0.6, tipo: 'mapa', semilla: 3 }],
    // en medio: alfombra, mesa baja, portátil y lo de encima
    ['alfombra', { en: [0.2, 0.012, -1.0], ancho: 3.0, largo: 2.3, gira: 90, color: '#2c4fa8', borde: '#f2c230', motivo: '#e23b3b' }],
    ['mesa_simple', { en: [0.45, 0, -0.75], ancho: 1.15, fondo: 0.6, alto: MESA, color: '#8a5a32', id: 'mesa' }],
    ['portatil', { en: [0.15, MESA, -0.75], gira: -12, escala: 1.4, pantalla: 'texto', texto: 'PRINCE $$$', acento: '#ffd23f', fondo: '#7a1020', luz: true, colorLuz: '#ffb0a0', fuerza: 0.9, alcance: 2.2, id: 'portatil' }],
    ['libros', { en: [0.72, MESA, -0.62], n: 3, semilla: 2 }],
    ['sobre', { en: [0.6, MESA + 0.012, -0.8], escala: 0.55, gira: [-90, 0, 0], id: 'sobre' }],
    // junto al sofá: la papelera y lo que no entró
    ['papelera', { en: [-1.55, 0, -1.6], escala: 1.6, color: '#e23b3b', papeles: 4, id: 'papelera' }],
    ['salon_bolas', { en: [-1.25, 0, -1.25], n: 2, semilla: 3 }],
    ['libros', { en: [1.15, 0, -1.95], n: 4, semilla: 5 }],
    // primer término
    ['salon_puf', { en: [1.85, 0, 0.55], color: '#e8b02e', ribete: '#c0392b' }],
    ['planta', { en: [-2.6, 0, 1.1], alto: 1.25, maceta: '#2456c8', semilla: 5 }],
    ['salon_bolas', { en: [-2.0, 0, 0.3], n: 1, semilla: 7 }],
  ],
  banco: {
    centro: [0, 0, -1.2],
    amplitud: 6,
    figurantes: [[-0.5, 0, -1.2], [-3.0, 0, 2.6]],
    camaras: [
      { pos: [0.3, 1.35, 2.7], mira: [0.3, 1.05, -1.5], focal: 22 },                                  // general (orientación)
      { a: 'figurante1', plano: 'medio', lado: -12, altura: 4, focal: 40 },                           // 17: medio de la vecina
      { a: 'papelera', plano: 'primer', lado: -10, altura: 10, apunta: 0.5, focal: 40 },              // 17: ráfaga a la papelera
      { pos: [0.15, 1.75, 1.55], mira: [-0.15, 1.45, -1.0], focal: 40 },                                  // 23: medio con el portátil
    ],
    corto: {
      reparto: {
        figurante1: { ropa: { color: '#3fb06a', cinturon: '#2a5a3a' }, pelo: 'coleta', colorPelo: '#8a4b2a', gafas: 'redondas', pestanas: true },
        figurante2: { cuerpo: 'tunica', ropa: { color: '#2e86ab', patron: 'franjas', color2: '#f6f5ae' }, sombrero: 'gorro' },
      },
    },
  },
};
