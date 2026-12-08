// RING · la subasta como pelea (planos 12 y 13). Cuadrilátero de boxeo bajo cuatro focos en plena noche, marcador
// gigante colgado encima (r50 / r100 / r150, ocultos en reposo) y público en gradas en penumbra.
//
// Marcas:  beto [-1.8, 0.8, 0] · lupe [1.8, 0.8, 0] (sobre la lona) · marcador [0, 5, -2] · ring [0, 0.8, 0]
// Piezas con id: ring (cuadrilátero), marcador, r50, r100, r150 (cifras: ocultas; el plano las enciende con
//   `plato.piezas.r50.visible = true` en alFotograma), campana (partes.campana: balanceo con rotation.z).
// Multitudes: publico (fondo, vitorea), publico_izq, publico_der (alas), publico_pista (figurantes quietos entre vallas y ring).
import '../piezas/ring-cuadrilatero.js';
import '../piezas/ring-truss.js';
import '../piezas/ring-marcador.js';
import '../piezas/ring-gradas.js';
import '../piezas/ring-camaratv.js';
import '../piezas/ring-campana.js';

const FILAS = 5, DZ = 1, ESC = 0.5, BASE = 0.4, ZB = -9.5;
const ropas = ['#46308a', '#233f96', '#6e2055', '#8a2a3c', '#2c5870', '#52387a', '#8c3a70', '#38477a'];
const publico = (en, filas, columnas, extra = {}) => ({
  tipo: 'formacion', en, filas, columnas, separa: [0.9, DZ], escalon: ESC, tresbolillo: true, desorden: 0.1,
  mira: 'mezcla', accion: 'vitorea', variantes: 8, semilla: 5, altura: 1.62, tallas: 0.08,
  base: {
    cuerpo: 'tubo', piel: '#a89bd6', ropa: { color: '#46308a' }, pelo: 'corto', colorPelo: '#2a1a22',
    variantes: { colores: ropas, pelos: ['corto', 'rizado', 'coleta', 'largo', 'calvo', 'pincho'], sombreros: [null, null, 'gorra', null] },
  },
  estado: { expresion: 'grito', pose: 'abajo' }, ...extra,
});

