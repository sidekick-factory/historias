// Oficina de cuentas por pagar de una tecnológica (Mountain View, 2014). Sala 10 × 8 × 3,4 m: pared del fondo en z = −4.
// Zona azul (escritorio A, a la izquierda) y zona morada (B, a la derecha); pizarra con la lista de comprobación en el
// centro del fondo; dos ventanas con ciudad; hueco libre delante para los personajes. Luces: interior_calido (base),
// noche (pantallas y flexos encendidos) y el paso de una a otra, que decide cada plano.
import '../piezas/sello_goma.js';
import '../piezas/oficina-mampara.js';
import '../piezas/oficina-dispensador.js';
import '../piezas/oficina-bandeja.js';
import '../piezas/oficina-taza.js';
import '../piezas/oficina-corcho.js';
import '../piezas/oficina-persiana.js';
import '../piezas/oficina-suelo.js';
import '../piezas/oficina-panel.js';
import '../piezas/oficina-colgante.js';
import '../piezas/oficina-factura.js';

const T = 0.75;          // altura del tablero
const SUELO = '#d9aa6e';
export default {
  luz: { base: 'interior_calido', sol: { az: 150, el: 32 }, grado: { exposicion: 1.08 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 10, fondo: 8, alto: 3.0, pared: '#f4e7c9', suelo: { tipo: 'tablones', color: SUELO }, techo: '#e6e9f2',
    zocalo: '#27407a', zocaloAlto: 0.18, sombra: true,
    huecos: [
      { pared: 'fondo', x: -3.7, y: 0.95, ancho: 2.0, alto: 1.55 },
      { pared: 'fondo', x: 3.7, y: 0.95, ancho: 2.0, alto: 1.55 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 400, alto: 60, base: -4, color: '#7d8fc0', bruma: 0.4 },
    { tipo: 'ciudad', distancia: 150, alto: 38, base: -2, luces: true, encendidas: 0.45, bruma: 0.2 },
    { tipo: 'ciudad', distancia: 60, alto: 20, base: -1, luces: true, encendidas: 0.5, semilla: 4 },
  ],
  marcas: {
    escritorioA: [-2.5, 0, -1.5], escritorioB: [2.5, 0, -1.5],
    accountant: [-2.2, 0, -0.5], clerk: [2.2, 0, -0.5],
    pizarra: [0, 0, -3.2], centro: [0, 0, 1],
  },
  piezas: [
    // suelo que continúa hacia la cámara
    ['oficina_suelo', { en: [0, 0, 4], ancho: 12, largo: 12, color: SUELO }],
    // alfombras de zona y pasillo
    ['alfombra', { en: [-2.5, 0.012, -1.0], ancho: 4.0, largo: 3.2, color: '#1c3f8f', borde: '#6fb6f2', motivo: '#2a58b8' }],
    ['alfombra', { en: [2.5, 0.012, -1.0], ancho: 4.0, largo: 3.2, color: '#5a2a8c', borde: '#e0a8f0', motivo: '#7a3fb8' }],
    ['alfombra', { en: [0, 0.012, 1.3], ancho: 2.2, largo: 2.2, redonda: true, color: '#e9e2cf', borde: '#c9962f', motivo: '#d9c9a0' }],

    // fondo: cartel, pizarra, ventanas, cuadros
    ['cartel', { tipo: 'pared', en: [0, 2.62, -3.98], texto: 'CUENTAS POR PAGAR', ancho: 3.6, altoCartel: 0.42, fondo: '#1f3a6e', colorTexto: '#ffe9a8' }],
    ['pizarra', { en: [0, 0.75, -3.97], pie: false, ancho: 2.4, alto: 1.5, id: 'pizarra', marco: '#9aa3b2', texto: 'SEAL ✓\nLOGO ✓\nSIGNED ✓\nACCOUNT ?' }],
    ['ventana', { en: [-3.7, 0.95, -4.0], ancho: 2.0, alto: 1.55, cortinas: '#2a58b8' }],
    ['ventana', { en: [3.7, 0.95, -4.0], ancho: 2.0, alto: 1.55, cortinas: '#7a3fb8' }],
    ['oficina_persiana', { en: [-3.7, 2.5, -3.97], ancho: 1.9, caida: 0.35 }],
    ['oficina_persiana', { en: [3.7, 2.5, -3.97], ancho: 1.9, caida: 0.35 }],
    ['reloj_pared', { en: [1.95, 2.1, -3.99], radio: 0.24, anda: false, hora: 4.5 }],
    ['cuadro', { en: [-1.95, 1.9, -3.99], ancho: 0.8, alto: 0.6, tipo: 'abstracto', semilla: 4 }],
    ['oficina_corcho', { en: [-1.95, 0.75, -3.97], ancho: 0.9, alto: 0.7, semilla: 3 }],
    ['planta', { en: [-1.75, 0, -3.65], semilla: 3, alto: 1.4 }],
    ['archivador', { en: [2.05, 0, -3.7], color: '#f2c230', cajones: 3 }],

    // zona azul (A)
    ['oficina_mampara', { en: [-2.7, 0, -2.15], largo: 3.0, alto: 1.15, color: '#1d3f8c' }],
    ['oficina_mampara', { en: [-4.45, 0, -1.2], largo: 2.4, alto: 1.15, color: '#1d3f8c', gira: 90 }],
    ['escritorio', { en: [-2.5, 0, -1.5], ancho: 2.0, color: '#d9b98a', id: 'escritorio_a' }],
    ['ordenador', { en: [-2.85, T, -1.72], luz: true, torre: false, pantalla: 'texto', texto: 'FACTURA', acento: '#6fd0ff', fondo: '#10306a', colorLuz: '#8fc2ff', id: 'monitor_a' }],
    ['oficina_factura', { en: [-2.3, T + 0.004, -1.35], ancho: 0.42, gira: 7, id: 'contrato_lupa' }],
    ['sello_goma', { en: [-1.85, T + 0.004, -1.28], texto: 'PAGADO', id: 'sello' }],
    ['oficina_taza', { en: [-2.55, T, -1.78], color: '#ffd23f' }],
    ['lampara_flexo', { en: [-1.65, T, -1.78], color: '#e23b3b', luz: true }],
    ['oficina_bandeja', { en: [-3.3, T, -1.55], gira: -10 }],
    ['silla_oficina', { en: [-3.95, 0, -0.5], gira: 35, color: '#3a6fd8' }],
    ['papelera', { en: [-3.6, 0, -2.6], semilla: 2 }],
    ['planta', { en: [-4.3, 0, -3.4], semilla: 5, alto: 1.5 }],
    ['archivador', { en: [-4.55, 0, -3.65], color: '#9aa3b2' }],
    ['estanteria', { en: [-4.82, 0, -2.6], gira: 90, ancho: 1.1, alto: 1.9, semilla: 3 }],

    // zona morada (B)
    ['oficina_mampara', { en: [2.7, 0, -2.15], largo: 3.0, alto: 1.15, color: '#c9aef0' }],
    ['oficina_mampara', { en: [4.45, 0, -1.2], largo: 2.4, alto: 1.15, color: '#c9aef0', gira: -90 }],
    ['escritorio', { en: [2.5, 0, -1.5], ancho: 2.0, color: '#c79a66', id: 'escritorio_b' }],
    ['ordenador', { en: [3.0, T, -1.72], luz: true, torre: false, pantalla: 'texto', texto: 'FACTURA', acento: '#f0a8ff', fondo: '#3a1670', colorLuz: '#d9a8ff', id: 'monitor_b' }],
    ['oficina_factura', { en: [2.2, T + 0.004, -1.32], ancho: 0.38, gira: -9 }],
    ['oficina_taza', { en: [2.65, T, -1.8], color: '#ff8fb1' }],
    ['lampara_flexo', { en: [1.75, T, -1.78], color: '#8e44ad', luz: true }],
    ['oficina_bandeja', { en: [3.3, T, -1.4], gira: 8 }],
    ['silla_oficina', { en: [3.95, 0, -0.5], gira: -35, color: '#7a3fb8' }],
    ['papelera', { en: [3.55, 0, -2.6], semilla: 4 }],
    ['oficina_dispensador', { en: [4.4, 0, -3.5] }],
    ['archivador', { en: [4.6, 0, -2.5], color: '#9aa3b2', gira: -90 }],
    ['cuadro', { en: [4.98, 1.8, -0.6], gira: -90, tipo: 'mapa', semilla: 2 }],

    // paredes laterales
    ['oficina_corcho', { en: [-4.98, 1.15, 0.9], gira: 90, ancho: 1.3, alto: 0.8, semilla: 7 }],
    ['cuadro', { en: [-4.98, 1.9, -0.4], gira: 90, tipo: 'retrato', semilla: 3 }],
    ['reloj_pared', { en: [4.98, 2.2, 1.0], gira: -90, radio: 0.22, anda: false, hora: 4.5 }],

    // techo
    ['oficina_panel', { en: [-2.5, 3.0, -1.2] }],
    ['oficina_panel', { en: [2.5, 3.0, -1.2] }],
    ['oficina_panel', { en: [-2.5, 3.0, 1.4] }],
    ['oficina_panel', { en: [2.5, 3.0, 1.4] }],
    ['oficina_panel', { en: [0, 3.0, -3.0] }],
    ['oficina_colgante', { en: [-3.6, 3.0, -1.0], ancho: 0.9, texto: 'PAGOS', fondo: '#1d3f8c', caida: 0.4 }],
    ['oficina_colgante', { en: [3.6, 3.0, -1.0], ancho: 0.9, texto: 'FACTURAS', fondo: '#6b2fa8', caida: 0.4 }],

    // primer término
    ['maceta', { en: [-4.1, 0, 2.6], semilla: 4, alto: 1.3 }],
    ['maceta', { en: [4.2, 0, 2.2], semilla: 6, alto: 1.2, tipo: 'cactus' }],
    ['caja', { en: [-3.3, 0, 2.9], tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [-3.0, 0.6, 2.9], tam: 0.42, tipo: 'carton', gira: 20 }],
    ['banco_calle', { en: [3.2, 0, 3.2], largo: 1.3, gira: 10 }],
  ],
  multitudes: {
    equipo: {
      tipo: 'grupo', en: [0, 0, -2.7], n: 4, zona: [3.0, 0.5], mira: 'der', accion: 'quieto', semilla: 5,
      base: { ropa: { color: '#d9a441' }, variantes: { colores: ['#d9a441', '#e8e3d6', '#4d9a8f', '#c95f6e'] } },
    },
  },
  banco: {
    centro: [0, 0.9, -1], amplitud: 9,
    figurantes: [[-2.2, 0, -0.5], [2.2, 0, -0.5]],
    camaras: [
      { a: [-2.3, 0.95, -0.9], plano: 'medio', lado: -8, foco: 'sello' },
      { a: [-2.2, 0.9, -0.5], plano: 'americano' },
      { pos: [0, 1.5, 5.0], mira: [0, 1.2, -1], focal: 24 },
      { a: 'pizarra', plano: 'medio', lado: 12 },
      { a: 'contrato_lupa', plano: 'detalle', lado: 30, altura: 55 },
    ],
  },
};
