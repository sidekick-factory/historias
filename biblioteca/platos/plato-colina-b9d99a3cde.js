// colina — el campamento romano de Fabio en la colina (Campania, Italia, 217 a. C.)
// Cima del monte con tiendas, estandartes de legión, el toldo y la silla de Fabio, empalizada con puerta y atalayas;
// el valle verde (trigales, olivos, un río y las tiendas púrpura de Aníbal a lo lejos) cae hacia -Z, 5,5 m más abajo.
// Ids: toldo, sella, aguila_i, aguila_d, hoguera, mapa. Multitud `romanos`: 6 soldados rojos junto a la marca `soldados`.
import '../piezas/colina-cima.js';

const CREMA = '#f6ecd2';
export default {
  luz: { base: 'dia', sol: { az: 70, el: 36 } },
  cielo: { nubes: 18 },
  suelo: { textura: { tipo: 'hierba', color: '#8bd04a' }, y: -5.5 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 150, base: -22, color: '#7d8fd0' },
    { tipo: 'colinas', distancia: 300, alto: 56, base: -12, color: '#6fb34a', color2: '#4f9a42', bruma: 0.25 },
  ],
  marcas: {
    fabio: [0, 0, 0], minucio: [-2.2, 0, 0.5], soldados: [2.5, 0, 2.5], valle: [0, 0, -12],
    sella: [0, 0, -0.4], hoguera: [-1.1, 0, 5.0], mapa: [3.5, 0, -2.7],
  },
  piezas: [
    // terreno y valle
    ['colina_cima', { en: [0, 0, 0], id: 'cima' }],
    ['rio', { en: [0, -5.45, -58], largo: 160, ancho: 9, color: '#2f9ee8' }],
    ['trigal', { en: [-16, -5.45, -44], escala: 3.2, color: '#f0c038', semilla: 2 }],
    ['trigal', { en: [14, -5.45, -46], escala: 3.2, color: '#d9a52e', semilla: 5 }],
    ['trigal', { en: [-34, -5.45, -50], escala: 3.6, color: '#f6d24a', semilla: 7 }],
    ['trigal', { en: [32, -5.45, -52], escala: 3.6, color: '#e8b53a', semilla: 9 }],
    ['arbol', { dispersa: { n: 22, zona: [-80, -100, 80, -38], semilla: 4, separa: 5, escala: [0.9, 1.5], y: -5.5 }, tipo: 'redondo', alto: 3.4, color: '#8fb85a', frutos: null }],
    ['tienda', { en: [-12, -5.45, -74], radio: 1.6, alto: 3, color: '#cfb2ff', color2: '#8a2be2' }],
    ['tienda', { en: [-8, -5.45, -78], radio: 1.6, alto: 3, color: '#cfb2ff', color2: '#8a2be2' }],
    ['tienda', { en: [-4, -5.45, -73], radio: 1.6, alto: 3, color: '#cfb2ff', color2: '#8a2be2' }],
    ['tienda', { en: [7, -5.45, -76], radio: 1.6, alto: 3, color: '#cfb2ff', color2: '#8a2be2' }],
    // ladera: pinos de Campania y rocas contra el cielo
    ['arbol', { en: [-5.5, -1.3, -17.2], tipo: 'pino', alto: 8.5, color: '#2f8f4a', semilla: 2 }],
    ['arbol', { en: [4.8, -1.5, -17.8], tipo: 'pino', alto: 9.5, color: '#39a04a', semilla: 4 }],
    ['arbol', { en: [11.5, -1.0, -15], tipo: 'pino', alto: 7.5, color: '#2f8f4a', semilla: 6 }],
    ['arbol', { en: [-12.5, -0.7, -14], tipo: 'pino', alto: 7, color: '#39a04a', semilla: 8 }],
    ['roca', { en: [-9.6, -0.4, -15.2], tam: 2.2, musgo: true, semilla: 3 }],
    ['roca', { en: [9.6, -0.3, -13.6], tam: 1.8, semilla: 5 }],
    ['arbusto', { en: [2.4, -0.5, -14.5], alto: 1.3, flores: '#ffd23f' }],
    ['arbusto', { en: [-3.4, -0.4, -14], alto: 1.2, flores: '#ff5d73', semilla: 3 }],
    // empalizada con puerta al valle
    ['colina_palisada', { en: [-6.6, 0, -10.6], largo: 7, alto: 2.3, id: 'palisada_i' }],
    ['colina_palisada', { en: [6.6, 0, -10.6], largo: 7, alto: 2.3, semilla: 2 }],
    ['colina_palisada', { en: [-11.3, 0, -5.2], largo: 7.5, alto: 2.3, gira: 80, semilla: 3 }],
    ['colina_palisada', { en: [11.3, 0, -5.2], largo: 7.5, alto: 2.3, gira: -80, semilla: 4 }],
    ['colina_palisada', { en: [-2.7, 0, -10.6], largo: 0.8, alto: 3.9, semilla: 5 }],
    ['colina_palisada', { en: [2.7, 0, -10.6], largo: 0.8, alto: 3.9, semilla: 6 }],
    ['estandarte', { en: [0, 4.0, -10.45], ancho: 4.6, alto: 0.9, color: '#2456c8', color2: '#f2c230', emblema: 'sol' }],
    ['colina_atalaya', { en: [-6.2, 0, -9.6], gira: 20, id: 'atalaya_i', alto: 4.6 }],
    ['colina_atalaya', { en: [6.4, 0, -9.8], gira: -20, alto: 4.2, id: 'atalaya_d' }],
    // el toldo del general
    ['colina_toldo', { en: [0, 0, -0.9], ancho: 3.4, fondo: 3, id: 'toldo', color: CREMA, color2: '#2456c8', fondoTela: '#2f5fd0' }],
    ['colina_sella', { en: [0, 0.1, -0.5], id: 'sella' }],
    ['alfombra', { en: [0, 0.03, 0.9], ancho: 2.2, largo: 2.6, color: '#2456c8', borde: '#f2c230', motivo: '#1b3a8f' }],
    ['colina_aguila', { en: [-3.5, 0, -2.4], id: 'aguila_i' }],
    ['colina_aguila', { en: [3.4, 0, -2.2], id: 'aguila_d' }],
    ['estandarte', { en: [-5.6, 0, -3.2], mastil: true, ancho: 1.2, alto: 2.2, color: '#d02222', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [5.8, 0, -4.0], mastil: true, ancho: 1.2, alto: 2.2, color: '#d02222', color2: '#f2c230', emblema: 'torre' }],
    // tiendas del campamento
    ['tienda', { en: [-6.4, 0, -5.6], radio: 2.1, alto: 3.5, color: CREMA, color2: '#d02222' }],
    ['tienda', { en: [6.6, 0, -6.2], radio: 2.2, alto: 3.7, color: '#fff3c9', color2: '#e8a21a' }],
    ['tienda', { en: [-8.2, 0, -1.2], radio: 1.7, alto: 3.0, color: '#e6f0ff', color2: '#2e86de', gira: 28 }],
    ['tienda', { en: [-2.6, 0, -8.0], radio: 1.9, alto: 3.4, color: CREMA, color2: '#d02222', gira: -10 }],
    ['tienda', { en: [3.2, 0, -8.6], radio: 1.9, alto: 3.4, color: '#fff3c9', color2: '#d02222', gira: 8 }],
    // vida del campamento
    ['colina_fogata', { en: [-1.1, 0, 5.0], id: 'hoguera' }],
    ['tronco', { en: [-4.6, 0, -1.4], gira: 18, largo: 2.0 }],
    ['mesa', { en: [3.5, 0, -2.8], largo: 1.7, id: 'mapa' }],
    ['contrato', { en: [3.4, 0.79, -2.7], tumbado: true, ancho: 0.7, gira: 8 }],
    ['jarra', { en: [4.15, 0.78, -2.9], tipo: 'copa' }],
    ['taburete', { en: [3.4, 0, -1.9] }],
    ['colina_armas', { en: [4.6, 0, -0.9] }],
    ['colina_armas', { en: [-5.0, 0, 0.0], escala: 1.1, gira: 30 }],
    ['barril', { en: [5.8, 0, -1.9] }],
    ['barril', { en: [6.5, 0, -1.3], alto: 0.9 }],
    ['caja', { en: [5.6, 0, -0.8], tam: 0.8 }],
    ['caja', { en: [5.6, 0.8, -0.8], tam: 0.6, gira: 25 }],
    ['fardo', { en: [-4.1, 0, 2.6], n: 3 }],
    ['saco', { en: [-4.9, 0, 3.0], alto: 0.7 }],
    ['carro', { en: [-6.6, 0, 1.6], carga: 'heno', gira: -15 }],
    ['tocon', { en: [-1.6, 0, -3.6], hacha: true }],
    ['arbusto', { en: [-9.6, 0, 3.4], alto: 1.2 }],
    ['arbusto', { en: [9.4, 0, 2.2], alto: 1.4, flores: '#ff8ac4' }],
    ['roca', { en: [8.6, 0, 4.6], tam: 1.3, musgo: true }],
    // primer término: suministros y pinos del campamento
    ['barril', { en: [2.5, 0, 5.4], alto: 0.95 }],
    ['barril', { en: [3.2, 0, 5.0], alto: 0.85 }],
    ['saco', { en: [-3.3, 0, 4.3], alto: 0.7, tumbado: true }],
    ['colina_armas', { en: [3.6, 0, 6.4], escala: 0.9, gira: -20 }],
    ['arbol', { en: [-8.6, 0, -7.5], tipo: 'pino', alto: 9.5, color: '#2f8f4a', semilla: 3 }],
    ['arbol', { en: [9.2, 0, -6.4], tipo: 'pino', alto: 10, color: '#39a04a', semilla: 5 }],
    ['arbol', { en: [0.5, 0, -12.5], tipo: 'pino', alto: 9, color: '#2f8f4a', semilla: 7 }],
    ['hierba', { dispersa: { n: 16, zona: [-8, 4.5, 8, 7.4], semilla: 3, libre: [[0, 5.2, 1.8]], separa: 1.2, escala: [0.5, 0.9] } }],
    ['roca', { dispersa: { n: 14, zona: [-7, -1, 7, 7], semilla: 9, libre: [[0, 1.2, 3.2], [0, -1.2, 2.2]], separa: 1.1, escala: [0.18, 0.3] } }],
    ['charco', { en: [-3.4, 0.03, 4.4], ancho: 1.1, fondo: 0.6, color: '#6fb7e8' }],
    ['charco', { en: [1.2, 0.03, 4.6], ancho: 2.4, fondo: 1.2, color: '#9b7140', borde: '#8a6538' }],
    ['charco', { en: [-1.6, 0.03, 6.0], ancho: 1.8, fondo: 0.9, color: '#9b7140', borde: '#8a6538' }],
    ['charco', { en: [3.4, 0.03, 5.6], ancho: 1.4, fondo: 0.8, color: '#a97d48', borde: '#8a6538' }],
    ['charco', { en: [4.9, 0.03, 0.2], ancho: 1.0, fondo: 0.6, color: '#6fb7e8' }],
    
    ['flores', { en: [-2.4, 0, 5.6], ancho: 1.1 }],
    ['flores', { en: [3.0, 0, 6.2], ancho: 1.0, semilla: 4, colores: ['#ffd23f', '#ff5d73', '#ffffff'] }],
  ],
  multitudes: {
    romanos: {
      tipo: 'fila', en: [0.9, 0, 3.0], hasta: [4.7, 0, 2.2], n: 6, mira: 'izq', accion: 'quieto', variantes: 6, semilla: 4,
      base: { ropa: { color: '#e04b3a', cinturon: '#5b3a29' }, sombrero: 'yelmo', variantes: { colores: ['#e04b3a', '#d62f2f', '#e8663d'], sombreros: ['yelmo'] } },
      estado: { pose: 'abajo', expresion: 'enfado' },
    },
  },
  banco: {
    centro: [0, 0, -2], amplitud: 12,
    figurantes: [[0, 0, 0], [-2.2, 0, 0.5]],
    camaras: [
      { pos: [0.4, 1.3, 8.5], mira: [0, 1.6, -4], focal: 22 },
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: 12, altura: 3, focal: 35 },
      { a: 'figurante1', plano: 'primer', apunta: 0.8, lado: 0, focal: 50 },
      { a: [1.3, 1.0, 1.0], alto: 7.5, lado: 0, altura: 3, focal: 35 },
      { pos: [0, 3.4, 5], mira: [0, -0.5, -16], focal: 24 },
    ],
  },
};
