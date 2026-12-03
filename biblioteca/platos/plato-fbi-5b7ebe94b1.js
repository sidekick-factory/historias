// Despacho del FBI de los 80 (planos 6 y 21). Sala 8 × 7 m: paredes verde oliva con friso de madera, moqueta granate.
// La cámara mira al fondo (−Z): placa «FBI» en el centro, ventana con la ciudad a la izquierda, estandarte y archivadores
// a la derecha. Mesa del agente en el centro (tablero a 0,76 m) con las tres monedas (id `monedas`) en el vade.
import '../piezas/fbi-monedas.js';
import '../piezas/fbi-letrero.js';
import '../piezas/fbi-telefono.js';
import '../piezas/fbi-bandera.js';
import '../piezas/fbi-corcho.js';
import '../piezas/fbi-perchero.js';
import '../piezas/fbi-carpetas.js';
import '../piezas/fbi-secante.js';
import '../piezas/fbi-etiqueta.js';
import '../piezas/fbi-persiana.js';
import '../piezas/fbi-dispensador.js';
import '../piezas/fbi-taza.js';
import '../piezas/fbi-maquina.js';

const MESA = 0.76;          // altura del tablero
const FONDO = -3.5;         // cara interior de la pared del fondo
const VENTANA = { x: -2.6, y: 0.95, ancho: 1.5, alto: 1.4 };

