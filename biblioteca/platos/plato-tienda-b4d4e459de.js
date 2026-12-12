// La tienda de esquina de un tendero de Evart (Michigan, EE. UU., 2003): mostrador naranja con caja y terminal de lotería, estantes de colores, papelera, cartel del premio gordo y puerta de cristal.
//
// MARCAS (x, y, z; el plató se mira desde +Z y el fondo está en z = -2.5):
//   tendero  [0, 0, -0.6]      detrás del mostrador
//   mostrador[0, 0, 0.3]       centro del mostrador (tablero a y = 1.0, de x -1.6 a 1.6, z -0.1 a 0.7)
//   cliente  [1.2, 0, 1.6]     delante del mostrador
//   puerta   [2.8, 0, 0.8]     delante de la puerta de la pared derecha (hueco centrado en z = 0.8)
//   papelera [-1.8, 0, 0.2]    junto al extremo izquierdo del mostrador
//   premio   [0, 2.27, -2.4]   centro del cartel (2,3 × 1,4 m, pegado a la pared del fondo; para encuadrarlo entero con focal 35: alto >= 4)
//   caja [-0.75, 1.0, 0.2]  terminal [1.0, 1.0, 0.2]  boletos [-0.3, 1.0, 0.3]  calculadora [-1.3, 1.0, 0.3] (sobre el mostrador)
//   mano_boleto [0.85, 1.25, 0.65] (donde sostener un boleto ante la terminal)  centro [0, 0, 0]
//
// IDS: caja, terminal, premio, papelera, pila, calculadora, mostrador.
//   premio.partes: cifra1..cifra5 ($1,000,000..$5,000,000; en reposo solo cifra5 visible), nivel (barra del termómetro: scale.y de
//     0.03 a 1, nace abajo; reposo = 1), tope (estrella; reposo = visible, hacerla parpadear con .visible).
//   caja.partes.cajon (kit).
import '../piezas/tienda-premio.js';
import '../piezas/tienda-papelera.js';
import '../piezas/tienda-terminal.js';
import '../piezas/tienda-mostrador.js';
import '../piezas/tienda-estante.js';
import '../piezas/tienda-boletos.js';
import '../piezas/tienda-techo.js';

const MOSTAZA = '#f2bd3e', CREMA = '#fbe6b0', ROJO = '#e23b3b', AZUL = '#2f5fe0', NARANJA = '#f07a2a';

