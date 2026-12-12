// el camino nevado al cerro de noche (Dorchester, Massachusetts, 1776)
// Sendero de nieve pisada a lo largo de X entre dos hileras de pacas de heno y pinos nevados; al fondo la loma con la luna.
// Marcas: columna_ini / columna_fin (extremos de la columna), soldado1 / soldado2 (primer plano), carro (carreta).
import '../piezas/marco-heno.js';
import '../piezas/camino-paca.js';
import '../piezas/camino-pino.js';
import '../piezas/camino-carreta.js';

const NIEVE = '#e6eeff';
// altura de la ladera de una colina (media elipsoide) en el punto (x, z)
const laderaY = (cx, cz, R, A, F, x, z) => A * Math.sqrt(Math.max(0, 1 - ((x - cx) ** 2 + ((z - cz) / F) ** 2) / R ** 2));
const PINOS_LADERA = [[-6, -22, 6], [0, -24, 7], [7, -26, 8], [13, -22, 6], [18, -27, 9], [24, -23, 7], [29, -29, 8], [34, -24, 7], [40, -28, 9], [46, -22, 6], [10, -31, 9], [22, -33, 9], [33, -34, 10], [3, -30, 8]]
  .map(([x, z, h], i) => ['camino_pino', { en: [x, laderaY(20, -40, 40, 16, 0.55, x, z) * 0.93 - 0.3, z], alto: h, semilla: i + 1 }]);

