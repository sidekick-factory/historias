// El cuarto del joven analista (Devon, Inglaterra, 2017)
// Cuarto pequeño de unos 6 × 5 × 2,8 m: paredes teal, tablones, ventana grande con ciudad al fondo a la izquierda, escritorio con la
// laptop (pantalla de 4 fases: tienda $10 / código / DISPONIBLE / ¡COMPRADO!), monitor con pósits, pizarra con garabatos, rack.
import '../piezas/cuarto-portatil.js';
import '../piezas/cuarto-escritorio.js';
import '../piezas/cuarto-monitor.js';
import '../piezas/cuarto-trastos.js';
import '../piezas/cuarto-balda.js';

// pc = centro de la pantalla de la laptop (laptop en [-0.4, 0.75, -0.55], escala 1.3, girada 12°)
const PC = [-0.44, 0.924, -0.754];

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  sala: {
    ancho: 6, fondo: 5, alto: 2.8,
    pared: { tipo: 'enlucido', color: '#1b6c80' },
    pared_izq: { tipo: 'enlucido', color: '#175a6e' },
    pared_der: { tipo: 'enlucido', color: '#175a6e' },
    suelo: { tipo: 'tablones', color: '#6a4538' },
    techo: '#12485b',
    zocalo: '#efe6d2', zocaloAlto: 0.14,
    sombra: true,
    huecos: [{ pared: 'fondo', x: -1.15, y: 1.05, ancho: 1.7, alto: 1.35 }],
  },
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 70, base: -6, color: '#6f9a8a' },
    { tipo: 'ciudad', distancia: 70, alto: 26, base: -4, luces: true, encendidas: 0.15 },
  ],
  marcas: {
    joven: [0, 0, -1.2],
    colega: [1.5, 0, -1.1],
    pc: PC,
    centro: [0.5, 0, -1.0],
  },
  piezas: [
    // --- fondo: pared de atrás ---
    ['ventana', { en: [-1.15, 1.05, -2.625], ancho: 1.7, alto: 1.35, marco: '#f1ead8', id: 'ventana' }],
    ['pizarra', { en: [1.65, 0.9, -2.5], ancho: 1.4, alto: 1.1, pie: false, semilla: 4, id: 'pizarra' }],
    ['cuarto_poster', { en: [0.4, 1.62, -2.49] }],
    ['cuarto_balda', { en: [0.25, 2.2, -2.5] }],
    ['cuarto_guirnalda', { en: [0.9, 2.68, -2.48], largo: 3.6, caida: 0.22, n: 14 }],
    ['reloj_pared', { en: [2.2, 2.38, -2.49], radio: 0.22, marco: '#e8318a', hora: 4.4, anda: false }],
    ['cuadro', { en: [-2.45, 1.75, -2.49], ancho: 0.7, alto: 0.55, tipo: 'abstracto', marco: '#f3efe6', semilla: 3 }],
    ['estanteria', { en: [-2.5, 0, -2.34], ancho: 1.0, alto: 2.0, baldas: 4, color: '#8a5a34', semilla: 3 }],
    ['router', { en: [-2.7, 0.78, -2.33], escala: 1.1 }],
    ['maceta', { en: [-2.15, 2.0, -2.33], alto: 0.5, tiesto: '#7b3fd0', semilla: 2, escala: 0.8 }],
    ['rack', { en: [2.65, 0, -2.1], alto: 1.9, luz: true, colorLuz: '#3dffb0', fuerza: 1.0, semilla: 2 }],
    ['maceta', { en: [2.62, 1.9, -2.1], alto: 0.5, tipo: 'cactus', tiesto: '#e8318a', escala: 0.8 }],
    ['archivador', { en: [0.96, 0, -2.3], escala: 0.8, color: '#2f9fd6' }],
    ['maceta', { en: [0.96, 1.06, -2.3], alto: 0.4, tipo: 'cactus', tiesto: '#f6c820', escala: 0.9 }],
    ['cartel', { en: [2.95, 1.5, -1.7], gira: -90, tipo: 'pared', texto: 'ONLINE', ancho: 0.6, altoCartel: 0.22, fondo: '#e8318a', colorTexto: '#ffffff' }],

    // --- escritorio y lo que lleva ---
    ['cuarto_escritorio', { en: [-0.55, 0, -0.7], id: 'escritorio' }],
    ['cuarto_monitor', { en: [-1.0, 0.75, -0.92], id: 'monitor' }],
    ['cuarto_portatil', { en: [-0.4, 0.75, -0.55], gira: 12, escala: 1.3, fase: 0, id: 'portatil' }],
    ['cuarto_taza', { en: [-0.72, 0.75, -0.38] }],
    ['cuarto_latas', { en: [-1.22, 0.75, -0.45] }],
    ['lampara_flexo', { en: [-1.43, 0.75, -0.88], color: '#f2742a', luz: true, fuerza: 1.4, gira: 20 }],
    ['libros', { en: [-1.4, 0.75, -0.32], n: 3, semilla: 5, escala: 0.7, gira: 20 }],
    ['cuarto_cables', { en: [0, 0, 0], desde: [-1.55, 0, -0.9], hasta: [-2.65, 0, -2.35] }],
    ['regleta', { en: [-2.1, 0.012, -2.35] }],

    // --- sillas ---
    ['silla_oficina', { en: [0.0, 0, -1.58], color: '#6c3fd0', gira: 8, id: 'silla' }],
    ['silla_oficina', { en: [2.25, 0, -0.85], color: '#e8318a', gira: -32, id: 'silla_colega' }],

    // --- suelo ---
    ['alfombra', { en: [0.55, 0.012, -0.9], ancho: 2.6, largo: 2.6, redonda: true, color: '#5b3cc4', borde: '#e8318a', motivo: '#4a2fa8' }],
    ['papelera', { en: [-1.75, 0, -0.25], color: '#2f9fd6', papeles: 5, escala: 1.15 }],
    ['cuarto_cajas_pizza', { en: [1.0, 0.012, 0.3], gira: 25, escala: 0.85 }],
    ['cuarto_latas', { en: [0.3, 0.012, 0.35], gira: 40 }],
    ['maceta', { en: [-2.5, 0, -0.9], alto: 1.0, tiesto: '#e8318a', semilla: 4 }],
    ['planta', { en: [2.6, 0, -0.1], alto: 0.9, maceta: '#f2c230', semilla: 3 }],

    ['caja', { en: [-1.95, 0, 0.0], tam: [0.5, 0.4, 0.4], tipo: 'carton', gira: 15 }],
    ['caja', { en: [-1.93, 0.4, 0.0], tam: [0.34, 0.26, 0.3], tipo: 'carton', gira: -10 }],
    ['libros', { en: [-1.3, 0.012, 0.35], n: 4, semilla: 7, gira: 30 }],

    // --- techo ---
    ['lampara', { en: [0.8, 2.8, -0.9], tipo: 'techo', alto: 0.45, color: '#ffcf3a', luz: true, fuerza: 2.2, alcance: 7 }],
  ],
  banco: {
    centro: [0.5, 1.0, -1.0],
    amplitud: 5,
    figurantes: [[0, 0, -1.2], [1.5, 0, -1.1]],
    camaras: [
      { pos: [-0.2, 1.3, 0.95], mira: [-0.2, 1.25, -1.0], focal: 35 },
      { pos: [-0.3, 1.1, 0.25], mira: PC, focal: 40 },
      { pos: [0.75, 1.3, 2.45], mira: [0.75, 1.0, -1.1], focal: 32 },
      { pos: [1.3, 1.5, 0.7], mira: [1.5, 1.5, -1.1], focal: 50 },
      { pos: [-0.15, 1.2, 1.7], mira: [-0.15, 1.0, -1.1], focal: 35 },
      { pos: [0.2, 1.6, 3.4], mira: [0.2, 1.1, -1.5], focal: 24 },
    ],
  },
};
