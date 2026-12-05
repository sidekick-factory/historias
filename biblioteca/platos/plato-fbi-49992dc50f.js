// Oficina de la agencia federal (planos 7 y 23). Sala 7 x 6 m: paredes azul acero, moqueta granate, madera cálida.
// Cámara a +Z mirando al fondo (-Z): detrás del escritorio, el agente de pie bajo el cartel «FBI»; a la izquierda
// ventana con la ciudad y bandera; a la derecha archivadores y la puerta por donde entra el astrónomo.
// Adaptado de la biblioteca (plato-fbi-5b7ebe94b1): reparto de la pared del fondo, escritorio con vade y friso de madera.
import '../piezas/fbi-escritorio.js';
import '../piezas/fbi-bandera.js';
import '../piezas/fbi-placa.js';
import '../piezas/fbi-techo.js';

const MESA = 0.8;      // tablero del escritorio
const F = -3;          // cara interior de la pared del fondo
const DESK = -1.9;     // z del escritorio
const VENT = { x: -2.4, y: 0.95, ancho: 1.3, alto: 1.4 };
const PUERTA = { x: 2.55, y: 0, ancho: 0.92, alto: 2.05 };

export default {
  luz: 'interior_calido',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tela', color: '#8f3a4c', metros: 0.5 }, y: -0.02 },
  sala: {
    ancho: 7, fondo: 6, alto: 3,
    pared: { tipo: 'enlucido', color: '#7e9cc8' },
    zocalo: { tipo: 'tablones', color: '#8a5230', junta: '#3a2014', tablas: 4, metros: 1.2 }, zocaloAlto: 0.95,
    suelo: { tipo: 'tela', color: '#8f3a4c', metros: 0.5 },
    huecos: [
      { pared: 'fondo', ...VENT },
      { pared: 'fondo', x: PUERTA.x, y: 0, ancho: PUERTA.ancho, alto: PUERTA.alto },
    ],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 46, base: -6, color: '#8aa0d0', color2: '#b6c4e6', semilla: 4 },
    { tipo: 'ciudad', distancia: 40, alto: 30, base: -8, color: '#6177b0', color2: '#93a6d6', semilla: 9, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    centro: [0, 0, -1],
    agente: [0, 0, -2.5],
    visitante: [-1.6, 0, 0.4],
    puerta: [2.4, 0, 0.2],
    telefono_m: [0.55, MESA, DESK],
    placa_m: [-0.3, MESA, -1.62],
  },
  piezas: [
    // --- el escritorio y lo que hay encima ---
    ['fbi_escritorio', { en: [0, 0, DESK], id: 'escritorio_fbi', ancho: 1.9, fondo: 0.85, alto: MESA }],
    ['silla_oficina', { en: [1.15, 0, -2.45], gira: -40, id: 'silla_agente', color: '#c0392b', base: '#2c2e3a' }],
    ['fbi_placa', { en: [-0.3, MESA + 0.012, -1.62], escala: 1.1, id: 'placa_fbi', texto: 'FBI' }],
    ['telefono', { en: [0.55, MESA + 0.012, DESK + 0.02], tumbado: true, alto: 0.3, color: '#22242e', id: 'telefono' }],
    ['lampara', { tipo: 'mesa', en: [-0.72, MESA + 0.012, -2.1], color: '#2f8a5b', fuerza: 1.3, alcance: 4, id: 'lampara_mesa' }],
    ['libros', { en: [0.78, MESA + 0.012, -2.05], n: 3, escala: 0.7, semilla: 4 }],
    ['papelera', { en: [1.35, 0, -1.55], color: '#4d5f8f' }],
    ['alfombra', { en: [0, 0.015, 0.0], ancho: 5.2, largo: 6.0, color: '#2b5b86', borde: '#e3b33d', motivo: '#1f3f66' }],

    // --- pared del fondo ---
    ['cartel', { tipo: 'pared', texto: 'FBI', en: [0, 2.42, F + 0.01], ancho: 1.7, altoCartel: 0.6, fondo: '#1b2f6b', colorTexto: '#f4c430', id: 'cartel_fbi' }],
    ['ventana', { en: [VENT.x, VENT.y, F - 0.125], ancho: VENT.ancho, alto: VENT.alto, cortinas: '#c0392b' }],
    ['puerta_oficina', { en: [PUERTA.x, 0, F - 0.125], id: 'puerta_fbi', color: '#e0a02a', marco: '#f3efe6' }],
    ['fbi_bandera', { en: [-0.62, 0, F + 0.25], lado: -1, largo: 0.8, alto: 2.3, id: 'bandera' }],
    ['archivador', { en: [1.05, 0, F + 0.31], color: '#6d9ac4', id: 'archivador1' }],
    ['archivador', { en: [1.58, 0, F + 0.31], color: '#6d9ac4', id: 'archivador2' }],
    ['maceta', { en: [1.05, 1.32, F + 0.3], alto: 0.6, semilla: 3 }],
    ['libros', { en: [1.58, 1.32, F + 0.3], n: 4, semilla: 7, apilados: false }],
    ['cuadro', { en: [0.72, 1.55, F + 0.015], ancho: 0.55, alto: 0.7, tipo: 'retrato', semilla: 4, marco: '#2a2f45' }],
    ['planta', { en: [3.2, 0, F + 0.4], alto: 1.3, semilla: 2 }],
    ['camara_seguridad', { en: [-0.95, 2.85, F + 0.01], lado: 0 }],

    // --- pared izquierda (x = -3,5) ---
    ['pizarra', { en: [-3.49, 0.9, -1.4], gira: 90, pie: false, ancho: 1.5, alto: 1.0, texto: 'CASO 1203', marco: '#8a5230' }],
    ['reloj_pared', { en: [-3.49, 2.4, -0.2], gira: 90, hora: 9.2, id: 'reloj_fbi', anda: false }],
    ['estanteria', { en: [-3.32, 0, 0.9], gira: 90, ancho: 1.1, semilla: 3, color: '#8a5230' }],
    ['maceta', { en: [-3.1, 0, 2.5], alto: 1.4, semilla: 5 }],

    // --- pared derecha (x = 3,5) ---
    ['cuadro', { en: [3.49, 1.9, -1.2], gira: -90, ancho: 1.0, alto: 0.75, tipo: 'mapa', semilla: 2 }],
    ['estante', { en: [3.49, 1.5, 0.4], gira: -90, ancho: 1.2, semilla: 2 }],
    ['mesa_simple', { en: [3.15, 0, 1.5], gira: -90, ancho: 1.0, fondo: 0.6, color: '#8a5230' }],
    ['impresora', { en: [3.15, 0.75, 1.5], gira: -70 }],
    ['planta', { en: [3.2, 0, -2.2], alto: 1.0, semilla: 6 }],

    // --- visitas y primer término ---
    ['silla', { en: [-1.15, 0, -0.55], gira: 190, color: '#8a5230', cojin: '#c0392b' }],
    ['silla', { en: [-2.6, 0, -0.6], gira: 150, color: '#8a5230', cojin: '#c0392b' }],
    ['silla', { en: [-2.5, 0, 1.2], gira: 130, color: '#8a5230', cojin: '#c0392b' }],
    ['mesa_simple', { en: [-2.95, 0, 1.9], ancho: 0.7, fondo: 0.7, redonda: true, color: '#8a5230' }],
    ['jarron', { en: [-2.95, 0.75, 1.9], alto: 0.4, color: '#c0392b' }],
    ['planta', { en: [-1.6, 0, 2.0], alto: 1.3, semilla: 8 }],

    // --- techo ---
    ['fbi_techo', { en: [0, 0, 0] }],
    ['lampara', { tipo: 'techo', en: [-1.2, 3, -1.2], alto: 0.5, color: '#2f5ea8', fuerza: 1.2 }],
    ['lampara', { tipo: 'techo', en: [1.5, 3, -0.2], alto: 0.5, color: '#2f5ea8', fuerza: 1.2 }],
  ],
  banco: {
    centro: [0.3, 1.2, -1.2],
    amplitud: 7,
    figurantes: [[0, 0, -2.5], [2.4, 0, 0.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 6, focal: 35 },                                   // plano 7: el agente tras la mesa
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: -8, focal: 35 },              // plano 23: agente y astrónomo
      { a: [0.3, 1.2, -1.2], alto: 5.5, lado: 14, altura: 2, focal: 28 },                        // general de la oficina
    ],
  },
};