export default {
  luz: { base: 'noche', sol: { az: 160, el: 30 }, niebla: { color: '#34429a', cerca: 14, lejos: 150 } },
  cielo: { nubes: 3 },
  suelo: NIEVE,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 140, base: -6, color: '#7f8fe0', color2: '#c6d2ff', bruma: 0.35, semilla: 3 },
    { tipo: 'colinas', distancia: 300, alto: 60, base: -3, color: '#aebcf2', color2: '#dfe7ff', bruma: 0.3, semilla: 5 },
    { tipo: 'bosque', distancia: 120, alto: 17, base: 0, color: '#1c5b57', color2: '#2f8a7a', bruma: 0.25, semilla: 2 },
  ],
  marcas: {
    columna_ini: [-12, 0, 0], columna_fin: [12, 0, 0],
    soldado1: [0, 0, 1.8], soldado2: [1.2, 0, 1.8],
    carro: [0, 0, 0.2],
  },
  piezas: [
    // --- suelo y camino ---
    ['camino', { en: [0, 0.02, 0.5], gira: 90, largo: 70, ancho: 4.4, textura: 'tierra', color: '#a9b8ee' }],
    ['camino', { en: [0, 0.03, 0.9], gira: 90, largo: 70, ancho: 1.0, textura: 'tierra', color: '#8394d6' }],   // rodada de las ruedas
    // loma al fondo: sube hacia la derecha y deja el cielo y la luna a su izquierda y encima
    ['colina', { en: [20, 0, -40], radio: 40, alto: 16, fondo: 0.55, color: '#eef3ff', id: 'loma_fondo' }],
    ['colina', { en: [-38, 0, -52], radio: 34, alto: 8, color: '#e4ecff' }],
    ['colina', { en: [70, 0, -30], radio: 30, alto: 9, color: '#e9f0ff' }],
    // montículos de nieve a los lados
    ['colina', { en: [-15, 0, -9], radio: 5, alto: 1.1, color: '#f0f5ff' }],
    ['colina', { en: [14, 0, -10], radio: 6, alto: 1.4, color: '#eaf1ff' }],
    ['colina', { en: [-11, 0, 9], radio: 3.4, alto: 0.5, color: '#f0f5ff' }],
    ['colina', { en: [12, 0, 10], radio: 3.6, alto: 0.55, color: '#f0f5ff' }],
    // pinos sobre la ladera
    ...PINOS_LADERA,

    // --- hilera trasera de pacas (z = -2,3) ---
    ['camino_paca', { fila: { desde: [-19.6, 0, -2.3], hasta: [19.6, 0, -2.3], n: 12 }, n: 4, alto: 2, semilla: 4, gira: 0 }],
    // --- hilera delantera de pacas (z = 3,3), la del id ---
    ['camino_paca', { fila: { desde: [-19.6, 0, 3.4], hasta: [19.6, 0, 3.4], n: 12 }, n: 4, alto: 1, huecos: 0.3, semilla: 9, id: 'pacas' }],
    // pacas sueltas apiladas fuera de línea, para romper la recta
    ['camino_paca', { en: [-7.2, 0, 4.8], n: 2, alto: 2, semilla: 12, gira: 8 }],
    ['camino_paca', { en: [6.4, 0, 5.2], n: 3, alto: 2, semilla: 14, gira: -6 }],
    ['camino_paca', { en: [-2.2, 0, -3.9], n: 2, alto: 3, semilla: 21, gira: 5 }],
    ['camino_paca', { en: [11, 0, -3.8], n: 3, alto: 2, semilla: 6 }],

    // --- carreta con cañón ---
    ['camino_carreta', { en: 'carro', id: 'carro1', color: '#d08a42' }],
    // carreta lejana ya subiendo, y marcos apoyados junto al camino
    ['camino_carreta', { en: [-9, 0, 0.2], id: 'carreta2', color: '#c9733a' }],
    ['marco-heno', { en: [-4.6, 0, -4.4], gira: 12, id: 'marco_a' }],
    ['marco-heno', { en: [5.6, 0, -5.0], gira: -10, id: 'marco_b' }],
    ['marco-heno', { en: [-11.5, 0, 5.8], gira: 18, escala: 0.9 }],
    ['marco-heno', { en: [8.6, 0, 6.6], gira: -14, escala: 0.9 }],
    ['marco-heno', { en: [15, 0, -3.4], gira: 6 }],

    // --- pinos nevados: bosque detrás, dos o tres delante ---
    ['camino_pino', { dispersa: { n: 14, zona: [-34, -15, 34, -5.5], semilla: 3, separa: 4.2, escala: [0.9, 1.45], libre: [[-4.6, -4.4, 2.2], [5.6, -5, 2.2], [11, -3.8, 2.5], [15, -3.4, 2.5]] }, alto: 6, semilla: 2 }],
    ['camino_pino', { dispersa: { n: 10, zona: [-46, -16, -8, -10], semilla: 8, separa: 4, escala: [1.2, 1.9] }, alto: 6, semilla: 5 }],
    ['camino_pino', { en: [-13.5, 0, 8], alto: 8, semilla: 7 }],
    ['camino_pino', { en: [-17, 0, 3.4], alto: 6, semilla: 4 }],
    ['camino_pino', { en: [14.5, 0, 9], alto: 8.5, semilla: 8 }],
    ['camino_pino', { en: [19, 0, 4.6], alto: 6.5, semilla: 3 }],

    // --- rocas con nieve y matas ---
    ['roca', { en: [-9.8, 0, 4.5], tam: 1.3, color: '#97a1d8', semilla: 2 }],
    ['roca', { en: [-9, 0, 5.2], tam: 0.7, color: '#a3acde', semilla: 5 }],
    ['roca', { en: [3.8, 0, 6], tam: 1.0, color: '#97a1d8', semilla: 8 }],
    ['roca', { en: [12.4, 0, 4.5], tam: 1.5, color: '#929cd2', semilla: 3 }],
    ['roca', { en: [-3.2, 0, -5.6], tam: 1.2, color: '#97a1d8', semilla: 6 }],
    ['roca', { en: [9.2, 0, -7], tam: 1.8, color: '#929cd2', semilla: 9 }],
    ['arbusto', { en: [-6.2, 0, 5.4], alto: 0.8, color: '#2f6f6a', semilla: 2 }],
    ['arbusto', { en: [1.6, 0, 7], alto: 0.7, color: '#2a6a66', semilla: 4 }],
    ['arbusto', { en: [10.4, 0, 6], alto: 0.9, color: '#2f6f6a', semilla: 6 }],
    // --- primer término (lo que ve la cámara baja del plano 12) ---
    ['camino_paca', { en: [-5.6, 0, 8.2], n: 2, alto: 2, semilla: 31, gira: 14 }],
    ['camino_paca', { en: [4.6, 0, 9.8], n: 2, alto: 2, semilla: 33, gira: -10 }],
    ['marco-heno', { en: [-13, 0, 6.6], gira: 22 }],
    ['marco-heno', { en: [9.6, 0, 8.4], gira: -18, escala: 0.85 }],
    ['camino_pino', { en: [-17, 0, 10], alto: 10, semilla: 11 }],
    ['camino_pino', { en: [11, 0, 12], alto: 11, semilla: 12 }],
    ['roca', { en: [0.8, 0, 9.4], tam: 0.9, color: '#97a1d8', semilla: 12 }],
    ['roca', { en: [-1.8, 0, 8.4], tam: 0.5, color: '#a3acde', semilla: 13 }],
    ['roca', { en: [7.6, 0, 11], tam: 1.3, color: '#929cd2', semilla: 14 }],
    ['arbusto', { en: [-10.6, 0, 6.4], alto: 0.9, color: '#2f6f6a', semilla: 8 }],
    ['arbusto', { en: [2.6, 0, 11.2], alto: 0.7, color: '#2a6a66', semilla: 9 }],
    ['hierba', { dispersa: { n: 22, zona: [-14, 5.5, 14, 9], semilla: 4, escala: [0.8, 1.5], separa: 1.2 }, color: '#d9c673', alto: 0.3, ancho: 0.5 }],
    ['hierba', { dispersa: { n: 14, zona: [-18, 3.9, 18, 5.4], semilla: 6, escala: [0.8, 1.3], separa: 1.5 }, color: '#d9c673', alto: 0.3, ancho: 0.5 }],
    ['colina', { en: [0.5, 0, 8.6], radio: 2.6, alto: 0.4, color: '#f2f6ff' }],
    ['colina', { en: [-4, 0, 6.4], radio: 1.8, alto: 0.3, color: '#f2f6ff' }],
    ['roca', { en: [-1.6, 0, 7.0], tam: 0.7, color: '#97a1d8', semilla: 21 }],
    ['roca', { en: [-0.9, 0, 7.5], tam: 0.4, color: '#a3acde', semilla: 22 }],
    ['roca', { en: [3.4, 0, 7.4], tam: 0.6, color: '#929cd2', semilla: 23 }],
    ['tronco', { en: [4.4, 0.02, 8.8], gira: -20, color: '#7a5a48' }],
    ['tronco', { en: [-1.2, 0.02, -6.4], gira: 10, color: '#6a4a3c' }],
  ],
  multitudes: {
    columna: {
      tipo: 'fila', en: [-17, 0, 1.3], hasta: [15, 0, 1.3], n: 26, accion: 'marcha', mira: 'der', variantes: 8, semilla: 11, desorden: 0.5,
      base: { cuerpo: 'tubo', ropa: { color: '#5b6080', patron: 'liso', cinturon: '#3b2a1c' }, sombrero: 'gorro', colorSombrero: '#3a3f5c', colorSombrero2: '#6a708c', pelo: 'corto', colorPelo: '#3a2a1a',
        variantes: { sombreros: ['gorro', 'gorra', 'gorro'], colores: ['#5b6080', '#7a5a3c', '#4d5570', '#6a4c33', '#6d7088', '#45506a'] } },
      estado: { pose: 'sostener', expresion: 'serio' },
      mueve: { vel: [1.4, 0, 0], desde: 'p103' },
    },
    columna_fondo: {
      tipo: 'fila', en: [-15, 0, -1.0], hasta: [17, 0, -1.0], n: 20, accion: 'marcha', mira: 'der', variantes: 8, semilla: 23, desorden: 0.6,
      base: { cuerpo: 'tubo', ropa: { color: '#4d5570', patron: 'liso', cinturon: '#3b2a1c' }, sombrero: 'gorro', colorSombrero: '#2f3350', colorSombrero2: '#5a6080', pelo: 'corto', colorPelo: '#2a1a10',
        variantes: { sombreros: ['gorro', 'gorra'], colores: ['#45506a', '#6a4c33', '#5b6080', '#7a5a3c'] } },
      estado: { pose: 'sostener', expresion: 'serio' },
      mueve: { vel: [1.4, 0, 0], desde: 'p103' },
    },
    columna_lejos: {
      tipo: 'fila', en: [-26, 0, -11], hasta: [24, 0, -13], n: 32, accion: 'marcha', mira: 'der', variantes: 6, semilla: 31, desorden: 0.8,
      base: { cuerpo: 'tubo', ropa: { color: '#45506a', patron: 'liso' }, sombrero: 'gorro', colorSombrero: '#2f3350', colorSombrero2: '#5a6080', pelo: 'corto',
        variantes: { sombreros: ['gorro', 'gorra'], colores: ['#45506a', '#6a4c33', '#5b6080'] } },
      estado: { pose: 'sostener', expresion: 'serio' },
      mueve: { vel: [1.4, 0, 0], desde: 'p103' },
    },
  },
  banco: {
    centro: [0, 0, 0], amplitud: 14,
    figurantes: [[0, 0, 1.8], [1.2, 0, 1.8]],
    // el banco no trae la voz: palabras de mentira para que 'p103' (arranque de la columna) exista (en el banco queda parada)
    corto: { palabras: Array.from({ length: 120 }, (_, i) => ({ i, texto: 'x', ini: 29.1 + i * 0.25, fin: 29.3 + i * 0.25 })) },
    camaras: [
      // 12: gran general bajo desde +Z con la columna
      { pos: [-6.5, 0.9, 12.5], mira: [2.5, 2.9, -1], focal: 19 },
      // 13: primer de soldado1 con soldado2 detrás
      { a: 'figurante1', plano: 'primer', lado: -14, focal: 50 },
      // 18: lateral siguiendo la rueda de la carreta entre las pacas
      { pos: [0.8, 1.7, 7.4], mira: [0.2, 0.55, 0.2], focal: 35 },
    ],
  },
};