export default {
  luz: 'dia',
  sala: {
    ancho: 8, fondo: 7, alto: 3.2,
    pared: { tipo: 'enlucido', color: '#93a54e' },
    zocalo: { tipo: 'tablones', color: '#7a4628', junta: '#3a2014', tablas: 4, metros: 1.2 }, zocaloAlto: 1.05,
    suelo: { tipo: 'tela', color: '#9a3a48', metros: 0.5 },
    techo: '#ece3c8',
    huecos: [{ pared: 'fondo', ...VENTANA }],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 46, base: -6, color: '#7f93c4', color2: '#a9b8dc', semilla: 4 },
    { tipo: 'ciudad', distancia: 40, alto: 30, base: -8, color: '#5f73a8', color2: '#8fa2cf', semilla: 9 },
  ],
  marcas: {
    centro: [0, 0, 0],
    agente: [-0.9, 0, 0.7],
    agente2: [0.9, 0, 0.5],
    astro: [2.3, 0, 1.3],
  },
  piezas: [
    // --- la mesa y lo que hay encima ---
    ['escritorio', { en: [0, 0, 0], id: 'mesa_fbi', ancho: 2, fondo: 0.9, alto: MESA, color: '#a0603a', patas: '#4a2a1a' }],
    ['silla_oficina', { en: [0, 0, -0.85], color: '#7a2e2a', base: '#2c2e3a' }],
    ['fbi_secante', { en: [0, MESA, 0.1], id: 'vade' }],
    ['fbi_monedas', { en: [0, MESA + 0.012, 0.12], id: 'monedas' }],
    ['fbi_etiqueta', { en: [0.4, MESA + 0.012, 0.27], gira: -12, id: 'etiqueta' }],
    ['lampara', { tipo: 'mesa', en: [-0.76, MESA, -0.24], color: '#2f8a5b', fuerza: 1.3, alcance: 4, id: 'lampara_mesa' }],
    ['fbi_telefono', { en: [0.68, MESA, -0.12], gira: -22, id: 'telefono' }],
    ['fbi_carpetas', { en: [-0.66, MESA, 0.18], gira: 10 }],
    ['fbi_taza', { en: [0.8, MESA, 0.22] }],
    ['libros', { en: [0.3, MESA, -0.3], n: 3, escala: 0.75, semilla: 4 }],
    ['papelera', { en: [1.3, 0, -0.25], color: '#5d6578' }],
    ['alfombra', { en: [0, 0.012, 0.2], ancho: 3.6, largo: 2.8, color: '#2f7f72', borde: '#e3b33d', motivo: '#1f5f55' }],

    // --- pared del fondo ---
    ['fbi_letrero', { en: [0, 2.38, FONDO + 0.01], ancho: 1.8, alto: 0.9, id: 'letrero_fbi' }],
    ['ventana', { en: [VENTANA.x, VENTANA.y, FONDO - 0.125], ancho: VENTANA.ancho, alto: VENTANA.alto }],
    ['fbi_persiana', { en: [VENTANA.x, VENTANA.y + VENTANA.alto + 0.07, FONDO + 0.05], ancho: VENTANA.ancho, baja: 0.5 }],
    ['fbi_bandera', { en: [-1.72, 0, FONDO + 0.3], ancho: 0.7, largo: 1.1 }],
    ['estandarte', { en: [1.45, 2.95, FONDO + 0.01], ancho: 0.8, alto: 1.85, color: '#2456c8', color2: '#f2c230', emblema: 'estrella', id: 'estandarte' }],
    ['archivador', { fila: { desde: [2.3, 0, FONDO + 0.31], hasta: [3.3, 0, FONDO + 0.31], n: 3 }, color: '#8d97a6' }],
    ['libros', { en: [2.3, 1.32, FONDO + 0.3], n: 4, semilla: 7 }],
    ['maceta', { en: [3.3, 1.32, FONDO + 0.3], alto: 0.55, semilla: 3 }],
    ['cuadro', { en: [2.8, 2.3, FONDO + 0.01], ancho: 1.1, alto: 0.75, tipo: 'mapa', semilla: 2 }],
    ['planta', { en: [-3.45, 0, FONDO + 0.45], alto: 1.4, semilla: 2 }],

    // --- pared izquierda ---
    ['fbi_corcho', { en: [-3.99, 1.6, -1.7], gira: 90 }],
    ['estanteria', { en: [-3.82, 0, 0.3], gira: 90, ancho: 1.1, semilla: 3, color: '#7a4628' }],
    ['reloj_pared', { en: [-3.99, 2.5, 0.3], gira: 90, hora: 9.2 }],
    ['silla', { en: [-2.1, 0, 1.4], gira: 145, color: '#7a4628', cojin: '#2f7f72' }],
    ['maceta', { en: [-3.4, 0, 2.6], alto: 1.3, semilla: 5 }],

    // --- pared derecha ---
    ['fbi_perchero', { en: [3.55, 0, -2.25], gira: -60 }],
    ['fbi_dispensador', { en: [3.72, 0, -1.35], gira: -90 }],
    ['cuadro', { en: [3.99, 1.75, -0.1], gira: -90, ancho: 0.8, alto: 1.0, tipo: 'retrato', semilla: 4 }],
    ['mesa_simple', { en: [3.5, 0, 0.6], gira: 90, ancho: 1.0, fondo: 0.6, color: '#7a4628' }],
    ['fbi_maquina', { en: [3.5, 0.75, 0.6], gira: -70 }],
    ['planta', { en: [3.4, 0, 2.5], alto: 1.2, semilla: 6 }],

    // --- techo ---
    ['lampara', { tipo: 'techo', en: [-1.5, 3.2, 0.3], alto: 0.6, color: '#2f8a5b', fuerza: 1.2 }],
    ['lampara', { tipo: 'techo', en: [1.5, 3.2, 0.3], alto: 0.6, color: '#2f8a5b', fuerza: 1.2 }],
  ],
  banco: {
    centro: [0, 0, 0],
    figurantes: [[-0.9, 0, 0.7], [0.9, 0, 0.5]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'medio', focal: 40 },               // plano 6 (ráfaga) y 21: los dos agentes, la placa detrás
      { a: 'monedas', plano: 'detalle', altura: 38, focal: 50 },                    // plano 21: detalle de las monedas
      { a: 'figurante1', plano: 'medio', lado: -8, focal: 45 },                     // plano 6: medio al agente
      { a: [0.7, 1.0, 0.6], alto: 4.2, apunta: 0, altura: 8, focal: 32 },            // plano 21 abierto: agentes, mesa y el astro
    ],
  },
};
