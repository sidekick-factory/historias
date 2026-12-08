// Sala del rastreo de la compañía de teléfonos (planos 14 y 22). Sala 10 × 7 m: fondo en z = −3,5.
// Mapa luminoso del mundo al fondo a la derecha (con la traza: piezas.mapa.userData.hasta(k)), panel de clavijas al fondo a la
// izquierda con el reloj encima, cartel TRACE ROOM, mesa central con la terminal frente a las marcas de los dos personajes.
import '../piezas/centralita-mapa.js';
import '../piezas/centralita-panel.js';
import '../piezas/centralita-terminal.js';
import '../piezas/centralita-telefono.js';
import '../piezas/centralita-cables.js';

const F = -3.49;
export default {
  luz: 'interior_frio',
  sala: {
    ancho: 10, fondo: 7, alto: 5.0,
    pared: '#4f7fd6', suelo: { tipo: 'baldosa', color: '#e2c79a' }, techo: '#dfe3ee',
    zocalo: '#1d2d66', zocaloAlto: 0.18,
  },
  suelo: { textura: { tipo: 'baldosa', color: '#e2c79a' }, y: -0.03 },
  marcas: {
    tec1: [-1.6, 0, 1.0], tec2: [1.2, 0, 1.4],
    panel_ini: [-4.3, 0, -2.4], panel_fin: [-1.9, 0, -2.4],
    mapa: [1.3, 1.9, F],
    terminal: [-0.2, 0.75, 0.15], hannover: [1.4, 2.46, -3.39],
    centro: [0, 0, -0.8],
  },
  piezas: [
    // ---- pared del fondo ----
    ['centralita_mapa', { en: [1.3, 1.95, F], id: 'mapa', k: 0.3 }],
    ['centralita_panel', { en: [-3.1, 0, F], id: 'panel' }],
    ['reloj_pared', { en: [-3.1, 2.98, F], id: 'reloj_central', radio: 0.36, anda: true, color: '#fff9ea', marco: '#e0262f' }],
    ['cartel', { tipo: 'pared', en: [1.3, 3.4, F], texto: 'TRACE ROOM', ancho: 1.9, altoCartel: 0.3, fondo: '#d6283a', colorTexto: '#fff6dc', id: 'cartel_trace' }],
    ['monitor_pared', { en: [-1.3, 0.85, F], ancho: 1.1, alto: 0.8, pantalla: 'tabla', fondo: '#10285a', acento: '#5cf2c2', color: '#c42a3a' }],
    // relojes del mundo, arriba
    ['reloj_pared', { en: [-0.5, 4.2, F], radio: 0.3, hora: 3.2, anda: true, marco: '#ffc531' }],
    ['reloj_pared', { en: [0.8, 4.2, F], radio: 0.3, hora: 6.4, anda: true, marco: '#ffc531' }],
    ['reloj_pared', { en: [2.1, 4.2, F], radio: 0.3, hora: 12.2, anda: true, marco: '#ff4d5e' }],
    ['reloj_pared', { en: [3.4, 4.2, F], radio: 0.3, hora: 8.9, anda: true, marco: '#ffc531' }],
    ['cartel', { tipo: 'pared', en: [-0.5, 3.78, F], texto: 'BERKELEY', ancho: 0.62, altoCartel: 0.13, fondo: '#14305f', colorTexto: '#ffd21f' }],
    ['cartel', { tipo: 'pared', en: [0.8, 3.78, F], texto: 'NEW YORK', ancho: 0.62, altoCartel: 0.13, fondo: '#14305f', colorTexto: '#ffd21f' }],
    ['cartel', { tipo: 'pared', en: [2.1, 3.78, F], texto: 'HANNOVER', ancho: 0.62, altoCartel: 0.13, fondo: '#d6283a', colorTexto: '#fff6dc' }],
    ['cartel', { tipo: 'pared', en: [3.4, 3.78, F], texto: 'TOKYO', ancho: 0.62, altoCartel: 0.13, fondo: '#14305f', colorTexto: '#ffd21f' }],
    ['banderines', { en: [-4.0, 4.98, F + 0.1], largo: 4.2, caida: 0.35 }],
    ['banderines', { en: [0.6, 4.98, F + 0.1], largo: 4.4, caida: 0.35 }],
    ['archivador', { en: [4.35, 0, -3.1], color: '#ff9d2e' }],
    ['archivador', { en: [4.35, 0, -2.4], color: '#35b9a8' }],
    ['archivador', { en: [4.35, 0, -1.7], color: '#ff9d2e' }],
    ['estante', { en: [4.35, 1.75, F], ancho: 1.2, lleno: true, semilla: 3 }],
    ['cuadro', { en: [3.85, 2.55, F], tipo: 'mapa', ancho: 0.7, alto: 0.55, marco: '#ffc531' }],
    // ---- pared izquierda ----
    ['monitor_pared', { en: [-4.96, 0.95, -0.5], gira: 90, pantalla: 'tabla', fondo: '#0c2a52', acento: '#5cf2c2', luz: false }],
    ['estanteria', { en: [-4.8, 0, 1.6], gira: 90, ancho: 1.2, alto: 2.0, semilla: 4 }],
    ['planta', { en: [-4.5, 0, -2.9], semilla: 2, alto: 1.5 }],
    ['cuadro', { en: [-4.97, 2.3, -2.0], gira: 90, tipo: 'retrato', ancho: 0.8, alto: 0.9, marco: '#ff7ab8' }],
    // ---- pared derecha ----
    ['pizarra', { en: [4.97, 1.0, 0.2], gira: -90, pie: false, ancho: 1.6, alto: 1.1, texto: 'TYMNET >> BREMEN?', marco: '#ffc531' }],
    ['planta', { en: [4.4, 0, 2.7], semilla: 3 }],
    ['caja', { en: [4.5, 0, 1.3], tam: [0.6, 0.5, 0.5], tipo: 'carton' }],
    // ---- luces del techo ----
    ['lampara', { tipo: 'techo', en: [-3.2, 5.0, -0.2], alto: 0.9, color: '#f2f4fa', fuerza: 1.1, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [3.6, 5.0, -0.2], alto: 0.9, color: '#f2f4fa', fuerza: 1.1, alcance: 7 }],
    // ---- mesa central con la terminal (frente a las marcas de los personajes) ----
    ['alfombra', { en: [-0.2, 0.012, 0.9], ancho: 4.6, largo: 3.6, color: '#1c7a8f', borde: '#ffc531', motivo: '#145a6c' }],
    ['mesa_simple', { en: [-0.2, 0, 0.15], ancho: 2.4, fondo: 0.85, color: '#a8723e' }],
    ['centralita_terminal', { en: [-0.2, 0.75, 0.12], id: 'terminal', texto: 'TRACE:\nLINE 7 >>\nBREMEN?', luz: true, fuerza: 0.9 }],
    ['centralita_telefono', { en: [0.65, 0.75, 0.1] }],
    ['libros', { en: [-1.0, 0.75, 0.22], n: 3, semilla: 5, escala: 0.8 }],
    ['silla_oficina', { en: [-0.2, 0, -0.75], color: '#e0262f', gira: 180 }],
    // ---- mesas laterales de técnicos ----
    ['mesa_simple', { en: [-3.5, 0, 1.6], color: '#a8723e' }],
    ['centralita_terminal', { en: [-3.5, 0.75, 1.55], texto: 'LINE 3\nOPEN\n...', color: '#d9ecff', luz: false }],
    ['silla_oficina', { en: [-3.5, 0, 2.3], color: '#2a57c9' }],
    ['mesa_simple', { en: [3.4, 0, 1.4], color: '#a8723e' }],
    ['centralita_terminal', { en: [3.35, 0.75, 1.35], texto: 'LINE 7\nHOLDING\n...', color: '#ffe3c4', luz: false }],
    ['silla_oficina', { en: [3.4, 0, 2.1], color: '#2a57c9' }],
    ['lampara_flexo', { en: [3.9, 0.75, 1.45], color: '#ffc531', luz: false }],
    ['papelera', { en: [-2.4, 0, 2.1] }],
    ['papelera', { en: [2.3, 0, 2.0], color: '#e0262f' }],
    ['regleta', { en: [-1.0, 0.012, 0.9] }],
    // ---- primer término ----
    ['planta', { en: [-1.9, 0, 3.3], semilla: 6, alto: 1.5 }],
    ['caja', { en: [1.6, 0, 3.2], tam: [0.7, 0.55, 0.55], tipo: 'carton' }],
    ['caja', { en: [1.65, 0.55, 3.2], tam: [0.5, 0.4, 0.45], tipo: 'madera' }],
    ['papelera', { en: [-0.6, 0, 3.4], color: '#ffc531' }],
    ['centralita_cables', { en: [0, 0, 0], desde: [-2.0, 3.2], hasta: [1.8, 2.7], curva: -0.5, colores: ['#ffd21f', '#ff3b4e', '#35d0ff', '#1d1d28'] }],
    // ---- cables por el suelo: del panel a la mesa central y a las laterales ----
    ['centralita_cables', { en: [0, 0, 0], desde: [-3.1, -2.6], hasta: [-0.8, 0.1], curva: 0.7 }],
    ['centralita_cables', { en: [0, 0, 0], desde: [-2.6, -2.7], hasta: [-3.4, 1.4], curva: -0.6, colores: ['#ff9d2e', '#7dff5c', '#1d1d28'] }],
  ],
  banco: {
    centro: [0, 0, -1], amplitud: 10,
    figurantes: [[-1.6, 0, 1.0], [1.2, 0, 1.4]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: -6 },
      { a: 'mapa', plano: 'medio' },
      { a: 'mapa', plano: 'medio', alto: 3.6, desplaza: [0, 0] },
      { pos: [0.4, 1.9, 7.4], mira: [0.4, 1.5, -3.4], focal: 24 },
    ],
  },
};
