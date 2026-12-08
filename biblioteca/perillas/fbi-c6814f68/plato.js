// Plató «fbi»: despacho del FBI de los ochenta (planos 7, 9 y 25). Sala de 6 × 7 m, pared azul acero, zócalo de madera.
// Adaptado de la biblioteca (plato-fbi-c20fda8432): el agente tras el escritorio mirando a cámara, teléfono enorme, persiana.
// La pared del fondo (z = −3,5): escudo FBI sobre el agente, persiana americana a la derecha, bandera y corcho a la izquierda.
// Puerta en la pared derecha (marca `puerta`, por donde asoma Cliff en el plano 25).
// `moneda_fbi` está arriba, por encima del techo (y = 4,6): `alFotograma` la baja hasta el tablero (marca `moneda_caida`).
import '../piezas/fbi-escudo.js';
import '../piezas/fbi-persiana.js';
import '../piezas/fbi-telefono.js';
import '../piezas/fbi-perchero.js';
import '../piezas/fbi-bandera.js';
import '../piezas/fbi-corcho.js';
import '../piezas/fbi-taza.js';

const MESA = 0.76;
const FONDO = -3.5;
const VENT = { x: 1.1, y: 0.95, ancho: 1.4, alto: 1.7 };

export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 6, fondo: 7, alto: 3.4,
    pared: { tipo: 'enlucido', color: '#3f78c8' },
    zocalo: { tipo: 'tablones', color: '#8a4a26', tablas: 5, metros: 1.2, junta: '#2e1a10' }, zocaloAlto: 1.0,
    suelo: { tipo: 'tablones', color: '#a85a2c', tablas: 8, metros: 2, vertical: false, junta: '#2e1a10' },
    techo: '#f1e2c0',
    huecos: [
      { pared: 'fondo', ...VENT },
      { pared: 'der', x: -0.5, y: 0, ancho: 0.95, alto: 2.1 },
    ],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 46, base: -6, color: '#7f6fc4', color2: '#e9a0b0', semilla: 4, luces: true, encendidas: 0.3 },
    { tipo: 'ciudad', distancia: 40, alto: 28, base: -8, color: '#5f58a8', color2: '#c58ab8', semilla: 9 },
  ],
  marcas: {
    agente: [0, 0, -2.9],
    escritorio: [0, 0, -2.2],
    puerta: [2.6, 0, -0.5],
    moneda_caida: [0, 2.4, -2.2],
    telefono: [-0.5, MESA, -2.05],
    centro: [0, 0, -1.5],
  },
  piezas: [
    // --- el escritorio y lo que lleva ---
    ['alfombra', { en: [0, 0.012, -1.2], ancho: 3.6, largo: 3.8, color: '#1f3f9a', borde: '#f6c32c', motivo: '#162c70' }],
    ['escritorio', { id: 'escritorio', en: [0, 0, -2.2], ancho: 2.3, fondo: 0.95, alto: MESA, color: '#5a2c18', patas: '#1c1010' }],
    ['silla_oficina', { en: [0, 0, -3.15], color: '#d62f2f', base: '#1c1c26' }],
    ['fbi_telefono', { id: 'telefono_fbi', en: [-0.5, MESA, -2.05], gira: 10 }],
    ['fbi_taza', { id: 'taza', en: [0.62, MESA, -2.0], tam: 1.1 }],
    ['lampara', { tipo: 'mesa', en: [-0.98, MESA, -2.4], color: '#1f8a5a', fuerza: 1.8, alcance: 4.5 }],
    ['libros', { en: [0.98, MESA, -2.3], n: 4, escala: 0.8, semilla: 3 }],
    ['libros', { en: [0.2, MESA, -2.0], n: 2, escala: 0.9, semilla: 8 }],
    ['papelera', { en: [1.35, 0, -2.0], color: '#d9a43c' }],
    ['silla', { en: [-0.65, 0, -0.9], gira: 168, color: '#2a1810', cojin: '#d62f2f' }],
    ['silla', { en: [0.7, 0, -0.8], gira: 190, color: '#2a1810', cojin: '#d62f2f' }],

    ['caja', { en: [-2.1, 0, 0.5], tipo: 'carton', tam: [0.7, 0.5, 0.5], gira: 15 }],
    ['caja', { en: [-2.25, 0.5, 0.45], tipo: 'carton', tam: [0.55, 0.4, 0.45], gira: -8 }],
    ['papelera', { en: [-1.5, 0, 1.2], color: '#d9a43c' }],
    ['planta', { en: [-2.45, 0, 2.3], alto: 1.5, semilla: 3 }],

    // --- pared del fondo ---
    ['fbi_escudo', { id: 'escudo', en: [-0.25, 2.35, FONDO + 0.01], radio: 0.62 }],
    ['ventana', { en: [VENT.x, VENT.y, FONDO - 0.125], ancho: VENT.ancho, alto: VENT.alto, cortinas: null }],
    ['fbi_persiana', { id: 'persiana', en: [VENT.x, VENT.y + VENT.alto / 2, FONDO + 0.05], ancho: VENT.ancho, alto: VENT.alto, baja: 0.82 }],
    ['fbi_bandera', { en: [-1.3, 0, FONDO + 0.35], ancho: 0.8, largo: 1.2 }],
    ['archivador', { fila: { desde: [-2.7, 0, FONDO + 0.31], hasta: [-2.15, 0, FONDO + 0.31], n: 2 }, color: '#7fa6c8' }],
    ['fbi_corcho', { en: [-2.4, 2.15, FONDO + 0.01], ancho: 1.4, alto: 1.0 }],
    ['maceta', { en: [-2.7, 1.32, FONDO + 0.3], alto: 0.5, semilla: 3 }],
    ['fbi_perchero', { en: [2.6, 0, FONDO + 0.4], gira: -8 }],
    ['reloj_pared', { en: [1.1, 3.05, FONDO + 0.01], radio: 0.22, hora: 5.4, anda: false }],

    // --- pared izquierda ---
    ['estanteria', { en: [-2.82, 0, -1.6], gira: 90, ancho: 1.2, alto: 2.2, color: '#8a4a26', semilla: 4 }],
    ['cuadro', { en: [-2.99, 1.9, -0.2], gira: 90, tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: '#2e1a10' }],
    ['cuadro', { en: [-2.99, 1.8, 1.0], gira: 90, tipo: 'retrato', ancho: 0.6, alto: 0.8, marco: '#c9962f', semilla: 2 }],
    ['maceta', { en: [-2.55, 0, 0.9], alto: 1.3, semilla: 5, tiesto: '#d9683c' }],

    // --- pared derecha ---
    ['puerta_oficina', { id: 'puerta_fbi', en: [3.125, 0, -0.5], gira: -90, color: '#7a4628', marco: '#f3efe6', cristal: true }],
    ['cuadro', { en: [2.99, 1.85, -2.2], gira: -90, tipo: 'retrato', ancho: 0.7, alto: 0.9, marco: '#c9962f', semilla: 6 }],
    ['planta', { en: [2.5, 0, 1.4], alto: 1.4, semilla: 6 }],

    // --- techo ---
    ['lampara', { tipo: 'techo', en: [0, 3.4, -1.4], alto: 0.6, color: '#1f8a5a', fuerza: 1.4, alcance: 7 }],

    // --- la moneda que cae en el plano 25 (fuera de cuadro, sobre el techo) ---
    ['moneda_gigante', { id: 'moneda_fbi', en: [0, 4.6, -2.2] }],
  ],
  banco: {
    centro: [0, 0, -2],
    amplitud: 7,
    figurantes: [[0, 0, -2.9], [2.6, 0, -0.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 12, focal: 35 },                                   // plano 7
      { a: 'figurante1', plano: 'primer', lado: 10, focal: 35 },                                  // plano 9
      { a: 'figurante1', plano: 'medio', focal: 35 },                                             // plano 25 (inicio)
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', focal: 30 },                          // plano 25 (conjunto)
      { pos: [-0.8, 1.6, 2.6], mira: [0.2, 1.1, -2.6], focal: 24 },                               // general del despacho
    ],
  },
};
