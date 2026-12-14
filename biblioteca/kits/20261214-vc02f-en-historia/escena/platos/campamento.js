// el campamento del ejército americano (Cambridge, Massachusetts, 1775)
// Campamento nevado del ejército de Washington durante el cerco de Boston: tiendas, hoguera, cuatro cañones en fila,
// el carro de Knox con un cañón, pinos cargados de nieve y, lejos a la derecha, el cerro nevado al que hay que apuntar.
// Cámaras de los planos: 3 (medio bajo de washington → fila), 4 (entero lateral de knox), 5 (washington → cerro_lejano), 15 (conjunto bajo de noche).
import '../piezas/campamento-pino.js';
import '../piezas/campamento-cerro.js';
import '../piezas/campamento-carro.js';
import '../piezas/campamento-tienda.js';
import '../piezas/campamento-montecillo.js';
import '../piezas/campamento-huellas.js';

const NIEVE = '#f4f7ff';
const GIRA_K = 30; // los cañones miran a la derecha y algo al fondo (hacia Boston y el cerro)

export default {
  luz: { base: 'dia', sol: { az: 52, el: 30 }, niebla: { cerca: 60, lejos: 520 }, ambiente: { cielo: [0.36, 0.47, 0.8], suelo: [0.34, 0.34, 0.5] } },
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tierra', color: '#eef3ff', piedras: 0, metros: 6 } },
  fondos: [
    { tipo: 'colinas', distancia: 520, alto: 90, base: -10, color: '#9fb0e2', color2: '#6d86b8', picos: 4, semilla: 4, bruma: 0.5 },
    { tipo: 'colinas', distancia: 330, alto: 34, base: -3, color: '#c4d3f4', color2: '#3f7a86', semilla: 6, bruma: 0.3 },
    { tipo: 'bosque', distancia: 190, alto: 20, base: -2, color: '#2c6a68', pinos: true, semilla: 9, bruma: 0.22 },
  ],
  marcas: {
    washington: [-1, 0, 0],
    knox: [2.5, 0, 0.8],
    fila: [0, 0, -2],
    cerro_lejano: [30, 6, -60],
    carro: [3, 0, 0],
    hoguera: [-5.6, 0, -0.2],
    soldado1: [-3.6, 0, 1.0],
    soldado2: [1.6, 0, 1.2],
    soldado3: [4.8, 0, 0.6],
  },
  piezas: [
    // --- el suelo: senda pisada por el trajín (rodadas del carro) y manchas de nieve sucia
    ['camino', { en: [3, 0.02, 0.4], gira: 90, largo: 34, ancho: 2.6, textura: 'tierra', color: '#a79fbe', id: 'senda', ancho: 3 }],
    ['camino', { en: [-6.5, 0.02, 3.4], gira: 20, largo: 14, ancho: 1.6, textura: 'tierra', color: '#a79fbe' }],
    ['camino', { en: [0, 0.02, 3.4], gira: 90, largo: 40, ancho: 2.2, textura: 'tierra', color: '#b0a8c8' }],
    ['camino', { en: [-1, 0.02, 5.6], gira: 84, largo: 36, ancho: 1.6, textura: 'tierra', color: '#aaa2c2' }],
    ['camino', { en: [-1, 0.02, -5.2], gira: 90, largo: 30, ancho: 1.8, textura: 'tierra', color: '#aaa4c4' }],

    ['campamento_huellas', { en: [-2, 0, 2.0], largo: 8, semilla: 1 }],
    ['campamento_huellas', { en: [8, 0, 1.6], largo: 7, semilla: 2 }],
    ['campamento_huellas', { en: [-6.5, 0, 3.8], largo: 6, semilla: 3, gira: 20 }],
    ['campamento_huellas', { en: [2, 0, -5.2], largo: 12, semilla: 4 }],
    ['campamento_huellas', { en: [-3.4, 0, -4.2], largo: 6, semilla: 5, gira: -50 }],

    ['camino', { en: [10, 0.03, -0.78], gira: 90, largo: 14, ancho: 0.2, textura: 'tierra', color: '#8f87ac' }],
    ['camino', { en: [10, 0.03, 0.78], gira: 90, largo: 14, ancho: 0.2, textura: 'tierra', color: '#8f87ac' }],
    ['campamento_huellas', { en: [-1.5, 0, 3.4], largo: 9, semilla: 6, gira: 8 }],
    ['campamento_huellas', { en: [3.5, 0, 4.4], largo: 8, semilla: 7, gira: -6 }],
    ['campamento_huellas', { en: [-2, 0, 5.2], largo: 7, semilla: 8, gira: 4 }],
    ['roca', { en: [2.8, 0, 3.6], tam: 0.3, color: '#cfd8f0', semilla: 9 }],
    ['roca', { en: [-3.2, 0, 4.8], tam: 0.4, color: '#c8d2ec', semilla: 10 }],
    ['roca', { en: [0.4, 0, 5.6], tam: 0.25, color: '#cfd8f0', semilla: 11 }],

    // --- lo grande al fondo: cerro lejano y su vecindad
    ['campamento_cerro', { en: [30, 0, -60], id: 'cerro_lejano', radio: 22, alto: 13 }],
    ['campamento_cerro', { en: [-36, 0, -84], radio: 22, alto: 7, ladera: '#96a8d8', nieve: '#e4ebfb', semilla: 5 }],
    ['colina', { en: [-40, 0, -34], radio: 24, alto: 5, color: '#cfdcf7' }],
    ['colina', { en: [-14, 0, -26], radio: 8, alto: 1.8, color: '#dfe8fb' }],
    ['colina', { en: [16, 0, -20], radio: 7, alto: 1.4, color: '#dfe8fb' }],
    ['colina', { en: [-26, 0, -18], radio: 9, alto: 2.2, color: '#d6e1f8' }],
    ['colina', { en: [26, 0, -15], radio: 7, alto: 1.6, color: '#dfe8fb' }],
    ['colina', { en: [52, 0, -22], radio: 14, alto: 2.5, color: '#d6e1f8' }],

    // --- tiendas (cuatro, repartidas en tres planos; el pasillo hacia el cerro queda libre)
    ['campamento_tienda', { en: [-7.2, 0, -6.4], gira: 10, color2: '#c0392b' }],
    ['campamento_tienda', { en: [-3.4, 0, -9.6], gira: -8, color2: '#2456c8', radio: 1.9, alto: 3.4 }],
    ['campamento_tienda', { en: [8.2, 0, -6], gira: -6, color2: '#2a8f6f' }],
    ['campamento_tienda', { en: [12.4, 0, -10], gira: 5, color2: '#c0392b', radio: 1.9, alto: 3.4 }],

    // --- hoguera con asientos
    ['hoguera', { en: 'hoguera', id: 'hoguera', tam: 1.1 }],
    ['tronco', { en: [-5.6, 0, 1.5], largo: 2.2 }],
    ['tocon', { en: [-7.4, 0, 0.0] }],
    ['tocon', { en: [-4.1, 0, -1.6], alto: 0.4 }],
    ['cubo', { en: [-6.6, 0, -1.4], agua: null }],

    // --- la fila de cañones (los cuatro miran hacia Boston: a la derecha y al fondo)
    ['canon', { en: [-4.5, 0, -2.2], gira: GIRA_K, id: 'k1' }],
    ['canon', { en: [-2.0, 0, -2.0], gira: GIRA_K, id: 'k2' }],
    ['canon', { en: [0.5, 0, -2.0], gira: GIRA_K, id: 'k3' }],
    ['canon', { en: [3.0, 0, -2.3], gira: 44, id: 'k4' }],

    // --- el carro de Knox, con sitio libre por delante (x de 5 a 16)
    ['campamento_carro', { en: 'carro', id: 'carro1' }],

    // --- pertrechos junto a los cañones
    ['barril', { en: [-6.4, 0, -3.5], alto: 0.9 }],
    ['barril', { en: [-5.6, 0, -3.9], alto: 0.9 }],
    ['caja', { en: [-6.1, 0, -2.9], tam: 0.7, gira: 18 }],
    ['caja', { en: [-6.2, 0.7, -3.0], tam: 0.55, gira: -8 }],
    ['fardo', { en: [5.4, 0, -3.4], n: 4, semilla: 3 }],
    ['armero', { en: [7.6, 0, -3.6], gira: -10 }],
    ['barril', { en: [6.4, 0, -4.6], alto: 1 }],
    ['saco', { en: [4.6, 0, -3.6], gira: 20 }],
    ['saco', { en: [4.9, 0, -4.0], tumbado: true, gira: -30 }],

    // --- el campamento se cierra con una empalizada de vallas, a lo lejos
    ['valla', { fila: { desde: [-16, 0, -15], hasta: [-8, 0, -15], n: 3 }, largo: 3.2, tipo: 'estacas' }],
    ['valla', { fila: { desde: [11, 0, -16], hasta: [19, 0, -16], n: 3 }, largo: 3.2, tipo: 'estacas' }],
    ['valla', { en: [10.4, 0, 0.4], gira: 80, largo: 3.4, alto: 1.2 }],
    ['valla', { en: [12.2, 0, 3.0], gira: 88, largo: 3.4, alto: 1.2 }],
    ['valla', { en: [-9.4, 0, 3.8], gira: -12, largo: 3.4 }],

    // --- primer término (queda a los lados del paso de los actores)
    ['barril', { en: [-5.4, 0, 4.2], alto: 0.95 }],
    ['caja', { en: [-6.3, 0, 3.6], tam: 0.8, gira: 25 }],
    ['saco', { en: [5.8, 0, 4.4], gira: -15 }],
    ['saco', { en: [6.5, 0, 3.9], tumbado: true, gira: 40 }],
    ['fardo', { en: [4.6, 0, 3.8], n: 3, semilla: 5 }],
    ['tocon', { en: [-4.2, 0, 3.2], alto: 0.4 }],
    ['tronco', { en: [-8.6, 0, 3.0], largo: 2.0, gira: 12 }],
    ['cubo', { en: [-4.6, 0, 3.9], agua: null }],
    ['mesa', { en: [9.8, 0, -1.6], gira: -8 }],

    // --- bandera y antorchas de pie (de noche dan la luz de los charcos junto a los cañones)
    ['estandarte', { en: [-8.2, 0, -2.4], mastil: true, ancho: 1.4, alto: 1.5, color: '#2456c8', color2: '#f2f5ff', emblema: 'estrella' }],
    ['antorcha', { en: [-6.8, 0, 0.9], pie: true, fuerza: 2.2, alcance: 8 }],
    ['antorcha', { en: [-0.75, 0, -4.6], pie: true, fuerza: 2.4, alcance: 9 }],
    ['antorcha', { en: [6.2, 0, -1.2], pie: true, fuerza: 2.2, alcance: 8 }],
    ['antorcha', { en: [10.8, 0, -3.6], pie: true, fuerza: 2.0, alcance: 7 }],

    // --- pinos nevados: unos pocos cerca para enmarcar, un bosque tras las tiendas; el pasillo hacia el cerro, libre
    ['campamento_pino', { en: [-11.5, 0, 1.0], alto: 7.5, semilla: 1 }],
    ['campamento_pino', { en: [-13.5, 0, -4.5], alto: 8.5, semilla: 2 }],
    ['campamento_pino', { en: [15.5, 0, 0.5], alto: 7, semilla: 3 }],
    ['campamento_pino', { en: [16.5, 0, -5.5], alto: 8, semilla: 4 }],
    ['campamento_pino', { en: [-10, 0, -12], alto: 7, semilla: 5 }],
    ['campamento_pino', { en: [-5.5, 0, -14], alto: 6.5, semilla: 6 }],
    ['campamento_pino', { en: [0, 0, -15], alto: 8, semilla: 7 }],
    ['campamento_pino', { dispersa: { n: 22, zona: [-44, -52, 46, -17], semilla: 11, libre: [[7, -22, 5], [12, -30, 6], [18, -40, 7], [24, -52, 8]], separa: 5, escala: [0.9, 1.5] }, alto: 7 }],
    ['campamento_pino', { dispersa: { n: 10, zona: [-30, -17, 30, -11], semilla: 3, libre: [[4, -13, 5]], separa: 6, escala: [0.9, 1.3] }, alto: 6.5, color: '#2a7458' }],

    // --- rocas y ventisqueros: rompen el suelo liso
    ['roca', { en: [-9.2, 0, -8.2], tam: 1.3, color: '#cfd8f0', semilla: 4 }],
    ['roca', { en: [13.2, 0, -3.2], tam: 1.1, color: '#c8d2ec', semilla: 2 }],
    ['roca', { en: [9, 0, 4.4], tam: 0.8, color: '#cfd8f0', semilla: 6 }],
    ['campamento_montecillo', { en: [-9.4, 0, 1.8], ancho: 3.2, alto: 0.7, semilla: 1 }],
    ['campamento_montecillo', { en: [8.4, 0, 2.6], ancho: 3.0, alto: 0.6, semilla: 2 }],
    ['campamento_montecillo', { en: [2.6, 0, -6.2], ancho: 3.4, alto: 0.6, semilla: 3 }],
    ['campamento_montecillo', { en: [-1, 0, -8.5], ancho: 2.6, alto: 0.5, semilla: 4 }],
    ['campamento_montecillo', { en: [14, 0, -7.5], ancho: 3.4, alto: 0.8, semilla: 5 }],
    ['campamento_montecillo', { en: [-12, 0, -2], ancho: 3.4, alto: 0.8, semilla: 6 }],
    ['campamento_montecillo', { en: [18, 0, -1], ancho: 3.6, alto: 0.9, semilla: 8 }],
    ['campamento_montecillo', { en: [-17, 0, -8], ancho: 3.6, alto: 0.9, semilla: 9 }],
    ['arbusto', { en: [-8.6, 0, -5.0], alto: 0.8, color: '#3f7f5c' }],
    ['arbusto', { en: [11.4, 0, -4.4], alto: 0.9, color: '#3f7f5c', semilla: 3 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, -3],
    amplitud: 16,
    figurantes: [[-1, 0, 0], [2.5, 0, 0.8]],
    camaras: [
      // plano 3: medio bajo de washington, con la fila detrás
      { a: 'figurante1', plano: 'medio', altura: -8, lado: -10, focal: 35 },
      // plano 3 (travelling): la fila de cañones
      { a: 'fila', alto: 6.5, apunta: 0.35, lado: -22, altura: -4, focal: 30 },
      // plano 4: entero lateral de knox con el carro
      { a: 'figurante2', plano: 'entero', lado: 0, focal: 35, desplaza: [0.1, 0] },
      // plano 5: medio de washington y ráfaga hasta el cerro
      { a: 'figurante1', plano: 'medio', lado: -25, focal: 40 },
      { pos: [-0.5, 1.5, 1.5], mira: [30, 5, -60], focal: 35 },
      { pos: [-3, 1.5, 3], mira: [28, 4, -60], focal: 30 },
      // plano 15: conjunto bajo (de noche)
      { pos: [-0.5, 0.8, 6.2], mira: [0.2, 1.0, -2], focal: 28 },
    ],
  },
};
