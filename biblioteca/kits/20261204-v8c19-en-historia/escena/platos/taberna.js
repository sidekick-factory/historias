// Plató «taberna» · taberna de Boston, 1806. Cálida (interior_calido). Planos 11, 12 y 13.
// Sala de 8 × 7 m: pared del fondo en z = -3,5, pared izquierda (con la puerta) en x = -4, la cámara mira desde +Z.
// Mostrador largo en z = -0,5 (tablero a 0,92 m): el cantinero actúa DETRÁS (z = -1,2), Tudor delante (z = 1).
// El centro (x -1..2, z 0..4) queda libre para la cámara.
import '../piezas/hielo.js';
import '../piezas/taberna-mostrador.js';
import '../piezas/taberna-copas.js';
import '../piezas/taberna-hogar.js';
import '../piezas/taberna-vigas.js';

const ZP = -3.49;   // pared del fondo (+1 cm)
const XI = -3.99;   // pared izquierda (+1 cm)
const XD = 3.99;    // pared derecha
const T = 3.2;      // alto de techo

export default {
  luz: 'interior_calido',
  cielo: { nubes: 3 },
  suelo: { textura: { tipo: 'tablones', color: '#8a5a33' }, y: -0.05 },
  sala: {
    ancho: 8, fondo: 7, alto: T,
    pared: '#2f8a93',
    suelo: { tipo: 'tablones', color: '#b8793c', metros: 1.4 },
    techo: { tipo: 'tablones', color: '#8f5f35' },
    zocalo: { tipo: 'tablones', color: '#7a4a24', metros: 1.2 },
    zocaloAlto: 1.05,
    huecos: [
      { pared: 'izq', x: 2.5, y: 0, ancho: 1.1, alto: 2.15 },     // la puerta de la calle (marca puerta)
      { pared: 'der', x: 0.6, y: 0.95, ancho: 1.5, alto: 1.3 },    // ventana a la derecha
    ],
  },
  fondos: [{ tipo: 'pueblo', distancia: 40, alto: 12, base: -1, color: '#4a5d8f', color2: '#8aa0c8' }],
  marcas: {
    puerta: [-3, 0, 2.5],
    mostrador: [0.5, 0, -0.5],
    cantinero: [0.8, 0, -1.2],
    tudor: [-0.6, 0, 1],
    copas: [0.9, 0.92, -0.3],
    centro: [0.3, 0, 0.8],
  },
  piezas: [
    // ---- el mostrador y lo que hay encima (planos 11-13) ----
    ['taberna_mostrador', { en: [0.5, 0, -0.5], largo: 4.2, id: 'mostrador' }],
    ['taberna_copas', { en: [0.9, 0.92, -0.3], id: 'copas' }],
    ['jarra', { en: [-0.6, 0.92, -0.35], escala: 1.3, color: '#b5602e' }],
    ['jarra', { en: [-0.95, 0.92, -0.45], escala: 1.3, color: '#7a8aa8' }],
    ['jarra', { en: [1.95, 0.92, -0.4], escala: 1.3, color: '#b5602e' }],
    ['jarra', { en: [2.3, 0.92, -0.3], escala: 1.3, color: '#7a8aa8' }],
    ['vela', { en: [1.55, 0.92, -0.55], alto: 0.26, luz: false }],
    ['libros', { en: [2.45, 0.92, -0.6], n: 3 }],
    // ---- tras el mostrador: aparador, estantes, barriles ----
    ['taberna_mostrador', { en: [0.9, 0, -3.15], largo: 3.0, id: 'aparador' }],
    ['barril', { en: [3.1, 0, -2.8], alto: 1.15, radio: 0.45 }],
    ['barril', { en: [3.15, 0, -1.75], alto: 1.05 }],
    ['barril', { en: [3.4, 1.05, -2.3], gira: [0, 0, 90], alto: 0.9, radio: 0.36 }],
    ['estante', { en: [-0.4, 1.35, ZP], ancho: 1.5, lleno: false, color: '#6b3d1c' }],
    ['estante', { en: [1.1, 1.35, ZP], ancho: 1.5, lleno: false, color: '#6b3d1c' }],
    ['estante', { en: [2.6, 1.35, ZP], ancho: 1.3, lleno: false, color: '#6b3d1c' }],
    ['estante', { en: [0.2, 1.95, ZP], ancho: 1.5, lleno: false, color: '#6b3d1c' }],
    ['estante', { en: [1.8, 1.95, ZP], ancho: 1.5, lleno: false, color: '#6b3d1c' }],
    ['jarra', { fila: { desde: [-0.9, 1.35, -3.38], hasta: [0.1, 1.35, -3.38], n: 4 }, escala: 1.2, color: '#c9683f' }],
    ['jarra', { fila: { desde: [0.65, 1.35, -3.38], hasta: [1.6, 1.35, -3.38], n: 4 }, escala: 1.2, color: '#5f9bd1' }],
    ['jarra', { fila: { desde: [2.2, 1.35, -3.38], hasta: [3.0, 1.35, -3.38], n: 3 }, escala: 1.2, color: '#d9a441' }],
    ['jarra', { fila: { desde: [-0.4, 1.95, -3.38], hasta: [0.7, 1.95, -3.38], n: 3 }, tipo: 'copa', escala: 1.2 }],
    ['jarra', { en: [1.5, 1.95, -3.38], tipo: 'anfora', escala: 0.45, color: '#b34a2a' }],
    ['jarra', { en: [2.1, 1.95, -3.38], tipo: 'anfora', escala: 0.45, color: '#e0b04a' }],
    ['libros', { en: [2.7, 1.95, -3.35], n: 4, apilados: false }],
    ['taberna_hogar', { en: [-2.4, 0, ZP + 0.0], id: 'hogar' }],
    ['cuadro', { en: [-2.4, 2.75, ZP], ancho: 0.9, alto: 0.7, tipo: 'paisaje', marco: '#5a3a1a', semilla: 4 }],
    ['reloj_pared', { en: [1.3, 2.7, ZP], radio: 0.27 }],
    ['taberna_letrero', { en: [3.3, 2.5, ZP], texto: 'TABERNA', ancho: 1.2 }],
    // ---- la puerta (izquierda) ----
    ['puerta_interior', { en: [XI, 0, 2.5], gira: 90, ancho: 1.1, alto: 2.15, abierta: 0, color: '#7a4a24', id: 'puerta' }],
    ['taberna_campanilla', { en: [XI + 0.0, 2.25, 2.5], gira: 90 }],
    ['alfombra', { en: [0.2, 0.02, 1.9], ancho: 3.2, largo: 2.6, color: '#2a4a8f', borde: '#f0b93a', motivo: '#1d3270' }],
    ['alfombra', { en: [-2.7, 0.02, 2.5], ancho: 1.5, largo: 2.2, gira: 90, color: '#b8362b', borde: '#f0b93a', motivo: '#7b1a2c' }],
    ['cartel', { tipo: 'pared', en: [XI, 2.6, 0.9], gira: 90, ancho: 1.4, altoCartel: 0.45, texto: 'CERVEZA · RON · SIDRA', fondo: '#1d3a40', colorTexto: '#ffe08a' }],
    // ---- la ventana (derecha) ----
    ['ventana', { en: [XD, 0.95, 0.6], gira: -90, ancho: 1.5, alto: 1.3, cortinas: '#b8362b' }],
    ['planta', { en: [3.4, 0, 1.4], alto: 1.3 }],
    // ---- vigas y lámparas (3 luces) ----
    ['taberna_viga', { fila: { desde: [0, T, -2.6], hasta: [0, T, 1.8], n: 3 }, largo: 8 }],
    ['lampara', { en: [-1.6, T, 0.2], tipo: 'techo', alto: 0.9, color: '#d9482b', fuerza: 1.5, alcance: 6 }],
    ['lampara', { en: [1.4, T, -0.1], tipo: 'techo', alto: 0.9, color: '#d9482b', fuerza: 1.6, alcance: 6 }],
    ['lampara', { en: [3.1, T, 2.2], tipo: 'techo', alto: 0.9, color: '#e0a02b', luz: false }],
    // ---- mesas y bancos del salón (lados) ----
    ['mesa_simple', { en: [-2.6, 0, -0.7], redonda: true, ancho: 1.3, mantel: '#d9482b' }],
    ['taburete', { en: [-3.4, 0, -0.9], color: '#8a5a33' }],
    ['taburete', { en: [-1.9, 0, -0.6], color: '#8a5a33' }],
    ['taburete', { en: [-2.5, 0, 0.1], color: '#8a5a33' }],
    ['jarra', { en: [-2.5, 0.75, -0.7], escala: 1.2, color: '#d9a441' }],
    ['vela', { en: [-2.8, 0.75, -0.75], alto: 0.25, luz: false }],
    ['mesa', { en: [2.5, 0, 1.9], largo: 1.6, ancho: 0.8, gira: 90 }],
    ['banco_madera', { en: [3.3, 0, 1.9], gira: 90, largo: 1.5 }],
    ['silla', { en: [1.8, 0, 2.0], gira: 90, color: '#7a4a24' }],
    ['jarra', { en: [2.5, 0.78, 1.7], escala: 1.2, color: '#7a8aa8' }],
    ['taburete', { fila: { desde: [-0.3, 0, 0.35], hasta: [-1.5, 0, 0.45], n: 2 }, color: '#7a4a24', libre: true }],
    // ---- primer término: sacos, cajas y barril junto a la puerta ----
    ['saco', { en: [-3.5, 0, 0.9], alto: 0.8 }],
    ['caja', { en: [-3.3, 0, 3.0], tam: 0.7 }],
    ['barril', { en: [3.5, 0, 3.0], alto: 0.9, radio: 0.34 }],
    ['pila_hielo', { en: [3.4, 0, 0.3], n: 3, tam: 0.35 }],
  ],
  banco: {
    centro: [0.3, 1.0, 0],
    amplitud: 7,
    figurantes: [[-0.6, 0, 1], [0.8, 0, -1.2]],
    camaras: [
      { a: [-3.3, 1.0, 2.5], alto: 3.6, apunta: 0.5, lado: 30, focal: 35 },                    // 11: Tudor en la puerta
      { a: 'figurante2', plano: 'primer', lado: 8, focal: 40 },                              // 11: primer del cantinero
      { a: 'figurante1', plano: 'primer', lado: -10, focal: 40 },                            // 12: primer de Tudor
      { a: 'copas', plano: 'detalle', altura: 34, apunta: 0.4, focal: 40 },                  // 12: detalle del mostrador
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 0, focal: 35 },               // 13: medio de los dos
      { a: [0.3, 1.0, 0], alto: 7, apunta: 0.5, lado: 30, altura: 6, focal: 30 },            // general
    ],
  },
};
