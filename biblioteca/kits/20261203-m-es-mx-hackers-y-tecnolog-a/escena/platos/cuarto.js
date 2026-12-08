// Plató cuarto: el cuarto de Khalil, un cuarto pequeño de estudiante (6 × 6 × 3 m). Paredes verde azulado oscuro, escritorio
// con el portátil encendido (f azul), flexo, póster de candado, estantería, cama, ventana a la ciudad nocturna.
// Planos 2, 3, 5, 9 (noche) y 19 (amanecer). Khalil (naranja) se queda solo con el color cálido: todo lo demás, frío.
// Adaptado de la biblioteca (plato-cuarto-619c88654b: cuarto con sala, ventana y escritorio al fondo).
import '../piezas/cuarto-portatil.js';
import '../piezas/cuarto-poster.js';
import '../piezas/cuarto-taza.js';
import '../piezas/cuarto-led.js';
import '../piezas/cuarto-cables.js';

const VER_CHAT = false;           // solo para el banco: enseña la burbuja de chat (plano 19)
const TAB = 0.75;                 // altura del tablero
const PORT = [-0.15, TAB, -2.38]; // portátil

export default {
  luz: 'noche',
  cielo: { nubes: 0 },
  sala: {
    ancho: 6, fondo: 6, alto: 3,
    pared: '#2a7f86', suelo: { tipo: 'tablones', color: '#8d86a8' }, techo: '#1d4f63',
    zocalo: '#e6e1f2', zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: 2.2, y: 1.0, ancho: 1.1, alto: 1.3 }],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 34, base: -6, luces: true, encendidas: 0.55, semilla: 4 },
    { tipo: 'ciudad', distancia: 40, alto: 18, base: -4, luces: true, encendidas: 0.45, semilla: 9 },
  ],
  marcas: {
    khalil: [0.3, 0, -1.2],
    escritorio: [-0.6, 0, -2.4],
    ventana: [2.2, 1.6, -3],
    centro: [0, 0, 0],
    pantalla: [PORT[0], 1.0, PORT[2]],
    cama: [2.3, 0, -1.9],
  },
  piezas: [
    // ---- pared del fondo ----
    ['ventana', { id: 'ventana', en: [2.2, 1.0, -3], ancho: 1.1, alto: 1.3, cortinas: '#7a4fe0' }],
    ['cuarto_led', { en: [0, 2.8, -2.99], largo: 6, color: '#2fe0ff' }],
    ['cuarto_poster', { en: [-0.6, 1.85, -2.99] }],
    ['cuadro', { en: [-1.5, 1.95, -2.99], tipo: 'abstracto', ancho: 0.55, alto: 0.7, semilla: 6, marco: '#2fe0c8' }],
    ['estante', { en: [-1.5, 1.35, -2.99], ancho: 0.8, lleno: true, semilla: 4 }],
    ['reloj_pared', { en: [0.8, 2.4, -2.99], radio: 0.2, hora: 3.2, anda: true, velocidad: 1, id: 'reloj' }],
    ['estanteria', { en: [1.05, 0, -2.84], ancho: 0.95, alto: 2.0, semilla: 7 }],
    ['planta', { en: [-2.55, 0, -2.6], alto: 1.2, maceta: '#3d7fd9', color: '#3dc46b', semilla: 3 }],
    ['maceta', { en: [1.3, 2.0, -2.84], alto: 0.4, tipo: 'cactus', tiesto: '#7a4fe0', semilla: 2 }],

    // ---- escritorio y lo que lleva ----
    ['escritorio', { id: 'escritorio', en: [-0.6, 0, -2.4], ancho: 1.8, color: '#c9c2d8', patas: '#2c2e3a' }],
    ['cuarto_portatil', { id: 'portatil', en: PORT, escala: 1.3 }],
    ['lampara_flexo', { en: [-0.95, TAB, -2.6], gira: 25, color: '#e23b6b', colorLuz: '#ffe2a8', fuerza: 1.5, alcance: 3.2 }],
    ['cuarto_taza', { en: [-0.4, TAB, -2.2] }],
    ['cuarto_taza', { en: [-1.35, TAB, -2.15], color: '#2fe0c8' }],
    ['libros', { en: [-1.3, TAB, -2.62], n: 4, semilla: 5 }],
    ['telefono', { en: [-0.42, TAB + 0.005, -2.55], gira: 12, tumbado: true, alto: 0.25, texto: '' }],
    ['silla_oficina', { en: [-0.75, 0, -1.7], gira: 28, color: '#7b4fe0' }],
    ['papelera', { en: [-1.75, 0, -2.5], papeles: 5, color: '#2f9a8a', semilla: 2 }],
    ['regleta', { en: [0.5, 0.012, -2.2], cable: 0.9 }],
    ['router', { en: [0.45, 0.012, -2.6], gira: -10 }],
    ['cuarto_cables', { en: [-1.4, 0.012, -1.95], largo: 1.9 }],

    // ---- cama y esquina derecha ----
    ['cama', { id: 'cama', en: [2.3, 0, -1.9], gira: -90, color: '#5b6ee0', madera: '#6a5a8a', sabana: '#e6e1f2', almohadas: 2 }],
    ['caja', { en: [2.5, 0, -0.35], tam: [0.55, 0.45, 0.5], tipo: 'carton', gira: 15 }],
    ['caja', { en: [2.5, 0.45, -0.35], tam: [0.4, 0.35, 0.4], tipo: 'carton', gira: -10 }],
    ['libros', { en: [1.55, 0, -0.5], n: 4, semilla: 9 }],

    // ---- izquierda ----
    ['lampara', { tipo: 'pie', en: [-2.6, 0, -1.3], color: '#7a4fe0', colorLuz: '#b58cff', fuerza: 1.2, alcance: 4 }],
    ['cuadro', { en: [-2.99, 1.7, -0.5], gira: 90, tipo: 'mapa', ancho: 0.9, alto: 0.7, semilla: 3 }],
    ['saco', { en: [-2.2, 0.22, -0.2], alto: 0.55, color: '#2f8fd8', tumbado: true, parche: false }],

    // ---- suelo, centro y primer término ----
    ['alfombra', { en: [0.2, 0.012, -0.75], ancho: 2.2, largo: 1.8, color: '#6b3fb5', borde: '#2fe0c8', motivo: '#3a1f80' }],
    ['caja', { en: [-0.95, 0.012, 0.3], tam: [0.42, 0.06, 0.42], tipo: 'carton', color: '#e6e1f2', gira: 20 }],
    ['cuarto_taza', { en: [-1.45, 0.012, 0.55] }],
    ['libros', { en: [-1.5, 0, 1.0], n: 3, semilla: 2 }],
    ['lampara', { tipo: 'techo', en: [0.3, 3, -0.6], alto: 0.35, color: '#2fe0c8', luz: false }],
  ],
  montar(plato) {
    if (VER_CHAT) { plato.piezas.portatil.userData.partes.chat.visible = true; }
  },
  banco: {
    centro: [0, 1.0, -1.4],
    amplitud: 6,
    figurantes: [[0.3, 0, -1.2], [2.0, 0, 0.2]],
    camaras: [
      { a: 'figurante1', plano: 'americano', lado: -12, focal: 35 },
      { a: 'figurante1', plano: 'primer', lado: 10, focal: 35 },
      { a: 'figurante1', plano: 'medio', lado: -10, focal: 35 },
      { a: 'figurante1', plano: 'medio', lado: 12, focal: 35 },
      { pos: [0, 1.7, 4.6], mira: [0, 1.2, -1.6], focal: 26 },
    ],
  },
};
