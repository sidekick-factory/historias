// Tienda de ropa usada, Berlín 1906. Interior pequeño, cálido y abarrotado de ropa. Plano 5.
import '../piezas/tienda-perchero.js';
import '../piezas/tienda-estanteria.js';
import '../piezas/tienda-maniqui.js';
import '../piezas/tienda-pila.js';
import '../piezas/tienda-viga.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 7, fondo: 6, alto: 3,
    pared: { tipo: 'tablones', color: '#9a5a34' },
    pared_fondo: { tipo: 'tablones', color: '#7a3f5c' },
    suelo: { tipo: 'tablones', color: '#d1a367' },
    techo: '#7a4a34',
    zocalo: '#3d2a24', zocaloAlto: 0.18,
  },
  suelo: false,
  marcas: {
    centro: [0, 0, -0.8],
    zapa: [0, 0, 0.2],
    tendero: [-1.8, 0, -1.2],
    espejo: [2.4, 1.1, -2.9],
    mostrador: [-2, 0, -2],
  },
  piezas: [
    // --- fondo: pared de atrás ---
    ['tienda_estanteria', { en: [-2.5, 0, -2.99], ancho: 1.9, semilla: 3, id: 'estanteria1' }],
    ['tienda_perchero', { en: [0.05, 0, -2.5], largo: 2.2, accesorios: 'der', semilla: 2, id: 'perchero' }],
    ['tienda_maniqui', { en: [1.5, 0, -2.4], id: 'maniqui' }],
    ['espejo', { en: 'espejo', escala: 1.4, id: 'espejo' }],
    ['cartel', { en: [0.05, 2.55, -2.98], tipo: 'pared', texto: 'SEGUNDA MANO', ancho: 2.4, altoCartel: 0.5, fondo: '#b8202c', colorTexto: '#ffe9a8', id: 'cartel' }],
    ['reloj_pared', { en: [-1.3, 2.5, -2.97], radio: 0.24, hora: 4.17, anda: false }],
    ['cuadro', { en: [1.55, 2.4, -2.97], ancho: 0.7, alto: 0.55, tipo: 'retrato', semilla: 4 }],
    ['cuadro', { en: [2.65, 2.4, -2.97], ancho: 0.6, alto: 0.5, tipo: 'paisaje', semilla: 2 }],
    ['alfombra', { en: [2.4, 0.01, -2.0], ancho: 1.5, largo: 1.5, redonda: true, color: '#2a9d8f', borde: '#f2c230' }],
    // --- mostrador (izquierda) ---
    ['mostrador', { en: 'mostrador', largo: 1.8, alto: 1.0, mampara: false, color: '#6b3a1e', encimera: '#e8dcc0', id: 'mostrador' }],
    ['caja_registradora', { en: [-2.5, 1.0, -2.0], color: '#c8402f', texto: '1,50' }],
    ['tienda_pila', { en: [-1.5, 1.0, -2.0], n: 5, torres: 2, semilla: 7, escala: 0.8 }],
    ['lampara', { en: [-2.0, 1.0, -1.8], tipo: 'mesa', color: '#2f7d5b', luz: false }],
    // --- pared derecha: segundo perchero y probador ---
    ['tienda_perchero', { en: [3.44, 0, -0.2], gira: -90, largo: 2.6, accesorios: 'izq', semilla: 5, id: 'perchero2' }],
    ['cortina', { en: [3.47, 0, 2.15], gira: -90, ancho: 1.6, alto: 2.4, color: '#c0392b', barra: '#c9962f', id: 'probador' }],
    ['caja', { en: [3.0, 1.0, 2.95], tam: [0.3, 0.1, 0.3], tipo: 'carton' }],
    ['cuadro', { en: [3.46, 2.35, -0.6], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', semilla: 6 }],
    // --- pared izquierda ---
    ['tienda_estanteria', { en: [-3.49, 0, 0.5], gira: 90, ancho: 1.7, semilla: 8 }],
    ['tienda_estanteria', { en: [-3.49, 0, 2.3], gira: 90, ancho: 1.2, semilla: 11 }],
    ['cuadro', { en: [-3.46, 2.5, -1.2], gira: 90, ancho: 0.8, alto: 0.6, tipo: 'retrato', semilla: 9 }],
    // --- suelo y medio ---
    ['alfombra', { en: [0, 0.01, 0.5], ancho: 2.6, largo: 3.2, color: '#8f1f33', borde: '#e3b33d', motivo: '#c9553b' }],
    ['lampara', { en: [-0.9, 3.0, -1.5], tipo: 'techo', alto: 0.45, color: '#2f7d5b', luz: true, fuerza: 2.0, alcance: 9, id: 'lampara' }],
    ['lampara', { en: [-2.3, 3.0, -1.3], tipo: 'techo', alto: 0.6, color: '#d9622b', luz: true, fuerza: 1.4, alcance: 5 }],
    ['lampara', { en: [2.4, 3.0, -0.4], tipo: 'techo', alto: 0.5, color: '#e9a82c', luz: true, fuerza: 1.0, alcance: 5 }],
    // techo: vigas y banderines de oferta
    ['banderines', { en: [-1.9, 2.9, -0.9], largo: 3.2, n: 8, caida: 0.3 }],
    ['tienda_viga', { fila: { desde: [-3.0, 2.9, 0], hasta: [3.0, 2.9, 0], n: 5 } }],
    ['mesa_simple', { en: [1.5, 0, -0.9], ancho: 1.1, fondo: 0.7, mantel: '#e9a82c', color: '#6b3a1e' }],
    ['tienda_pila', { en: [1.25, 0.75, -0.9], n: 6, torres: 1, semilla: 4 }],
    ['tienda_pila', { en: [1.75, 0.75, -0.9], n: 4, torres: 1, semilla: 6 }],
    ['silla', { en: [2.2, 0, -0.6], gira: -50, color: '#a9372b' }],
    ['banco_madera', { en: [-1.3, 0, 1.8], largo: 1.6, color: '#8a5a2c' }],
    ['tienda_pila', { en: [-1.3, 0.45, 1.8], n: 5, torres: 2, semilla: 9 }],
    ['caja', { en: [-3.0, 0, 1.0], tam: [0.8, 0.5, 0.6], tipo: 'madera', gira: 8 }],
    ['caja', { en: [-3.0, 0.5, 1.0], tam: [0.6, 0.4, 0.5], tipo: 'madera', gira: -10 }],
    ['cofre', { en: [-2.6, 0, 3.0], gira: 20, color: '#6b3a1e' }],
    ['barril', { en: [-3.05, 0, -0.9], alto: 0.9, color: '#8a5a2c' }],
    ['maceta', { en: [3.0, 0, 1.0], alto: 1.0 }],
    ['saco', { en: [2.9, 0, 3.0], alto: 0.6, tumbado: true }],
    // primer término
    ['tienda_pila', { en: [1.0, 0, 1.8], n: 7, torres: 2, semilla: 12 }],
    ['tienda_pila', { en: [-0.5, 0, 2.3], n: 4, torres: 1, semilla: 15 }],
    ['taburete', { en: [0.3, 0, 2.6], color: '#a9372b' }],
    ['caja', { en: [1.7, 0, 1.0], tam: [0.6, 0.5, 0.5], tipo: 'madera', gira: 15 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, -0.8],
    amplitud: 6,
    figurantes: [[0, 0, 0.2], [-1.8, 0, -1.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 12, focal: 35 },
      { a: 'espejo', alto: 3.4, lado: 0, focal: 35 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 12, focal: 35 },
    ],
  },
};
