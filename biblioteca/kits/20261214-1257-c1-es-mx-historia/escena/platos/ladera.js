// ladera — la ladera del monte Callicula (Campania, Italia, 217 a. C.)
import '../piezas/bueyfuego.js';

// Rebaño: 8 bueyes escalonados en Z entre rebano_ini [-14,0,-2] y rebano_fin [14,0,-5] (parten de la izquierda, miran a +X).
const bueyes = [
  [-14, -2.0], [-11.5, -3.6], [-9.5, -2.4], [-7, -4.4], [-5, -2.8], [-2.5, -4.9], [0, -3.2], [2.5, -4.6],
].map(([x, z], i) => ['bueyfuego', { en: [x, 0, z], id: 'b' + (i + 1), llama: true, anda: 2.2, fase: i * 0.37 }]);

export default {
  luz: { base: 'noche', grado: { saturacion: 1.25, contraste: 1.1, vineta: 0.3 } },
  cielo: { nubes: 2 },
  suelo: { textura: { tipo: 'hierba', color: '#2f8f58' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -10, color: '#3d52b8', color2: '#6a7be0', bruma: 0.25, semilla: 3 },
    { tipo: 'montanas', distancia: 380, alto: 100, base: -8, color: '#2c3f9e', color2: '#4a5fd0', bruma: 0.15, semilla: 7 },
    { tipo: 'colinas', distancia: 260, alto: 44, base: -3, color: '#1f6f55', semilla: 2 },
    { tipo: 'pueblo', distancia: 230, alto: 12, base: -2, luces: true, encendidas: 0.7, semilla: 4 },
  ],
  marcas: {
    centro: [0, 0, 0],
    rebano_ini: [-14, 0, -2], rebano_fin: [14, 0, -5],
    aniba: [3, 0, 3], centinela: [-2, 0, 3], buey_cerca: [2, 0, 1],
  },
  piezas: [
    // ladera que sube a la derecha: lomas escalonadas al fondo
    ['colina', { en: [16, 0, -17], radio: 11, alto: 3.2, color: '#2a8a52', id: 'loma1' }],
    ['montana', { en: [55, 0, -80], radio: 42, alto: 52, color: '#4a5fd0', nieve: '#dfe6ff', semilla: 2 }],
    ['montana', { en: [-50, 0, -100], radio: 38, alto: 44, color: '#5a4fc8', nieve: '#dfe6ff', semilla: 5 }],
    ['montana', { en: [5, 0, -130], radio: 50, alto: 60, color: '#3d52b8', nieve: '#cfd8ff', semilla: 8 }],
    ['colina', { en: [34, 0, -28], radio: 22, alto: 11, color: '#237a4c', id: 'loma2' }],
    ['colina', { en: [-28, 0, -26], radio: 14, alto: 5, color: '#2d9a5a' }],
    ['colina', { en: [0, 0, -42], radio: 26, alto: 8, color: '#1f6e4a' }],
    ['colina', { en: [-8, 0, 7], radio: 7, alto: 0.9, color: '#2f9a5e' }],
    // sendero de tierra que pisa el rebaño
    ['camino', { en: [0, 0.02, -3.4], gira: 90, largo: 40, ancho: 5.2, textura: 'tierra', color: '#6a4a78' }],
    // pinos: fondo y laderas
    ['arbol', { tipo: 'pino', alto: 9, en: [-12, 0, -9.5], color: '#1d8a54', tronco: '#5a3a4a', semilla: 2 }],
    ['arbol', { tipo: 'pino', alto: 11, en: [-18, 0, -12], color: '#177a4c', tronco: '#5a3a4a', semilla: 3 }],
    ['arbol', { tipo: 'pino', alto: 8, en: [-6.5, 0, -11], color: '#22a060', tronco: '#5a3a4a', semilla: 4 }],
    ['arbol', { tipo: 'pino', alto: 10, en: [9, 0, -10], color: '#1d8a54', tronco: '#5a3a4a', semilla: 5 }],
    ['arbol', { tipo: 'pino', alto: 12, en: [17, 0, -9.5], color: '#177a4c', tronco: '#5a3a4a', semilla: 6 }],
    ['arbol', { tipo: 'pino', alto: 7, en: [-22, 0, -4], color: '#1d8a54', tronco: '#5a3a4a', semilla: 8 }],
    ['arbol', { tipo: 'pino', alto: 14, en: [26, 2.5, -20], color: '#147048', tronco: '#5a3a4a', semilla: 9 }],
    ['arbol', { tipo: 'pino', alto: 11, en: [30, 4, -24], color: '#1d8a54', tronco: '#5a3a4a', semilla: 10 }],
    ['arbol', { tipo: 'pino', alto: 13, en: [36, 6, -30], color: '#177a4c', tronco: '#5a3a4a', semilla: 11 }],
    ['arbol', { tipo: 'pino', alto: 10, en: [20, 0, -21], color: '#22a060', tronco: '#5a3a4a', semilla: 12 }],
    ['arbol', { tipo: 'pino', alto: 9, en: [-30, 0, -14], color: '#147048', tronco: '#5a3a4a', semilla: 13 }],
    ['arbol', { tipo: 'pino', alto: 8, en: [-3, 0, -17], color: '#177a4c', tronco: '#5a3a4a', semilla: 14 }],
    ['arbol', { tipo: 'pino', alto: 16, en: [-10, 0, -26], color: '#147048', tronco: '#5a3a4a', semilla: 15 }],
    ['arbol', { tipo: 'pino', alto: 6, en: [-17, 0, 2], color: '#1d8a54', tronco: '#5a3a4a', semilla: 16 }],
    // rocas
    ['roca', { en: [-8, 0, -6.2], tam: 1.8, color: '#7e86c8', semilla: 2, musgo: true }],
    ['roca', { en: [7, 0, -6.6], tam: 2.4, color: '#8a8fd0', semilla: 4 }],
    ['roca', { en: [18, 0, -7], tam: 3.2, color: '#7e86c8', semilla: 5, musgo: true }],
    ['roca', { en: [-15, 0, -7], tam: 3, color: '#8a8fd0', semilla: 6 }],
    ['roca', { en: [5.5, 0, 0.4], tam: 0.8, color: '#7e86c8', semilla: 7 }],
    ['roca', { en: [-5, 0, 1.2], tam: 0.6, color: '#8a8fd0', semilla: 8 }],
    ['roca', { en: [-4, 0, 8], tam: 1.5, color: '#7e86c8', semilla: 9, musgo: true }],
    ['roca', { en: [9, 0, 7], tam: 1.2, color: '#8a8fd0', semilla: 3 }],
    ['roca', { en: [24, 0, -13], tam: 3.5, color: '#7e86c8', semilla: 10 }],
    // arbustos y matas
    ['arbusto', { en: [-9.5, 0, -7.4], alto: 1.4, color: '#2aa05a', semilla: 1 }],
    ['arbusto', { en: [11, 0, -7.2], alto: 1.5, color: '#27965a', semilla: 2, flores: '#ffd23f' }],
    ['arbusto', { en: [-12, 0, 3.5], alto: 1.3, color: '#2aa05a', semilla: 3 }],
    ['arbusto', { en: [7.5, 0, 4.5], alto: 1.2, color: '#27965a', semilla: 4 }],
    ['arbusto', { en: [-6, 0, 6.5], alto: 1.0, color: '#2aa05a', semilla: 5, flores: '#ff5d73' }],
    ['arbusto', { en: [14, 0, 1.5], alto: 1.3, color: '#27965a', semilla: 6 }],
    ['hierba', { dispersa: { n: 22, zona: [-16, 4.5, 16, 9], semilla: 11, libre: [[-2, 3, 2.5], [3, 3, 2.5], [2, 1, 2.5]], separa: 1.2, escala: [1.2, 2.2] }, color: '#4fc46a' }],
    ['hierba', { dispersa: { n: 18, zona: [-18, -9, 20, -6], semilla: 12, separa: 1.5, escala: [1.2, 2] }, color: '#3fb060' }],
    ['hierba', { dispersa: { n: 10, zona: [-14, -1, 14, 2], semilla: 13, libre: [[-2, 3, 3], [3, 3, 3], [2, 1, 3]], separa: 2, escala: [1, 1.6] }, color: '#4fc46a' }],
    ['flores', { en: [-8.5, 0, 5], ancho: 1.6, color: '#2aa05a', colores: ['#ffd23f', '#ff8ad8', '#ffffff'] }],
    ['flores', { en: [10, 0, 5.5], ancho: 1.6, color: '#2aa05a', colores: ['#ff5d73', '#ffd23f', '#b06cff'] }],
    ['tronco', { en: [-11, 0, 4.5], largo: 2.6, color: '#7a4a5a' }],
    // más pinos agrupados (laderas del fondo) y bosquecillo del borde
    ['arbol', { dispersa: { n: 14, zona: [-34, -34, 40, -16], semilla: 21, separa: 4, escala: [0.8, 1.5] }, tipo: 'pino', alto: 9, color: '#1d8a54', tronco: '#5a3a4a' }],
    ['arbol', { dispersa: { n: 5, zona: [-26, 4, -15, 12], semilla: 22, separa: 4, escala: [0.9, 1.3] }, tipo: 'pino', alto: 7, color: '#177a4c', tronco: '#5a3a4a' }],
    ['arbol', { dispersa: { n: 5, zona: [14, 4, 26, 12], semilla: 23, separa: 4, escala: [0.9, 1.3] }, tipo: 'pino', alto: 8, color: '#22a060', tronco: '#5a3a4a' }],
    ['roca', { dispersa: { n: 9, zona: [-18, 4, 18, 13], semilla: 24, libre: [[-2, 3, 3], [3, 3, 3], [2, 1, 3]], separa: 3, escala: [0.5, 1.4] }, color: '#8a8fd0' }],
    ['arbusto', { dispersa: { n: 7, zona: [-20, 5, 20, 12], semilla: 25, libre: [[-2, 3, 3], [3, 3, 3]], separa: 3, escala: [0.8, 1.3] }, color: '#2aa05a' }],
    ['flores', { dispersa: { n: 5, zona: [-14, 4, 14, 10], semilla: 26, libre: [[-2, 3, 3], [3, 3, 3]], separa: 3 }, color: '#2aa05a', colores: ['#ffd23f', '#ff8ad8', '#ffffff'] }],
    // hileras lejanas de bueyes con fuego (decorado quieto) para el plano de «solo se ven luces»
    ...[-9, -6.2, -3.4, -0.6, 2.2, 5, 7.8, 10.6].map((x, i) => ['bueyfuego', { en: [x, 0, -9.2 - (i % 2) * 1.1], id: 'f' + (i + 1), llama: true, anda: 0, escala: 0.95 }]),
    // los bueyes
    ...bueyes,
  ],
  banco: {
    centro: [0, 0, -2], amplitud: 14,
    figurantes: [[3, 0, 3], [-2, 0, 3]],
    camaras: [
      // 1 y 10: general bajo desde z=14 sobre el rebaño
      { a: [2, 1, -3.5], alto: 14, apunta: 0.5, lado: 0, altura: 4, focal: 30 },
      // 1: medio sobre Aníbal (mira a la derecha)
      { a: 'figurante1', plano: 'medio', lado: -14, altura: 3, focal: 40 },
      // 14 / 15: primer sobre el centinela
      { a: 'figurante2', plano: 'primer', lado: 10, altura: 0, focal: 50 },
      // 15: gran general desde atrás/alto sobre el rebaño subiendo
      { a: [0, 1, -3.5], alto: 34, apunta: 0.4, lado: 8, altura: 14, focal: 28 },
    ],
  },
};