export default {
  luz: 'dia',
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#b9ab98' }, y: -0.05 },
  sala: {
    ancho: 7, fondo: 5, alto: 3,
    pared: CREMA, pared_fondo: MOSTAZA,
    suelo: { tipo: 'baldosa', color: '#fbeccb', color2: '#c4452f', junta: '#6e2a20', n: 2, metros: 1 },
    zocalo: AZUL, zocaloAlto: 0.9,
    sombra: true,
    huecos: [
      { pared: 'der', x: 0.8, y: 0, ancho: 1.0, alto: 2.1 },
      { pared: 'der', x: -1.5, y: 0.9, ancho: 1.6, alto: 1.4 },
    ],
  },
  fondos: [{ tipo: 'pueblo', distancia: 60, alto: 9, base: 0, bruma: 0.3 }],
  marcas: {
    tendero: [0, 0, -0.6], mostrador: [0, 0, 0.3], cliente: [1.2, 0, 1.6], puerta: [2.8, 0, 0.8], papelera: [-1.8, 0, 0.2],
    premio: [0, 2.27, -2.4], caja: [-0.75, 1.0, 0.2], terminal: [1.0, 1.0, 0.2], boletos: [-0.3, 1.0, 0.3], calculadora: [-1.3, 1.0, 0.3],
    mano_boleto: [0.85, 1.25, 0.65], centro: [0, 0, 0],
  },
  piezas: [
    // pared del fondo: estantes, premio, reloj, banderines, rótulo
    ['tienda_techo', {}],
    ['tienda_estante', { en: [-2.85, 0, -2.3], semilla: 1 }],
    ['tienda_estante', { en: [-1.6, 0, -2.3], semilla: 2 }],
    ['tienda_estante', { en: [1.6, 0, -2.3], semilla: 3 }],
    ['tienda_estante', { en: [2.85, 0, -2.3], semilla: 4 }],
    ['tienda_premio', { en: [0, 2.27, -2.49], escala: 1.09, id: 'premio' }],
    ['reloj_pared', { en: [-2.2, 2.25, -2.49], radio: 0.28, anda: false, hora: 10.17 }],
    ['cartel', { tipo: 'pared', texto: 'LOTERÍA', en: [2.25, 2.3, -2.49], ancho: 1.7, altoCartel: 0.5, fondo: '#d6221c', colorTexto: '#ffe27a' }],
    ['banderines', { en: [-2.3, 3.0, -2.0], largo: 2.1, n: 6, caida: 0.15, colores: [ROJO, '#f6c32c', AZUL, '#ffffff', '#ff8a3d'] }],
    ['banderines', { en: [2.3, 3.0, -2.0], largo: 2.1, n: 6, caida: 0.15, colores: [ROJO, '#f6c32c', AZUL, '#ffffff', '#ff8a3d'] }],
    // mostrador y lo que hay encima
    ['tienda_mostrador', { en: [0, 0, 0.3], id: 'mostrador' }],
    ['caja_registradora', { en: [-0.75, 1.0, 0.2], id: 'caja', texto: '$1.00' }],
    ['tienda_boletos', { en: [-0.3, 1.0, 0.3], id: 'pila' }],
    ['tienda_terminal', { en: [1.0, 1.0, 0.1], id: 'terminal' }],
    ['tienda_dulces', { en: [0.35, 1.0, 0.42] }],
    ['calculadora', { en: [-1.3, 1.0, 0.25], escala: 0.4, id: 'calculadora', texto: '1.00' }],
    ['jarron', { en: [1.45, 1.0, 0.5], alto: 0.3, color: '#e8509a', franja: '#ffd23a', flores: true }],
    ['lampara', { tipo: 'techo', en: [-1.8, 3.0, 0.6], alto: 0.75, color: ROJO, fuerza: 1.2, alcance: 5 }],
    ['lampara', { tipo: 'techo', en: [1.8, 3.0, 0.6], alto: 0.75, color: ROJO, fuerza: 1.2, alcance: 5 }],
    ['taburete', { en: [1.4, 0, -0.9], color: '#c9531a' }],
    ['caja', { en: [-1.2, 0, -1.4], tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [-1.15, 0.6, -1.4], tam: 0.45, tipo: 'carton', gira: 15 }],
    // papelera junto al mostrador
    ['tienda_papelera', { en: [-1.8, 0, 0.2], id: 'papelera' }],
    // pared derecha: puerta, ventana, rótulo
    ['puerta_oficina', { en: [3.625, 0, 0.8], gira: -90, color: ROJO, marco: '#fff1cc' }],
    ['ventana', { en: [3.625, 0.9, -1.5], gira: -90, ancho: 1.6, alto: 1.4, marco: '#fff1cc', cortinas: '#e23b3b' }],
    ['cartel', { tipo: 'pared', texto: 'ABIERTO', en: [3.49, 1.75, 1.95], gira: -90, ancho: 0.8, altoCartel: 0.28, fondo: '#2f5fe0', colorTexto: '#ffffff' }],
    ['alfombra', { en: [3.0, 0.015, 0.8], ancho: 0.9, largo: 1.1, color: '#d6221c', borde: '#ffd23a', motivo: '#8a1a12' }],
    ['planta', { en: [3.0, 0, 2.05], alto: 1.2, semilla: 3 }],
    ['cubo', { en: [2.9, 0, -1.9], color: '#f6c32c', agua: '#7fc7ff' }],
    // pared izquierda: estantes, máquina, carteles
    ['maquina_vending', { en: [-3.0, 0, -1.2], gira: 90, color: '#d62f2f', texto: 'REFRESCOS' }],
    ['tienda_estante', { en: [-3.3, 0, 0.1], gira: 90, semilla: 5 }],
    ['tienda_estante', { en: [-3.3, 0, 1.4], gira: 90, semilla: 6 }],
    ['cartel', { tipo: 'pared', texto: 'OFERTAS', en: [-3.49, 2.5, 0.8], gira: 90, ancho: 1.2, altoCartel: 0.4, fondo: '#ff8a2a', colorTexto: '#fff6dc' }],
    ['cuadro', { en: [-3.49, 2.25, -0.8], gira: 90, tipo: 'paisaje', ancho: 0.9, alto: 0.7, marco: '#f5b021' }],
    // primer término
    ['caja', { en: [-2.7, 0, 2.0], tam: 0.7, tipo: 'madera' }],
    ['maceta', { en: [-3.1, 0, 2.2], alto: 0.9, tiesto: '#e8651c' }],
  ],
  banco: {
    centro: [0, 1.4, -0.3],
    amplitud: 6,
    figurantes: [[0, 0, -0.6], [-2.6, 0, 1.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 0, focal: 35, desenfoque: 9, foco: 'figurante1' },
      { a: 'papelera', plano: 'detalle', lado: 8, altura: 12, focal: 40, desenfoque: 15, foco: 'papelera' },
      { pos: [1.15, 1.45, 1.35], mira: [1.0, 1.15, 0.1], focal: 50, desenfoque: 13, foco: [0.85, 1.25, 0.65] },
      { a: 'premio', alto: 4.2, apunta: 0.5, desplaza: [0, 0.12], lado: 0, altura: 2, focal: 35 },
      { a: 'figurante1', plano: 'primer', lado: -8, focal: 50, desenfoque: 13, foco: 'figurante1' },
      { pos: [2.2, 1.7, 4.6], mira: [-0.2, 1.1, -0.8], focal: 28 },
    ],
  },
};