export default {
  luz: {
    base: 'noche',
    sol: { az: 150, el: 38, color: [0.42, 0.48, 1.0], fuerza: 0.6 },
    ambiente: { cielo: [0.15, 0.17, 0.5], suelo: [0.13, 0.1, 0.32] },
    tarjeta: { dir: 0.5, amb: 1.7 },
    grado: { saturacion: 1.22, contraste: 1.14, vineta: 0.34, resplandor: 1.0 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'hormigon', color: '#4b4d9c' } },
  fondos: [
    { tipo: 'ciudad', distancia: 120, alto: 55, base: -2, luces: true, encendidas: 0.55, bruma: 0.35, semilla: 3 },
    { tipo: 'ciudad', distancia: 80, alto: 28, base: -1, luces: true, encendidas: 0.4, bruma: 0.25, semilla: 8, color: '#2a2c70' },
  ],
  marcas: {
    centro: [0, 0.8, 0], ring: [0, 0.8, 0],
    beto: [-1.8, 0.8, 0], lupe: [1.8, 0.8, 0],
    marcador: [0, 5, -2],
    esquina_roja: [-2.6, 0.8, -2.6], esquina_azul: [2.6, 0.8, -2.6],
    campana: [5.3, 0.8, 1.5],
  },
  piezas: [
    // el ring y lo que cuelga sobre él
    ['alfombra', { en: [0, 0.02, 0], ancho: 10.4, largo: 10.4, color: '#7a1236', borde: '#e8c25a', motivo: '#5a0e2a' }],
    ['ring_cuadrilatero', { en: [0, 0, 0], id: 'ring' }],
    ['ring_truss', { en: [0, 0, 0] }],
    ['ring_marcador', { en: [0, 5, -2], id: 'marcador', luz: false }],
    ['ring_cifra', { en: [0, 5, -1.72], texto: '$50', color: '#ffd23f', id: 'r50' }],
    ['ring_cifra', { en: [0, 5, -1.72], texto: '$100', color: '#ff8a2a', id: 'r100' }],
    ['ring_cifra', { en: [0, 5, -1.72], texto: '$150', color: '#ff3b4a', id: 'r150' }],
    ['escalera', { en: [-4.5, 0, 1.4], gira: -90, ancho: 1.3, peldanos: 4, huella: 0.3, contrahuella: 0.2, color: '#b9b4d6' }],
    // esquinas: banquetas y cubos
    ['taburete', { en: [-4.0, 0, -2.2], color: '#e8262e' }],
    ['cubo', { en: [-4.6, 0, -2.0], agua: '#8fc2ff', color: '#c9cfda' }],
    ['taburete', { en: [4.0, 0, -2.2], color: '#2f8bff' }],
    ['cubo', { en: [4.6, 0, -2.0], agua: '#8fc2ff', color: '#c9cfda' }],
    ['caja', { en: [5.2, 0, -3.4], tam: [0.9, 0.5, 0.6], tipo: 'madera' }],
    // mesa de jueces con la campana
    ['ring_campana', { en: [5.6, 0, 1.7], gira: -22, id: 'campana' }],
    ['silla', { en: [5.0, 0, 0.5], gira: -22, color: '#4a3a7a' }],
    ['silla', { en: [6.2, 0, 0.7], gira: -22, color: '#4a3a7a' }],
    // primer término
    ['ring_camaratv', { en: [-6.2, 0, 5.6], gira: 28 }],
    ['ring_camaratv', { en: [7.4, 0, 6.5], gira: -24 }],
    // vallas ante las gradas
    ['valla', { fila: { desde: [-8, 0, -6.6], hasta: [8, 0, -6.6], n: 5 }, tipo: 'metal', largo: 4, alto: 1.1, color: '#c9cfda' }],
    ['valla', { fila: { desde: [-10.5, 0, -3.4], hasta: [-10.5, 0, 2.4], n: 2 }, tipo: 'metal', largo: 3, gira: 90, color: '#c9cfda' }],
    ['valla', { fila: { desde: [10.5, 0, -3.4], hasta: [10.5, 0, 2.4], n: 2 }, tipo: 'metal', largo: 3, gira: 90, color: '#c9cfda' }],
    // gradas
    ['ring_gradas', { en: [0, 0, ZB], filas: FILAS, ancho: 24, dz: DZ, esc: ESC, base: BASE, id: 'gradas' }],
    ['ring_gradas', { en: [-8.6, 0, -1.8], filas: 3, ancho: 4.6, dz: DZ, esc: ESC, base: BASE, color: '#37358a', color2: '#5a2d96', pared: 1.2 }],
    ['ring_gradas', { en: [8.6, 0, -1.8], filas: 3, ancho: 4.6, dz: DZ, esc: ESC, base: BASE, color: '#37358a', color2: '#5a2d96', pared: 1.2 }],
    // carteles de patrocinadores en el frente de las gradas
    ['cartel', { en: [-6.5, 0.28, -6.95], tipo: 'pared', texto: 'GRAN SUBASTA', ancho: 2.6, altoCartel: 0.42, fondo: '#d6a21c', colorTexto: '#2a1a2e' }],
    ['cartel', { en: [0, 0.28, -6.95], tipo: 'pared', texto: '¡PUJA YA!', ancho: 2.6, altoCartel: 0.42, fondo: '#e8262e', colorTexto: '#fff6dc' }],
    ['cartel', { en: [6.5, 0.28, -6.95], tipo: 'pared', texto: '$ $ $', ancho: 2.6, altoCartel: 0.42, fondo: '#2f8bff', colorTexto: '#fff6dc' }],
    // banderines, estandartes y focos de torre
    ['banderines', { en: [0, 6.3, -6.8], largo: 22, n: 24, caida: 0.9 }],
    ['banderines', { en: [-11, 5.2, -3.5], largo: 14, gira: 90, n: 14, caida: 0.7 }],
    ['banderines', { en: [11, 5.2, -3.5], largo: 14, gira: 90, n: 14, caida: 0.7 }],
    ['estandarte', { en: [-11.2, 0, -7.2], mastil: true, color: '#c1272d', color2: '#ffd23f', emblema: 'estrella' }],
    ['estandarte', { en: [11.2, 0, -7.2], mastil: true, color: '#2f5fe0', color2: '#ffd23f', emblema: 'estrella' }],
    ['estandarte', { en: [-12.4, 0, -1.2], mastil: true, color: '#7b2dae', color2: '#ffd23f', emblema: 'corona' }],
    ['estandarte', { en: [12.4, 0, -1.2], mastil: true, color: '#7b2dae', color2: '#ffd23f', emblema: 'corona' }],
    ['cartel', { en: [-13, 0, -12], tipo: 'dos_postes', texto: 'ARENA', ancho: 4, altoCartel: 1.1, alto: 5.5, fondo: '#c1272d' }],
    ['cartel', { en: [13, 0, -12], tipo: 'dos_postes', texto: '$$$', ancho: 4, altoCartel: 1.1, alto: 5.5, fondo: '#2f5fe0' }],
  ],
  multitudes: {
    publico: publico([0, BASE, ZB], FILAS, 25),
    publico_izq: publico([-8.6, BASE, -1.8], 3, 5, { semilla: 11 }),
    publico_der: publico([8.6, BASE, -1.8], 3, 5, { semilla: 17 }),
    publico_pista: { ...publico([0, 0, -5.4], 1, 1), tipo: 'grupo', n: 9, zona: [18, 1.2], separa: 1.5, accion: 'quieto', semilla: 23, estado: { expresion: 'sorpresa', pose: 'abajo' } },
  },
  montar(plato) {
    for (const id of ['r50', 'r100', 'r150']) if (plato.piezas[id]) plato.reposo(plato.piezas[id], { visible: false });
  },
  banco: {
    centro: [0, 2.2, -1], amplitud: 12,
    figurantes: [[-1.8, 0.8, 0], [1.8, 0.8, 0]],
    camaras: [
      { pos: [0, 0.55, 7.0], mira: [0, 2.9, -1], focal: 28 },
      { a: [-1.8, 1.45, 0], plano: 'medio', lado: -12, altura: -6, focal: 45 },
      { pos: [0.8, 2.6, 8.4], mira: [0, 4.6, -1.7], focal: 35 },
      { pos: [7, 2.4, 8.5], mira: [0, 2.2, -1.5], focal: 28 },
    ],
  },
};
