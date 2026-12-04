// Plató «fbi»: despacho de agente federal (planos 6 y 7 del vídeo), interior_calido.
// Sala de 7 × 6 m (pared del fondo en z = −3). El agente, tras el escritorio (mesa_fbi) mirando a cámara; el teléfono rojo
// a su derecha de pantalla izquierda y la hucha a la derecha. Persianas en dos ventanas: el sol entra por la de la pared
// izquierda y raya el suelo y la mesa.
import '../piezas/fbi-telefono.js';
import '../piezas/fbi-escudo.js';
import '../piezas/fbi-persiana.js';
import '../piezas/fbi-perchero.js';
import '../piezas/fbi-hucha.js';
import '../piezas/fbi-rayas.js';
import '../piezas/fbi-sobremesa.js';

const MESA_Y = 0.78;

export default {
  luz: { base: 'interior_calido', sol: { az: -92, el: 13, fuerza: 2.4, color: [1, 0.78, 0.48] }, grado: { vineta: 0.3 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: 7, fondo: 6, alto: 3.2,
    pared: { tipo: 'tablones', color: '#8a5432', tablas: 6, metros: 1.3, junta: '#3a2014' },
    zocalo: { tipo: 'madera', color: '#4a2817' }, zocaloAlto: 0.95,
    suelo: { tipo: 'tablones', color: '#6a4129', tablas: 8, metros: 2, vertical: false, junta: '#2e1a10' },
    techo: '#d8c8a6',
    huecos: [
      { pared: 'fondo', x: 2.45, y: 0.95, ancho: 1.1, alto: 1.45 },
      { pared: 'izq', x: -0.6, y: 0.9, ancho: 1.5, alto: 1.6 },
    ],
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 40, semilla: 4 },
    { tipo: 'colinas', distancia: 300, alto: 40 },
  ],
  marcas: {
    agente: [0, 0, -0.45],
    hucha: [0.45, MESA_Y, 0.36],
    telefono: [-0.3, MESA_Y, 0.36],
    mesa: [0, MESA_Y, 0.2],
  },
  piezas: [
    // --- la mesa y lo que hay encima ---
    ['alfombra', { en: [0, 0.012, 0.5], ancho: 2.8, largo: 2.6, color: '#8e2234', borde: '#e3b33d', motivo: '#5e1424' }],
    ['escritorio', { id: 'mesa_fbi', en: [0, 0, 0.2], ancho: 1.9, fondo: 0.85, alto: MESA_Y, color: '#6b3a20', patas: '#2a1810' }],
    ['fbi_telefono', { id: 'telefono_fbi', en: [-0.3, MESA_Y, 0.36], gira: 12, escala: 1.15 }],
    ['fbi_hucha', { id: 'hucha', en: [0.45, MESA_Y, 0.36], gira: -25, tam: 0.42 }],
    ['lampara', { tipo: 'mesa', en: [-0.78, MESA_Y, -0.02], color: '#1f8a5a', fuerza: 1.8, alcance: 4 }],
    ['libros', { en: [0.8, MESA_Y, -0.02], n: 4, semilla: 3 }],
    ['fbi_faldon', { en: [-0.23, 0.1, 0.57] }],
    ['fbi_placa', { en: [0.15, MESA_Y, 0.52], gira: -4 }],
    ['fbi_expedientes', { en: [-0.68, MESA_Y, 0.32], gira: 10 }],
    ['fbi_expedientes', { en: [-0.62, MESA_Y + 0.1, 0.3], gira: -14, n: 2 }],
    ['fbi_taza', { en: [0.22, MESA_Y, 0.2] }],
    ['silla_oficina', { en: [0.05, 0, -1.15], color: '#7a2a1c', base: '#2a1810' }],
    ['fbi_rayas_sol', { en: [0, 0, 0] }],
    // --- pared del fondo ---
    ['fbi_escudo', { id: 'cartel_fbi', en: [-0.85, 2.3, -2.99], radio: 0.55 }],
    ['estandarte', { en: [1.15, 0, -2.75], mastil: true, escala: 0.68, color: '#2456c8', color2: '#f6f3ea', emblema: 'estrella' }],
    ['archivador', { en: [-2.95, 0, -2.68], color: '#7f8c78' }],
    ['archivador', { en: [-2.42, 0, -2.68], color: '#7f8c78', cajones: 3 }],
    ['cuadro', { en: [-2.7, 2.05, -2.99], tipo: 'mapa', ancho: 1.1, alto: 0.75, marco: '#3a2014' }],
    ['ventana', { en: [2.45, 0.95, -3.125], ancho: 1.1, alto: 1.45, cortinas: null }],
    ['fbi_persiana', { en: [2.45, 0.95, -2.99], ancho: 1.1, alto: 1.45, abre: 22 }],
    ['reloj_pared', { en: [2.45, 2.78, -2.99], radio: 0.2, hora: 9.5, anda: false }],
    ['maceta', { en: [3.05, 0, -2.6], alto: 1.2, semilla: 2 }],
    ['papelera', { en: [1.25, 0, -0.1], color: '#4a4f60' }],
    // --- pared izquierda: ventana con persiana y tablón de SE BUSCA ---
    ['ventana', { en: [-3.625, 0.9, -0.6], gira: 90, ancho: 1.5, alto: 1.6, cortinas: null }],
    ['fbi_persiana', { en: [-3.49, 0.9, -0.6], gira: 90, ancho: 1.5, alto: 1.6, abre: 24 }],
    ['cartel', { tipo: 'pared', en: [-3.48, 1.65, 1.15], gira: 90, texto: 'SE BUSCA', ancho: 0.5, altoCartel: 0.62, fondo: '#f3ead2', colorTexto: '#2a1a2e' }],
    ['cartel', { tipo: 'pared', en: [-3.48, 1.75, 1.85], gira: 90, texto: 'SE BUSCA', ancho: 0.5, altoCartel: 0.62, fondo: '#efe0bb', colorTexto: '#8e1c26' }],
    ['cuadro', { en: [-3.48, 1.7, -2.05], gira: 90, tipo: 'retrato', ancho: 0.6, alto: 0.8, marco: '#c9962f' }],
    // --- pared derecha ---
    ['estanteria', { en: [3.3, 0, -0.9], gira: -90, ancho: 1.2, alto: 2.1, color: '#5a3220', semilla: 4 }],
    ['fbi_perchero', { en: [2.85, 0, 0.7], gira: -20 }],
    ['caja_fuerte', { en: [3.0, 0, 1.7], gira: -70, ancho: 0.7, alto: 0.85, fondo: 0.6, color: '#4f5d78', oro: false }],
    ['cuadro', { en: [3.48, 1.75, 0.9], gira: -90, tipo: 'paisaje', ancho: 0.9, alto: 0.65, marco: '#c9962f', semilla: 3 }],
    ['lampara', { tipo: 'pie', en: [2.2, 0, -2.4], color: '#c9962f', fuerza: 1.4, alcance: 5 }],
    // --- techo y primer término ---
    ['lampara', { tipo: 'techo', en: [0, 3.2, 0.3], alto: 0.55, color: '#2f7d5b', fuerza: 1.3, alcance: 6 }],
    ['silla', { en: [-1.15, 0, 1.55], gira: 160, color: '#5a3220', cojin: '#8e2234' }],
    ['silla', { en: [1.2, 0, 1.6], gira: 200, color: '#5a3220', cojin: '#8e2234' }],
    ['maceta', { en: [-2.9, 0, 2.2], alto: 1.3, semilla: 5, tiesto: '#a85a3c' }],
  ],
  banco: {
    centro: [0, 0, -0.45],
    amplitud: 6,
    figurantes: [[0, 0, -0.45], [-2.0, 0, 1.0]],
    camaras: [
      { pos: [-0.9, 1.5, 2.95], mira: [0.1, 1.05, -1.4], focal: 22 },                                    // general
      { a: 'telefono_fbi', plano: 'detalle' },                                                           // plano 6 (inicio)
      { a: 'figurante1', plano: 'medio', lado: -6 },                                                     // plano 6 (ráfaga)
      { a: 'figurante1', plano: 'primer', lado: 8 },                                                     // plano 7
      { a: 'hucha', plano: 'detalle' },
      { pos: [2.6, 1.7, 2.9], mira: [-1.6, 0.5, -0.6], focal: 22 },   // sol desde el lado derecho                                                                  // plano 7 (p57)
    ],
  },
};
