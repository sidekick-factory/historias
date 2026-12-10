// Sótano de criptoanálisis de Pearl Harbor, 1942. Sala pequeña de ladrillo sin ventanas, una sola bombilla colgante,
// mapa enorme del Pacífico al fondo, tablón con el papelito «AF», mesa con radio y tubo neumático.
// Marcas: mesa [0,0,-1.5], mapa [0,2,-3.0] (el mapa real está centrado en x = -0.35, y = 1.8), cripto [0.6,0,0.6], tubo [2.1,0.9,-1.8] (la bandeja).
// ids: mapa, papel_af, bandeja, papel_agua (oculto), tubo_neumatico, capsula (parte), lampara, tira1..tira5 (ocultas), pizarra.
import '../piezas/sotano-tuberias.js';
import '../piezas/sotano-mapa-flechas.js';
import '../piezas/sotano-radio.js';
import '../piezas/sotano-tubo.js';
import '../piezas/sotano-papel.js';
import '../piezas/sotano-tira.js';
import '../piezas/sotano-corcho.js';

const H = 3.2;            // altura de la sala
const MESA_Y = 0.78;

export default {
  luz: {
    base: 'interior_calido',
    cielo: { arriba: '#120d1c', medio: '#120d1c', horizonte: '#1a1226', disco: '#120d1c', tamDisco: 0, halo: 0, estrellas: 0 },
    niebla: { color: '#120d1c', cerca: 40, lejos: 120 },
    ambiente: { cielo: [0.34, 0.3, 0.46], suelo: [0.2, 0.16, 0.32] },
    sol: { fuerza: 0.55 },
    grado: { vineta: 0.34, saturacion: 1.16, contraste: 1.1 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 7, fondo: 6, alto: H,
    pared: { tipo: 'ladrillo', color: '#c4573a', junta: '#4d2a2a', metros: 1.4 },
    suelo: { tipo: 'baldosa', color: '#d9c9a0', color2: '#3f7f86', junta: '#2a2d3a', n: 4, metros: 2 },
    techo: '#5a4a5e',
    zocalo: '#2e8a86', zocaloAlto: 0.62,
  },
  marcas: {
    mesa: [0, 0, -1.5],
    mapa: [0, 2, -3.0],
    cripto: [0.6, 0, 0.6],
    tubo: [2.1, 0.9, -1.8],
    midway_mapa: [-0.26, 2.11, -2.9],   // el atolón dibujado en el mapa (círculo rojo)
    papel_af: [1.72, 1.75, -2.94],
    lampara: [0.45, 2.05, 0.5],
    centro: [0, 0, 0],
  },
  piezas: [
    // --- pared del fondo: mapa, corcho con AF, archivadores, reloj ---
    ['cuadro', { id: 'mapa', en: [-0.35, 1.8, -2.99], ancho: 3, alto: 2.2, tipo: 'mapa', marco: '#6b4226' }],
    ['sotano_mapa_flechas', { en: [-0.35, 1.8, -2.91] }],
    ['sotano_corcho', { id: 'corcho', en: [1.72, 1.75, -3.0], ancho: 1.0, alto: 0.9 }],
    ['cartel', { id: 'papel_af', tipo: 'pared', texto: 'AF', ancho: 0.74, altoCartel: 0.56, fondo: '#fff3c4', colorTexto: '#d3142a', en: [1.72, 1.75, -2.94] }],
    ['archivador', { en: [-3.05, 0, -2.74], color: '#7aa3d1' }],
    ['archivador', { en: [-2.57, 0, -2.74], color: '#8fb86a' }],
    ['archivador', { en: [-2.09, 0, -2.74], color: '#d1a24a', cajones: 4 }],
    ['reloj_pared', { en: [-2.6, 2.35, -2.99], radio: 0.3 }],
    ['caja_fuerte', { en: [2.3, 0, -2.5], color: '#5b6c88', abierta: 0, oro: false }],
    ['libros', { en: [-2.57, 1.32, -2.74], n: 4, semilla: 3 }],
    ['sotano_papel', { en: [-3.05, 1.325, -2.74], tumbado: true, ancho: 0.3, alto: 0.22, lineas: [] }],

    // --- techo: tuberías y la bombilla ---
    ['sotano_tuberias', { en: [0, H, -2.65], largo: 7, baja: 0, tubos: [[0, -0.11, 0.08, '#8fa3b5'], [0.24, -0.09, 0.055, '#d2823a'], [-0.2, -0.09, 0.05, '#d23a32'], [0.12, -0.22, 0.045, '#6f8f9e']] }],
    ['sotano_tuberias', { en: [-3.3, H, -0.4], gira: 90, largo: 6, baja: 1 }],
    ['sotano_tuberias', { en: [0.3, H, -0.9], largo: 6, baja: 0, tubos: [[0, -0.16, 0.07, '#d2823a'], [0.2, -0.12, 0.05, '#8fa3b5']] }],
    ['lampara', { id: 'lampara', tipo: 'techo', en: [0.45, H, 0.5], alto: 1.1, color: '#1f8a5e', fuerza: 3.4, alcance: 11 }],

    // --- la mesa de la radio y el tubo neumático ---
    ['mesa', { id: 'mesa', en: [0, 0, -1.5], largo: 4.7, ancho: 0.9, color: '#9a6a38' }],
    ['sotano_radio', { id: 'radio', en: [-0.55, MESA_Y, -1.55] }],
    ['libros', { en: [-1.85, MESA_Y, -1.35], n: 5, semilla: 2 }],
    ['jarra', { en: [0.95, MESA_Y, -1.3], tipo: 'jarra', color: '#e8e0c8' }],
    ['sotano_papel', { en: [1.2, MESA_Y + 0.01, -1.65], tumbado: true, gira: 20, ancho: 0.3, alto: 0.22, lineas: [] }],
    ['sotano_papel', { en: [0.6, MESA_Y + 0.01, -1.3], tumbado: true, gira: -12, ancho: 0.3, alto: 0.22, lineas: ['K D X F', 'Q Z B A'] }],
    ['sotano_tubo', { id: 'tubo_neumatico', en: [2.1, H, -1.8], alto: H - 1.25, radio: 0.055 }],
    ['sotano_bandeja', { id: 'bandeja', en: [2.1, MESA_Y, -1.8], ancho: 0.44, fondo: 0.34 }],
    ['sotano_papel', { id: 'papel_agua', en: [2.1, 1.045, -1.9], gira: [-20, 0, 0], ancho: 0.34, alto: 0.26, lineas: ['AF IS', 'SHORT OF', 'WATER'], sello: 'URGENT' }],
    ['silla_oficina', { en: [-1.35, 0, -0.65], gira: 155, color: '#d07a2a' }],

    // --- pizarra con tiras ---
    ['pizarra', { id: 'pizarra', en: [-2.55, 0, -0.35], ancho: 1.4, alto: 1.0, pie: true, marco: '#8a94a8' }],
    ['sotano_tira', { en: [-2.95, 1.7, -0.32], gira: [0, 0, 3], semilla: 1 }],
    ['sotano_tira', { en: [-2.2, 1.7, -0.32], gira: [0, 0, -4], semilla: 2 }],
    ['sotano_tira', { en: [-2.98, 1.52, -0.32], gira: [0, 0, -2], semilla: 3 }],
    ['sotano_tira', { en: [-2.3, 1.45, -0.32], gira: [0, 0, 5], semilla: 4 }],
    ['sotano_tira', { en: [-2.85, 1.3, -0.32], gira: [0, 0, 2], semilla: 5 }],
    ['sotano_tira', { en: [-2.2, 1.2, -0.32], gira: [0, 0, -3], semilla: 6 }],
    ['sotano_tira', { en: [-2.78, 1.1, -0.32], gira: [0, 0, 6], semilla: 7 }],

    // --- paredes laterales ---
    ['estanteria', { en: [3.3, 0, -0.4], gira: -90, ancho: 1.2, alto: 2.0, semilla: 4 }],
    ['archivador', { en: [3.2, 0, 1.15], gira: -90, color: '#c75a4a' }],
    ['archivador', { en: [3.2, 0, 1.7], gira: -90, color: '#7aa3d1' }],
    ['cartel', { tipo: 'pared', texto: 'TOP SECRET', ancho: 1.0, altoCartel: 0.34, fondo: '#d11f2a', colorTexto: '#fff3d0', en: [3.48, 1.95, 0.55], gira: -90 }],
    ['estante', { en: [-3.48, 1.75, 0.9], gira: 90, ancho: 1.3, lleno: true, semilla: 3 }],
    ['cartel', { tipo: 'pared', texto: 'SILENCE', ancho: 0.9, altoCartel: 0.3, fondo: '#2468d8', colorTexto: '#fff3d0', en: [-3.48, 2.25, -1.2], gira: 90 }],
    ['papelera', { en: [3.0, 0, -1.1], papeles: 6, color: '#7a6ad0' }],
    ['cubo', { en: [2.75, 0, -0.55], agua: '#4a9fe0' }],

    // --- suelo y primer término ---
    ['alfombra', { en: [0.35, 0.012, 0.4], ancho: 2.8, largo: 3.0, color: '#2a7f8f', borde: '#e0a43a', motivo: '#1b5a68' }],
    ['caja', { en: [3.0, 0, 2.2], tam: 0.8, tipo: 'madera' }],
    ['caja', { en: [3.05, 0.8, 2.2], tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [-3.0, 0, 2.1], tam: [0.7, 0.55, 0.6], tipo: 'carton' }],
    ['taburete', { en: [-1.9, 0, 1.3], color: '#8a5a2c' }],
    ['sotano_papel', { en: [-0.6, 0.03, 1.1], tumbado: true, gira: 33, ancho: 0.3, alto: 0.22, lineas: [] }],
    ['sotano_papel', { en: [1.7, 0.03, 0.9], tumbado: true, gira: -50, ancho: 0.3, alto: 0.22, lineas: ['M F K A'] }],
    ['sotano_papel', { en: [0.2, 0.03, 1.8], tumbado: true, gira: 100, ancho: 0.3, alto: 0.22, lineas: [] }],
    ['sotano_papel', { en: [-1.4, 0.03, 0.3], tumbado: true, gira: -20, ancho: 0.3, alto: 0.22, lineas: ['Z Q D'] }],
    ['sotano_papel', { en: [1.15, 0.03, -0.1], tumbado: true, gira: 70, ancho: 0.3, alto: 0.22, lineas: [] }],
    ['sotano_papel', { en: [2.2, 0.03, 1.6], tumbado: true, gira: 10, ancho: 0.3, alto: 0.22, lineas: [] }],
    ['sotano_papel', { en: [-2.1, 0.03, 0.4], tumbado: true, gira: -75, ancho: 0.3, alto: 0.22, lineas: ['X B N'] }],
    ['sotano_tira', { en: [1.0, 0.03, 0.3], gira: [-90, 30, 0], semilla: 11 }],
    ['sotano_tira', { en: [-0.2, 0.03, 0.7], gira: [-90, -40, 0], semilla: 12 }],

    // --- papelitos que un plano puede soltar (ocultos por defecto) ---
    ['sotano_tira', { id: 'tira1', en: [0.8, 1.6, 0.9], semilla: 21 }],
    ['sotano_tira', { id: 'tira2', en: [0.5, 1.6, 0.9], semilla: 22 }],
    ['sotano_tira', { id: 'tira3', en: [0.7, 1.6, 0.9], semilla: 23 }],
    ['sotano_tira', { id: 'tira4', en: [0.4, 1.6, 0.9], semilla: 24 }],
    ['sotano_tira', { id: 'tira5', en: [0.6, 1.6, 0.9], semilla: 25 }],
  ],
  montar(plato) {
    for (const id of ['papel_agua', 'tira1', 'tira2', 'tira3', 'tira4', 'tira5']) if (plato.piezas[id]) plato.piezas[id].visible = false;
  },
  banco: {
    centro: [0, 1.4, -0.6], amplitud: 7,
    figurantes: [[0.6, 0, 0.6], [-1.3, 0, 1.0]],
    camaras: [
      { a: 'mapa', plano: 'general', lado: -10 },                                   // plano 3 (final)
      { a: 'mapa', alto: 3.4, lado: -10 },                                          // plano 3 (principio)
      { a: 'figurante1', plano: 'medio', lado: 0 },                                 // plano 4
      { a: 'papel_af', plano: 'detalle', lado: 0 },                                 // plano 4 (ráfaga)
      { a: 'figurante1', plano: 'primer', lado: 12 },                               // plano 5
      { a: 'figurante1', plano: 'americano', lado: 8 },                             // plano 9
      { a: 'figurante1', plano: 'primer', lado: -10, desplaza: [0, -0.2] },         // plano 12
      { a: 'bandeja', plano: 'medio', lado: 0 },                                    // plano 19 (medio)
    ],
  },
};
