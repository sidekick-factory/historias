// sicilia — una playa de Sicilia en el desembarco aliado de la Operación Husky (Sicilia, Italia, 1943)
import '../piezas/sicilia-lancha.js';
import '../piezas/sicilia-agave.js';
import '../piezas/sicilia-cabo.js';
import '../piezas/sicilia-humo.js';
import '../piezas/sicilia-arena.js';

const ORILLA = -4;      // z de la línea de agua
export default {
  luz: { base: 'amanecer', sol: { az: 82, el: 10, color: [1.0, 0.62, 0.38], fuerza: 1.35 },
    cielo: { arriba: '#7a74cf', medio: '#ff9878', horizonte: '#ffc46e', disco: '#fff2c0', tamDisco: 4.2, halo: 1.0 },
    niebla: { color: '#ffbb94', cerca: 30, lejos: 380 }, fondo: { tinte: '#ffb08a', bruma: 0.4 } },
  cielo: { nubes: 18 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 560, alto: 70, base: -8, color: '#b5546e', color2: '#e0806a', bruma: 0.3 },
  ],
  marcas: {
    orilla: [0, 0, ORILLA],
    lanchas: [-3, 0, -10],
    templo: [6, 2, -22],
    tropa: [-1.2, 0, -7.2],
  },
  piezas: [
    // --- el mar y la playa
    ['mar', { en: [0, 0, ORILLA - 150], ancho: 700, fondo: 300, color: '#1678e0', velocidad: 0.8, id: 'mar' }],
    ['sicilia_arena', { en: [0, 0, ORILLA], id: 'arena' }],
    // --- las lanchas, de proa a la orilla (la rampa baja)
    ['sicilia_lancha', { en: [-3.6, 0, -10.8], gira: 26, id: 'lancha1' }],
    ['sicilia_lancha', { en: [1.6, 0, -9.2], gira: -20, id: 'lancha2', rampa: 28 }],
    // --- el cabo con el templo griego
    ['sicilia_cabo', { en: [9, 0, -24], id: 'cabo' }],
    ['templo', { en: [6, 2, -22], ancho: 9, fondo: 10, alto: 5, columnas: 6, color: '#f3e3c3', tejado: '#d0643c', id: 'templo' }],
    ['columna', { en: [-0.6, 2, -17], alto: 4.4, rota: true, color: '#f0dfc0' }],
    ['columna', { en: [-2.2, 2, -19.5], alto: 3.8, rota: true, color: '#ecd9b8', gira: 30 }],
    ['columna', { en: [14.6, 2, -18.5], alto: 4.0, rota: true, color: '#f0dfc0' }],
    ['columna', { en: [12.5, 2, -17.6], alto: 3.0, rota: true, color: '#ecd9b8', gira: 70 }],
    ['roca', { en: [-1.5, 2, -15.5], tam: 1.6, color: '#d9c29a', semilla: 3 }],
    ['roca', { en: [16.5, 2, -22], tam: 1.9, color: '#d9c29a', semilla: 4 }],
    ['sicilia_agave', { en: [3.5, 2, -15.6], alto: 1.4, semilla: 2 }],
    ['sicilia_agave', { en: [10, 2, -16.2], alto: 1.2, semilla: 5 }],
    ['cactus', { en: [14, 2, -26], alto: 2.4, flor: true }],
    ['arbusto', { en: [0.5, 2, -23], alto: 1.2, color: '#9a9a3e' }],
    ['arbusto', { en: [13, 2, -22], alto: 1.4, color: '#8aa044' }],
    // --- el resto de la flotilla, más atrás
    ['sicilia_lancha', { en: [-14, 0, -24], gira: 8, rampa: 10 }],
    ['sicilia_lancha', { en: [-22, 0, -33], gira: -5, rampa: 10 }],
    ['sicilia_lancha', { en: [-8, 0, -40], gira: 12, rampa: 10 }],
    ['sicilia_lancha', { en: [-30, 0, -50], gira: -10, rampa: 10 }],
    ['sicilia_lancha', { en: [4, 0, -56], gira: 5, rampa: 10 }],
    ['arbol', { en: [2.5, 2, -26], tipo: 'pino', alto: 7, color: '#2f6b3a', semilla: 2 }],
    ['arbol', { en: [15.5, 2, -20], tipo: 'pino', alto: 8, color: '#2f6b3a', semilla: 5 }],
    ['arbol', { en: [-3.4, 2, -25], tipo: 'pino', alto: 6, color: '#37753a', semilla: 7 }],
    // --- costa lejana de la izquierda con humo
    ['sicilia_cabo', { en: [-22, 0, -92], radio: 24, alto: 3.2, id: 'costa_lejos' }],
    ['sicilia_humo', { en: [-20, 3.2, -92], alto: 34, ancho: 2.4, color: '#5d4f63', color2: '#7a6674' }],
    ['sicilia_humo', { en: [-30, 3.2, -88], alto: 22, ancho: 1.8, color: '#5d4f63', color2: '#7a6674' }],
    ['sicilia_humo', { en: [40, 0, -150], alto: 46, ancho: 4, color: '#5d4f63', color2: '#7a6674' }],
    // --- primer término: la playa
    ['roca', { en: [-9, 0, 3], tam: 2.4, color: '#caa56a', semilla: 5 }],
    ['roca', { en: [-10.6, 0, 1.6], tam: 1.3, color: '#d1af78', semilla: 8 }],
    ['roca', { en: [10, 0, 5], tam: 2.0, color: '#caa56a', semilla: 9 }],
    ['roca', { en: [-5.5, 0, -2.2], tam: 0.9, color: '#8a8590', semilla: 2 }],
    ['roca', { en: [6.8, 0, -3], tam: 1.1, color: '#8a8590', semilla: 6 }],
    ['sicilia_agave', { en: [-7.2, 0, 4.2], alto: 1.6, semilla: 1 }],
    ['sicilia_agave', { en: [8.4, 0, 2.4], alto: 1.4, semilla: 3 }],
    ['sicilia_agave', { en: [-13, 0, 6], alto: 1.8, semilla: 7 }],
    ['sicilia_agave', { en: [13.5, 0, 7.5], alto: 1.5, semilla: 11 }],
    ['cactus', { en: [-11.5, 0, 9], alto: 2.8, flor: true }],
    ['cactus', { en: [11.5, 0, 12], alto: 2.4, flor: true }],
    ['arbusto', { en: [-5, 0, 6], alto: 0.8, color: '#9a9a3e' }],
    ['arbusto', { en: [4.6, 0, 7.4], alto: 0.9, color: '#8aa044' }],
    ['arbusto', { en: [0, 0, 11], alto: 0.9, color: '#b0a048' }],
    ['hierba', { dispersa: { n: 14, zona: [-20, 2, 20, 16], semilla: 4, libre: [[0, 0, 3]], separa: 3, escala: [1, 1.8] }, color: '#b6a548' }],
    ['tronco', { en: [4.5, 0, 3.4], gira: 8, largo: 2.8, color: '#a88860' }],
    ['tronco', { en: [-8.4, 0, 0.2], gira: -12, largo: 2.2, color: '#a88860' }],
    ['roca', { en: [1.5, 0, 2.6], tam: 0.7, color: '#8a8590', semilla: 14 }],
    ['sicilia_agave', { en: [-3.4, 0, 3.2], alto: 0.9, semilla: 9, espiga: false }],
    ['sicilia_agave', { en: [3.4, 0, 1.5], alto: 1.1, semilla: 13, espiga: false }],
    ['sicilia_agave', { en: [5.6, 0, 2.6], alto: 1.4, semilla: 4 }],
    ['roca', { en: [-1.4, 0, 1.0], tam: 0.5, color: '#8a8590', semilla: 21 }],
    ['roca', { en: [0.6, 0, 3.8], tam: 0.9, color: '#caa56a', semilla: 22 }],
    ['saco', { en: [-5.4, 0, 2.2], alto: 0.7 }],
    ['saco', { en: [-4.6, 0, 2.5], alto: 0.7, tumbado: true }],
    ['arbusto', { en: [-1, 0, 4.6], alto: 0.6, color: '#b0a048' }],
    ['caja', { en: [-3, 0, 5.4], tam: 0.8, tipo: 'madera', color: '#7d8e55' }],
    ['caja', { en: [-2.1, 0, 5.8], tam: [0.7, 0.5, 0.7], tipo: 'madera', color: '#6b7a4a' }],
    ['saco', { en: [2.4, 0, 6.2], alto: 0.7, tumbado: true }],
    ['saco', { en: [3.2, 0, 6.5], alto: 0.7 }],
    ['arbusto', { dispersa: { n: 6, zona: [-30, 10, 30, 40], semilla: 8, libre: [[0, 12, 5]], separa: 6, escala: [0.8, 1.4] }, color: '#a09a44' }],
    ['roca', { dispersa: { n: 7, zona: [-34, 14, 34, 40], semilla: 12, libre: [[0, 10, 9], [0, 4, 8]], separa: 5, escala: [0.8, 2.0] }, color: '#c9a468' }],
    ['cactus', { dispersa: { n: 4, zona: [-30, 14, 30, 36], semilla: 3, libre: [[0, 12, 6]], separa: 8, escala: [0.9, 1.5] } }],
  ],
  multitudes: {
    aliados: {
      tipo: 'formacion', en: [-1.2, 0, -7.2], filas: 4, columnas: 8, separa: [0.95, 1.1], accion: 'marcha', mira: 'der',
      variantes: 6, semilla: 7, desorden: 0.2, mueve: { vel: [0, 0, 1.7], desde: 49.45 },
      base: { ropa: { color: '#8a8f4a', patron: 'liso', cinturon: '#4a4a30' }, sombrero: 'casco', colorSombrero: '#4f8a3a', colorSombrero2: '#3a6a2c', variantes: { colores: ['#8a8f4a', '#7a8442', '#98995a'] } },
      estado: { pose: 'arriba', expresion: 'grito' },
    },
  },
  banco: {
    centro: [-1, 0, -9], amplitud: 18,
    figurantes: [[-5.5, 0, -2.5], [4, 0, -1.5]],
    camaras: [
      { pos: [-4, 1.0, 5.5], mira: [-1, 2.6, -14], focal: 20 },
      { pos: [-2, 1.1, 2.5], mira: [-1.5, 1.8, -9], focal: 26 },
      { pos: [-6, 5, 14], mira: [2, 2.5, -14], focal: 26 },
    ],
  },
};
