// Plató «cafeteria» · cafetería de barrio alegre, interior_calido (planos 5, 6 y 19).
// Sala de 10 × 8 m: el fondo (pared) en z = −4, la cámara mira desde +Z. Mostrador con la caja al fondo a la izquierda,
// vitrina de pasteles a su derecha, puerta abierta al fondo a la derecha; delante, la mesa redonda del pastel enorme.
import '../piezas/cafeteria-pastel.js';
import '../piezas/cafeteria-vitrina.js';
import '../piezas/cafeteria-cafetera.js';
import '../piezas/cafeteria-tazas.js';
import '../piezas/cafeteria-azulejos.js';

const TECHO = 3.3;
const ZP = -3.99; // cara interior de la pared del fondo (+1 cm)

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#b9aebd' }, y: -0.05 },
  sala: {
    ancho: 10, fondo: 8, alto: TECHO,
    pared: '#97e6c6',
    suelo: { tipo: 'baldosa', color: '#fff6e6', color2: '#e8475f', junta: '#7a2a3a', n: 4, metros: 1.6 },
    techo: { tipo: 'tablones', color: '#f6e2c4' },
    zocalo: { tipo: 'baldosa', color: '#fffaf0', color2: '#ffd6e4', junta: '#d9b9c4', n: 8, metros: 1 },
    zocaloAlto: 0.95,
    huecos: [
      { pared: 'fondo', x: 3.6, y: 0, ancho: 1.0, alto: 2.1 },          // la puerta (abierta) al fondo a la derecha
      { pared: 'izq', x: 0.2, y: 0.95, ancho: 2.6, alto: 1.5 },         // escaparate a la calle
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 60, alto: 22, base: -2, color: '#f2c6d8', color2: '#bfe0ff' },
  ],
  marcas: {
    cajero1: [-1.75, 0, -2.85],
    cajero2: [-0.65, 0, -2.85],
    espia_entra: [2.2, 0, -0.7],
    puerta: [3.6, 0, -3.45],
    mesa_pastel: [0.6, 0, 0.7],
    hambriento: [-0.15, 0, 1.0],
  },
  piezas: [
    // ---- el mostrador y la caja (la historia: planos 5 y 6) ----
    ['mostrador', { en: [-1.2, 0, -2.1], largo: 3.4, alto: 1.05, fondo: 0.75, color: '#ffd23f', encimera: '#fff8ee', mampara: false }],
    ['cafeteria_azulejos', { en: [-1.2, 0.12, -1.765], ancho: 3.3, alto: 0.84 }],
    ['caja_registradora', { id: 'caja', en: [-1.2, 1.05, -2.2], escala: 1.0, color: '#e23b3b', texto: '$0.75' }],
    ['cafeteria_tazas', { en: [-0.05, 1.05, -2.05], n: 3, plato: true }],
    ['jarron', { en: [-2.6, 1.05, -2.1], escala: 0.6, color: '#ff7fbf', franja: '#ffffff' }],
    ['taburete', { fila: { desde: [-2.45, 0, -1.3], hasta: [0.05, 0, -1.3], n: 2 }, escala: [1.15, 1.55, 1.15], color: '#e23b3b' }],
    // tras el mostrador: el aparador con la cafetera y las tazas
    ['mostrador', { en: [-1.4, 0, -3.62], largo: 4.2, alto: 0.95, fondo: 0.6, color: '#fbf3e6', encimera: '#c98a5a', mampara: false }],
    ['cafeteria_cafetera', { en: [-2.55, 0.95, -3.65] }],
    ['cafeteria_tazas', { en: [-0.75, 0.95, -3.6], n: 5 }],
    ['cafeteria_tazas', { en: [0.35, 0.95, -3.6], n: 2, colores: ['#ffd23f', '#ffffff'] }],
    // ---- pared del fondo ----
    ['cartel', { tipo: 'pared', en: [-1.2, 2.25, ZP], ancho: 2.1, altoCartel: 0.95, texto: 'MENÚ\nCAFÉ · PAN DULCE · PASTEL', fondo: '#24433a', colorTexto: '#fffbe8' }],
    ['estante', { en: [-3.75, 1.55, ZP], ancho: 1.3, lleno: false, color: '#ffffff' }],
    ['cafeteria_tazas', { en: [-3.75, 1.575, -3.88], n: 5 }],
    ['estante', { en: [-3.75, 2.15, ZP], ancho: 1.3, lleno: false, color: '#ffffff' }],
    ['jarron', { en: [-4.1, 2.175, -3.88], escala: 0.5, color: '#ffd23f', franja: '#e23b3b' }],
    ['cafeteria_tazas', { en: [-3.5, 2.175, -3.88], n: 3, colores: ['#ff7fbf', '#5fc4ff', '#ffffff'] }],
    ['cafeteria_vitrina', { en: [1.5, 0, -2.1] }],
    ['cartel', { tipo: 'pared', en: [1.45, 2.3, ZP], ancho: 1.9, altoCartel: 0.62, texto: '¡PASTELES!', fondo: '#ff5f7e', colorTexto: '#fffbe8' }],
    ['puerta_interior', { id: 'puerta', en: [3.6, 0, -4.125], abierta: 72, color: '#5fc4ff', marco: '#fffaf0' }],
    ['cartel', { tipo: 'pared', en: [3.6, 2.42, ZP], ancho: 0.8, altoCartel: 0.26, texto: 'SALIDA', fondo: '#2fae5a', colorTexto: '#ffffff' }],
    ['banderines', { en: [-4.9, 3.28, -3.85], largo: 9.8, n: 21, caida: 0.15, colores: ['#e23b3b', '#ffd23f', '#5fc4ff', '#ffffff', '#ff7fbf'] }],
    // ---- pared derecha ----
    ['cuadro', { en: [4.99, 1.9, -2.3], gira: -90, tipo: 'abstracto', semilla: 3, marco: '#ffd23f' }],
    ['reloj_pared', { en: [4.99, 2.45, -0.3], gira: -90, hora: 10.5, color: '#fffaf0', marco: '#e23b3b' }],
    ['cuadro', { en: [4.99, 1.75, 1.3], gira: -90, tipo: 'paisaje', semilla: 7, ancho: 0.8, alto: 1, marco: '#e23b3b' }],
    ['planta', { en: [4.45, 0, -0.9], alto: 1.4, maceta: '#ffffff', semilla: 2 }],
    // ---- pared izquierda: escaparate ----
    ['ventana', { en: [-5.125, 0.95, -0.2], gira: 90, ancho: 2.6, alto: 1.5, cortinas: '#ff7fbf' }],
    ['maceta', { en: [-4.5, 0, -2.0], alto: 1.3, tiesto: '#ffffff', semilla: 3 }],
    ['cartel', { tipo: 'pared', en: [-4.99, 2.75, -0.2], gira: 90, ancho: 1.9, altoCartel: 0.45, texto: 'CAFÉ LA ESQUINA', fondo: '#e23b3b', colorTexto: '#fff6c8' }],
    // ---- la mesa del pastel (plano 19) ----
    ['alfombra', { en: [0.6, 0.012, 0.75], redonda: true, ancho: 2.6, color: '#ffd23f', borde: '#ffffff', motivo: '#ff7fbf' }],
    ['mesa_simple', { id: 'mesa_pastel', en: [0.6, 0, 0.7], ancho: 1.3, redonda: true, mantel: '#fffaf0', color: '#c98a5a' }],
    ['cafeteria_pastel', { id: 'pastel', en: [0.6, 0.765, 0.65] }],
    ['silla', { en: [-0.15, 0, 0.62], gira: 20, color: '#e23b3b' }],
    ['silla', { en: [1.45, 0, 0.5], gira: -35, color: '#ffd23f' }],
    // ---- otras mesas ----
    ['mesa_simple', { en: [-3.0, 0, 0.2], ancho: 1.1, redonda: true, mantel: '#ffd23f', color: '#c98a5a' }],
    ['cafeteria_tazas', { en: [-3.0, 0.765, 0.25], n: 2, separa: 0.35, plato: true, colores: ['#ffffff', '#ff7fbf'] }],
    ['silla', { en: [-3.75, 0, -0.05], gira: 35, color: '#5fc4ff' }],
    ['silla', { en: [-2.25, 0, -0.1], gira: -35, color: '#e23b3b' }],
    ['mesa_simple', { en: [-3.4, 0, 2.6], ancho: 1.1, redonda: true, mantel: '#e23b3b', color: '#c98a5a' }],
    ['jarron', { en: [-3.4, 0.765, 2.6], escala: 0.55, color: '#ffffff', franja: '#5fc4ff' }],
    ['silla', { en: [-4.15, 0, 2.4], gira: 40, color: '#ffd23f' }],
    ['mesa_simple', { en: [3.7, 0, 2.3], ancho: 1.1, redonda: true, mantel: '#5fc4ff', color: '#c98a5a' }],
    ['cafeteria_tazas', { en: [3.7, 0.765, 2.3], n: 2, separa: 0.35, plato: true, colores: ['#ffd23f', '#ffffff'] }],
    ['silla', { en: [2.95, 0, 2.15], gira: -30, color: '#ffffff' }],
    ['silla', { en: [4.45, 0, 2.1], gira: 30, color: '#e23b3b' }],
    ['planta', { en: [4.5, 0, -3.45], alto: 1.5, maceta: '#e23b3b', semilla: 8 }],
    ['papelera', { en: [2.65, 0, -3.72], color: '#e23b3b' }],
    ['planta', { en: [4.4, 0, 3.5], alto: 1.6, maceta: '#ffd23f', semilla: 5 }],
    ['maceta', { en: [-4.45, 0, 3.6], alto: 1.2, tiesto: '#e23b3b', semilla: 6 }],
    // ---- lámparas colgantes (5 luces) ----
    ['lampara', { en: [-2.6, TECHO, -2.0], alto: 0.7, color: '#e23b3b', fuerza: 1.5, alcance: 5 }],
    ['lampara', { en: [0.2, TECHO, -2.0], alto: 0.7, color: '#ffd23f', fuerza: 1.5, alcance: 5 }],
    ['lampara', { en: [0.6, TECHO, 0.7], alto: 0.8, color: '#ff7fbf', fuerza: 2.0, alcance: 5 }],
    ['lampara', { en: [-3.0, TECHO, 0.2], alto: 1.1, color: '#5fc4ff', fuerza: 1.4, alcance: 5 }],
    ['lampara', { en: [3.7, TECHO, 2.3], alto: 1.1, color: '#ffd23f', fuerza: 1.4, alcance: 5 }],
    // ---- fuera, por la puerta y el escaparate ----
    ['arbol', { en: [3.2, 0, -9], alto: 5, semilla: 3 }],
    ['farola', { en: [-9, 0, 1.5], alto: 4.2, luz: false }],
  ],
  banco: {
    centro: [0, 0, -1],
    amplitud: 9,
    figurantes: [[-1.75, 0, -2.85], [-0.15, 0, 1.0]],
    camaras: [
      // plano 5: americano sobre los dos cajeros y la caja
      { a: [-1.2, 0, -2.85], alto: 3.9, apunta: 0.52, lado: 0, altura: 4, focal: 35 },
      // plano 6 (arranque): entero de los cajeros con la vitrina y la puerta
      { a: [-0.9, 0, -2.6], alto: 4.6, apunta: 0.42, lado: 12, altura: 5, focal: 35 },
      // plano 6 (final): el espía llega a la puerta
      { a: 'puerta', plano: 'entero', apunta: 0.45, lado: -12, altura: 6, focal: 35 },
      // plano 19: entero sobre la mesa del pastel
      { a: [0.25, 0, 0.85], plano: 'entero', apunta: 0.5, lado: 15, altura: 6, focal: 35 },
      // plano 19 (p165): medio del hambriento abrazado al pastel
      { a: 'figurante2', plano: 'medio', lado: 14, focal: 45 },
    ],
  },
};
