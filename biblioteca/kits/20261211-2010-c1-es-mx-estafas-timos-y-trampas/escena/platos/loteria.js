// La oficina de soporte de una gran empresa tecnológica de California (2019): blanca, luminosa y minimalista. Sin logos.
// Marcas: clerk (donde está el empleado), mostrador, palanca (donde se para a tirar de ella; la palanca está en x = 2,9).
// ids: estado (monitor con partes ok / alarma), mostrador, palanca (partes palanca y baliza), formularios, campanilla.
import '../piezas/apple-estado.js';
import '../piezas/apple-palanca.js';
import '../piezas/apple-mostrador.js';
import '../piezas/apple-formularios.js';
import '../piezas/apple-cola.js';
import '../piezas/apple-listones.js';
import '../piezas/apple-puesto.js';
import '../piezas/apple-techo.js';

export default {
  luz: { base: 'dia', sol: { az: 48, el: 44 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: 12, fondo: 8, alto: 4.4,
    pared: '#f5f7fb', pared_izq: '#eef4fb', pared_der: '#f7f4ee',
    suelo: { tipo: 'tablones', color: '#e6cfa6' },
    zocalo: '#d6dde9', zocaloAlto: 0.12, sombra: false, techo: '#c9d1e0',
    huecos: [
      { pared: 'fondo', x: -3.6, y: 0.7, ancho: 2.6, alto: 2.5 },
      { pared: 'fondo', x: 4.2, y: 0.7, ancho: 2.0, alto: 2.5 },
      { pared: 'izq', x: -0.8, y: 0.7, ancho: 3.2, alto: 2.5 },
      { pared: 'der', x: -1.0, y: 0.7, ancho: 3.0, alto: 2.5 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 160, alto: 40, base: -2, color: '#6fb06a', color2: '#8fcf86' },
    { tipo: 'ciudad', distancia: 260, alto: 18, base: -1, bruma: 0.5 },
  ],
  marcas: {
    clerk: [0, 0, -0.6],
    mostrador: [0, 0, -1.2],
    palanca: [2.2, 0, -1],
    estado: [1.1, 1.9, -3.9],
    centro: [0, 0, -1],
  },
  piezas: [
    ['apple_techo', { en: [0, 0, 0], id: 'techo' }],
    // --- pared del fondo ---
    ['apple_listones', { en: [0, 0, -3.99], ancho: 3.8, alto: 1.95, id: 'respaldo' }],
    ['apple_estado', { en: [1.1, 2.12, -3.99], ancho: 2.6, id: 'estado' }],
    ['cartel', { tipo: 'pared', texto: 'JUEGO CERRADO', ancho: 2.6, altoCartel: 0.72, fondo: '#2a5bd6', colorTexto: '#ffffff', en: [-3.6, 3.78, -3.97], id: 'cartel_support' }],
    ['ventana', { en: [-3.6, 0.7, -4.0], ancho: 2.6, alto: 2.5, cruz: false }],
    ['ventana', { en: [4.2, 0.7, -4.0], ancho: 2.0, alto: 2.5, cruz: false }],
    ['cuadro', { en: [-1.9, 2.55, -3.97], ancho: 0.9, alto: 1.1, tipo: 'abstracto', marco: '#ffffff', semilla: 4 }],
    ['cuadro', { en: [-0.9, 2.45, -3.97], ancho: 0.7, alto: 0.7, tipo: 'abstracto', marco: '#ffffff', semilla: 9 }],
    ['maceta', { en: [-2.2, 0, -3.5], alto: 1.8, tiesto: '#f4f5f9', semilla: 3 }],
    ['maceta', { en: [2.65, 0, -3.5], alto: 1.5, tiesto: '#27a79e', semilla: 6 }],
    ['archivador', { en: [5.3, 0, -3.6], color: '#d8dde8' }],
    ['archivador', { en: [5.9, 0, -3.6], color: '#d8dde8' }],

    // --- mostrador (donde actúa el Clerk) ---
    ['apple_mostrador', { en: [0, 0, -1.2], largo: 3.8, id: 'mostrador' }],
    ['ordenador', { en: [-1.55, 1.05, -1.3], pantalla: 'escritorio', torre: false, ancho: 0.62 }],
    ['ordenador', { en: [1.4, 1.05, -1.3], pantalla: 'escritorio', torre: false, ancho: 0.62, luz: true, id: 'ordenador_mostrador' }],
    ['apple_formularios', { en: [-0.5, 1.05, -1.2], n: 30, semilla: 3, escala: 1.15, id: 'formularios' }],
    ['apple_formularios', { en: [0.62, 1.05, -1.22], n: 12, semilla: 8, gira: 20 }],
    ['lampara', { tipo: 'techo', alto: 1.5, color: '#ffffff', luz: false, en: [-2.4, 4.34, -1.4] }],
    ['lampara', { tipo: 'techo', alto: 1.9, color: '#27a79e', luz: false, en: [-3.8, 4.34, 1.0] }],
    ['lampara', { tipo: 'techo', alto: 1.7, color: '#f2c230', luz: false, en: [3.7, 4.34, 1.4] }],

    // --- la palanca ---
    ['apple_palanca', { en: [2.75, 0, -1.58], id: 'palanca' }],
    ['alfombra', { en: [2.4, 0.015, -0.55], ancho: 1.6, largo: 1.6, color: '#27a79e', borde: '#ffffff', motivo: '#1d8f87', id: 'alfombra_palanca' }],

    // --- puestos de trabajo ---
    ['apple_puesto', { en: [-3.6, 0, -2.5], gira: 40, silla: '#27a79e', luz: true }],
    ['apple_puesto', { en: [-4.1, 0, 0.2], gira: 52, silla: '#f2c230', lado: -1 }],
    ['apple_puesto', { en: [-4.4, 0, 2.6], gira: 60, silla: '#e04a7a' }],
    ['apple_puesto', { en: [4.6, 0, -1.4], gira: -52, silla: '#2a5bd6', lado: -1, luz: true }],
    ['apple_puesto', { en: [4.7, 0, 1.2], gira: -58, silla: '#f2c230' }],
    ['apple_puesto', { en: [4.5, 0, 3.4], gira: -62, silla: '#27a79e', lado: -1 }],

    // --- sala de espera y cola ---
    ['alfombra', { en: [-1.9, 0.015, 2.4], ancho: 2.8, largo: 2.2, color: '#f0f2f7', borde: '#27a79e', motivo: '#bfe9e5' }],
    ['sofa', { en: [-1.9, 0, 1.6], ancho: 2, color: '#2a5bd6', cojines: 3, patas: '#e6cfa6' }],
    ['mesa_simple', { en: [-1.9, 0, 2.9], redonda: true, ancho: 0.8, fondo: 0.8, alto: 0.4, color: '#ecc995' }],
    ['libros', { en: [-1.9, 0.42, 2.9], n: 4, semilla: 2 }],
    ['apple_cola', { en: [1.3, 0, 2.6], largo: 2.4, n: 4, cinta: '#27a79e' }],
    ['maceta', { en: [-3.3, 0, 3.6], alto: 1.6, tiesto: '#f2c230', semilla: 5 }],
    ['maceta', { en: [3.4, 0, 3.8], alto: 1.4, tiesto: '#f4f5f9', semilla: 7 }],
    ['planta', { en: [-5.3, 0, -1.4], alto: 1.5, maceta: '#e0b074', semilla: 2 }],
    ['planta', { en: [5.4, 0, 0.0], alto: 1.4, maceta: '#27a79e', semilla: 8 }],
    ['pizarra', { en: [-5.97, 1.2, -2.2], gira: 90, pie: false, ancho: 1.6, alto: 0.9, texto: 'VENTAS ↓', marco: '#ffffff' }],
    ['reloj_pared', { en: [5.97, 2.7, 1.2], gira: -90, radio: 0.38, color: '#ffffff' }],
    ['papelera', { en: [-3.5, 0, -1.6], color: '#2a5bd6' }],
    ['alfombra', { en: [0.2, 0.015, 2.4], ancho: 1.5, largo: 4.6, color: '#e9eef6', borde: '#27a79e', motivo: '#bfe9e5' }],
    ['arbol', { en: [-3.4, 0, -6.8], tipo: 'palmera', alto: 5.5, semilla: 2 }],
    ['arbol', { en: [4.3, 0, -6.2], tipo: 'palmera', alto: 4.8, semilla: 5 }],
    ['colina', { en: [-6, 0, -16], radio: 10, alto: 3.2 }],
    ['colina', { en: [8, 0, -18], radio: 11, alto: 2.6, color: '#68ab45' }],
    ['arbusto', { en: [-1.6, 0, -6.5], alto: 1.2, flores: '#ff8fb0' }],
    ['arbusto', { en: [1.0, 0, -6.0], alto: 1.0 }],
    ['impresora', { en: [3.9, 0, -3.6] }],
  ],
  banco: {
    centro: [0, 1.5, -1.2],
    amplitud: 8,
    figurantes: [[2.3, 0, -0.85], [-5.2, 0, -0.9]],
    camaras: [
      // plano 20 (acto5): el Funcionario tira de la palanca; monitor `estado` arriba a la izquierda
      { pos: [1.8, 1.6, 3.0], mira: [1.8, 1.45, -2.0], focal: 28 },
      // plano 20, tras `cerró`: el cartel «JUEGO CERRADO»
      { pos: [-3.4, 2.6, 2.4], mira: [-3.3, 3.3, -4.0], focal: 28 },
      // plano 21: el Funcionario se encoge de hombros junto a la pizarra «VENTAS ↓»
      { pos: [-1.8, 1.45, -0.3], mira: [-5.7, 1.3, -1.6], focal: 28 },
      // plano 21, p173: más cerca de la pizarra
      { pos: [-2.7, 1.45, -0.3], mira: [-5.7, 1.3, -1.6], focal: 28 },
    ],
  },
};
