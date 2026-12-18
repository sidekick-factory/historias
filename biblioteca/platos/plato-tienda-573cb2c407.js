// La tienda de esquina con ventanilla de lotería (Pensilvania, EE. UU., 1980): VARIANTE del decorado «tienda-605a261d» (base en ./base/tienda.js, no se toca).
// Mostrador naranja con caja registradora, torres de boletos y dulces; estantes de colores, puerta de cristal y, en la pared del fondo, la
// pizarra de apuestas de tiza. Luz de atardecer por defecto (naranja por la puerta y la ventana); con `luz: 'noche'` es la trastienda.
//
// MARCAS (x, y, z; se mira desde +Z, el fondo está en z = -2.5):
//   tendero [0,0,-0.6] detrás del mostrador · mostrador [0,0,0.3] · cliente [1.2,0,1.6] · puerta [2.8,0,0.8] · papelera [-1.8,0,0.2] · centro [0,0,0]
//   premio [0,2.27,-2.4] (ya sin cartel: ahí cuelga la pizarra) · caja [-0.75,1,0.2] · boletos [-0.3,1,0.3] · mano_boleto [0.85,1.25,0.65]
//   NUEVAS: complice [-0.5,0,1.7], complice2 [1.2,0,1.6] (delante del mostrador, mirando a la caja)
//           corredor [-0.9,0,1.5], corredor2 [0.6,0,1.5] (delante de la pizarra: desde la cámara quedan bajo ella)
//           tablero [0,1.7,-2.4] (centro de la pizarra de apuestas)
//           boletos2 [0.45,1.0,0.25], boletos3 [1.1,1.0,0.25] (sobre el mostrador, al lado de boletos)
//   Carteles: PA LOTTERY (fondo), PA DAILY NUMBER $1 WINS $500 (sobre la puerta), COLD BEER, SPECIALS, OPEN, SODAS.
//   Ya NO hay (no existían en 1980): terminal y calculadora; sus marcas `terminal` [1,1,0.2] y `calculadora` [-1.3,1,0.3] quedan libres (sitio para más pilas).
//
// IDS: caja, pila (la pila pequeña de la base), boletos2 (torre de 0,6 m: n pisos, «444» roja / «666» azul, boleto «4 6» arriba),
//   boletos3 (otra torre, n = 9), tablero (pizarra de tiza 2,4 × 1,5 m, centro en [0,1.7,-2.4]), papelera, mostrador.
//   tablero.partes.b0..b9: las diez barras, pivote en su base (scale.y = 0..1; en reposo a su altura final: b4 y b6 altísimas y rojas).
//   caja.partes.cajon (kit).
// En los planos de día la pizarra cuelga a la vista en el fondo: si un plano no la quiere, `esconde(piezas.tablero)`.
import base from './base/tienda.js';
import { perillas } from '../perillas.js';
import '../piezas/tienda-tablero.js';
import '../piezas/tienda-pila.js';

const d = perillas(base, {
  luz: 'atardecer',
  carteles: {
    'cartel@1': 'PA LOTTERY',
    'cartel@3': 'SPECIALS',
    caja: '$1.00',
  },
  quitar: ['tienda_estante@2', 'tienda_estante@3', 'terminal', 'calculadora', 'premio', 'tienda_dulces@1', 'jarron@1'],
  extras: [
    // (las marcas nuevas no existen todavía en la base: coordenadas a mano)
    { pieza: 'tienda_tablero', en: [0, 1.7, -2.49], id: 'tablero' },
    { pieza: 'tienda_pila_boletos', en: [0.45, 1.0, 0.25], id: 'boletos2' },
    { pieza: 'tienda_pila_boletos', en: [1.1, 1.0, 0.25], id: 'boletos3', n: 9, semilla: 3 },
  ],
});

// estantes del fondo más estrechos para que no tapen los bordes de la pizarra; carteles de 1980 en la pared de la puerta
d.piezas.push(
  ['tienda_estante', { en: [-1.78, 0, -2.3], semilla: 2, ancho: 0.9 }],
  ['tienda_estante', { en: [1.78, 0, -2.3], semilla: 3, ancho: 0.9 }],
  ['cartel', { tipo: 'pared', texto: 'PA DAILY NUMBER  $1 WINS $500', en: [3.49, 2.55, 0.8], gira: -90, ancho: 1.7, altoCartel: 0.36, fondo: '#1c2d8c', colorTexto: '#ffd23a' }],
  ['cartel', { tipo: 'pared', texto: 'COLD BEER', en: [-3.49, 1.75, 1.6], gira: 90, ancho: 0.9, altoCartel: 0.3, fondo: '#e0312a', colorTexto: '#fff6dc' }],
);

d.marcas = {
  ...d.marcas,
  complice: [-0.5, 0, 1.7], complice2: [1.2, 0, 1.6],
  corredor: [-0.9, 0, 1.5], corredor2: [0.6, 0, 1.5],
  tablero: [0, 1.7, -2.4], boletos2: [0.45, 1.0, 0.25], boletos3: [1.1, 1.0, 0.25],
};

d.banco = {
  centro: [0, 1.4, -0.3],
  amplitud: 6,
  figurantes: [[-0.5, 0, 1.7], [1.2, 0, 1.6]],
  camaras: [
    // plano 11: medio de los dos cómplices ante el mostrador, lateral
    { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 22, focal: 35, foco: 'figurante1' },
    // plano 12: detalle de la pila de boletos
    { pos: [1.3, 1.6, 1.5], mira: [0.5, 1.3, 0.25], focal: 40, desenfoque: 10, foco: [0.45, 1.3, 0.25] },
    // plano 20: hilera de boletos sobre el mostrador, lateral
    { pos: [-2.4, 2.3, 1.6], mira: [0.4, 1.15, 0.3], focal: 35 },
    // plano 23: la pizarra con dos personajes delante (con --luz noche)
    { pos: [0, 1.8, 4.4], mira: [0, 1.4, -0.5], focal: 24 },
    { pos: [2.2, 1.7, 4.6], mira: [-0.2, 1.1, -0.8], focal: 28 },
  ],
};
export default d;
