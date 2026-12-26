// restaurante — calle de Nueva York (EE. UU.) en 1900, de noche: un restaurante de fachada iluminada («RESTAURANT») con toldo de
// rayas, una fila larga de gente en la acera hasta la puerta y, a un lado, la ventana de la cocina abierta con el cocinero y
// humo que nadie mira. Farolas de gas, adoquín. Plano 20.
import '../piezas/restaurante-fachada.js';
import '../piezas/restaurante-cocina.js';
import '../piezas/restaurante-acera.js';

const FACHADA = -4.4;       // frente de la fachada (la pared de la cocina queda en z = −4,52)

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#8e8bb8' } },
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 90, color: '#2c3680', semilla: 5, luces: true, encendidas: 0.5 },
    { tipo: 'ciudad', distancia: 150, alto: 60, color: '#38428e', semilla: 9, luces: true, encendidas: 0.45 },
  ],
  marcas: {
    centro: [1.5, 0, -1.5],
    puerta_rest: [0, 0, -4],
    cocina: [-4.5, 0, -4.2],
    cola_ini: [6, 0, 0.5],
    cola_fin: [0.4, 0, 0.5],
    cliente1: [-1.2, 0, 1.4],
    cliente2: [0.2, 0, 1.2],
    cocinero: [-4.5, 0, -4.6],
  },
  piezas: [
    // --- suelo: acera, bordillo, pasillo de alfombra con cuerda ---
    ['rest_acera', { en: [0, 0, 0], x: 0, id: 'acera' }],

    // --- el restaurante y su cocina ---
    ['rest_fachada', { id: 'fachada', en: [0, 0, FACHADA], semilla: 3 }],
    ['rest_cocina', { id: 'ventana_cocina', en: [-4.5, 0, FACHADA - 0.12] }],

    // --- edificios vecinos y manzana de detrás ---
    ['edificio', { en: [-14.8, 0, FACHADA - 5.1], ancho: 12, fondo: 10, pisos: 4, altoPiso: 3.2, color: '#8f4a3e', ventana: '#27357a', encendidas: 0.5, colorLuz: '#ffd27a', portal: false, semilla: 11 }],
    ['edificio', { en: [14.8, 0, FACHADA - 5.1], ancho: 12, fondo: 10, pisos: 5, altoPiso: 3.2, color: '#a1593d', ventana: '#27357a', encendidas: 0.5, colorLuz: '#ffd27a', portal: false, semilla: 12 }],
    ['edificio', { en: [-30, 0, FACHADA - 8], ancho: 14, fondo: 14, pisos: 6, color: '#7a4a58', ventana: '#27357a', encendidas: 0.45, colorLuz: '#ffd27a', portal: false, semilla: 13 }],
    ['edificio', { en: [30, 0, FACHADA - 8], ancho: 14, fondo: 14, pisos: 7, color: '#8f6a44', ventana: '#27357a', encendidas: 0.45, colorLuz: '#ffd27a', portal: false, semilla: 14 }],
    ['edificio', { en: [-6, 0, -34], ancho: 16, fondo: 12, pisos: 9, color: '#6a4a78', ventana: '#27357a', encendidas: 0.4, colorLuz: '#ffd27a', portal: false, semilla: 15 }],
    ['edificio', { en: [14, 0, -38], ancho: 15, fondo: 12, pisos: 11, color: '#7a5a48', ventana: '#27357a', encendidas: 0.4, colorLuz: '#ffd27a', portal: false, semilla: 16 }],

    // --- farolas de gas: charcos de luz cálida sobre la acera ---
    ['farola', { id: 'farola_izq', en: [-7.6, 0, 1.55], alto: 4.4, brazo: 1.1, color: '#1d3b2f', colorLuz: '#ffd28a', fuerza: 2.4, alcance: 11 }],
    ['farola', { id: 'farola_der', en: [8.4, 0, 1.55], gira: 180, alto: 4.4, brazo: 1.1, color: '#1d3b2f', colorLuz: '#ffd28a', fuerza: 2.4, alcance: 11 }],
    ['farola', { id: 'farola_cen', en: [-2.9, 0, 2.05], alto: 4.4, brazo: 1.0, color: '#1d3b2f', colorLuz: '#ffd28a', fuerza: 2.0, alcance: 9 }],

    // --- atrezo de la cocina (entregas por el costado) ---
    ['barril', { en: [-6.9, 0, FACHADA + 0.5], alto: 1.0, color: '#a9703c' }],
    ['barril', { en: [-6.2, 0, FACHADA + 0.6], alto: 0.9, color: '#8f5a2e', aros: '#d9a73a' }],
    ['caja', { en: [-6.55, 1.0, FACHADA + 0.52], tam: 0.6, tipo: 'madera' }],
    ['caja', { en: [-3.3, 0, FACHADA + 0.55], tam: 0.7, tipo: 'madera', gira: 12 }],
    ['cubo', { en: [-3.0, 0, FACHADA + 1.1], alto: 0.4, color: '#9aa4b2', agua: null }],
    ['saco', { en: [-2.6, 0, FACHADA + 0.5], alto: 0.8, color: '#d2b38a' }],

    // --- frente: macetas junto a la puerta, banco, quiosco, carro de reparto en la calzada ---
    ['maceta', { en: [-1.35, 0, FACHADA + 0.5], alto: 1.2, color: '#3fae5a', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [1.35, 0, FACHADA + 0.5], alto: 1.2, color: '#4fbf62', tiesto: '#c9683f', semilla: 3 }],
    ['kiosco', { en: [11.2, 0, FACHADA + 1.3], texto: 'NEWS', color: '#2a8f6f', toldo: '#f2c230' }],
    ['carro', { en: [3.4, 0, 8.4], largo: 2.6, color: '#8a5a33', carga: 'barriles' }],
    ['barril', { en: [-2.0, 0, 4.1], alto: 1.0, color: '#a9703c' }],
    ['barril', { en: [-1.2, 0, 4.4], alto: 0.9, color: '#8f5a2e', aros: '#d9a73a' }],
    ['caja', { en: [-1.6, 0, 3.7], tam: 0.6, tipo: 'madera', gira: 20 }],
    ['carro', { en: [-7.0, 0, 9.5], largo: 2.6, color: '#6f4a2e', carga: 'heno' }],
    ['buzon', { en: [-9.4, 0, 2.0], color: '#2456c8', texto: 'MAIL' }],
    ['charco', { en: [-3.0, 0.03, 4.6], ancho: 3.0, fondo: 1.2, color: '#6d8bd6', borde: '#4a4a7a' }],
    ['charco', { en: [4.0, 0.03, 6.4], ancho: 2.4, fondo: 1.0, color: '#6d8bd6', borde: '#4a4a7a' }],
  ],
  multitudes: {
    // la fila sigue más allá de la marca cola_ini: el resto sale del cuadro por la derecha
    cola_resto: {
      tipo: 'fila', en: [12.4, 0, 0.55], hasta: [6.7, 0, 0.5], n: 9, mira: 'izq', accion: 'quieto', variantes: 8, semilla: 21, desorden: 0.3, tallas: 0.1,
      base: {
        ropa: { color: '#2e86ab', patron: 'liso' }, sombrero: 'sombrero',
        variantes: { sombreros: ['chistera', 'sombrero', 'gorro', 'boina', null, 'sombrero'], colores: ['#f08a3c', '#3fae6a', '#9b5de5', '#f28cb1', '#e23b3b', '#2e86ab', '#f2b632', '#e8e2d0'] },
      },
      estado: { pose: 'abajo', expresion: 'neutro' },
    },
    cola: {
      tipo: 'fila', en: [6, 0, 0.5], hasta: [0.4, 0, 0.5], n: 10, mira: 'izq', accion: 'quieto', variantes: 8, semilla: 7, desorden: 0.3, tallas: 0.1,
      base: {
        ropa: { color: '#d94a3c', patron: 'liso' },
        sombrero: 'sombrero',
        variantes: {
          sombreros: ['sombrero', 'chistera', 'gorro', 'boina', 'sombrero', null],
          colores: ['#d94a3c', '#2e86ab', '#f2b632', '#3fae6a', '#9b5de5', '#f28cb1', '#f08a3c', '#e8e2d0'],
        },
      },
      estado: { pose: 'abajo', expresion: 'neutro' },
    },
  },
  banco: {
    centro: [1.5, 0, -1.5],
    amplitud: 12,
    figurantes: [[-1.2, 0, 1.4], [0.2, 0, 1.2]],
    camaras: [
      // 1 · general sobre la fila, con la fachada y la cocina al fondo
      { a: [0.6, 0.8, -1.0], alto: 19, apunta: 0.5, lado: 4, altura: 6, focal: 28 },
      // 2 · ráfaga a la ventana de la cocina
      { a: [-4.5, 1.7, -4.4], alto: 5.5, apunta: 0.5, lado: 18, altura: 2, focal: 40 },
      // 3 · la fila de cerca desde la derecha
      { a: [2.8, 1.3, 0.5], alto: 6.5, apunta: 0.5, lado: -24, altura: 3, focal: 35 },
    ],
  },
};
