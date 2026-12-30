// Plató campo: un campo y granja de Iowa, EE. UU., 1925: patio de tierra con la mesa de feria de Oscar (cartel CUOTA DRAKE, hucha), el retrato de Drake en caballete, el cofre del tesoro, el buzón amarillo, granero rojo con silo, casa de granja con porche, molino de bomba, trigales y colinas.
import '../piezas/campo-granero.js';
import '../piezas/campo-silo.js';
import '../piezas/campo-casa.js';
import '../piezas/campo-bomba.js';
import '../piezas/campo-caballete.js';
import '../piezas/campo-cofre.js';
import '../piezas/campo-mesa.js';
import '../piezas/campo-extras.js';
import '../piezas/sobres.js';

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'colinas', distancia: 360, alto: 78, base: -4, semilla: 4, bruma: 0.35 },
    { tipo: 'colinas', distancia: 250, alto: 40, base: -3, semilla: 9, color: '#5fa648', bruma: 0.15 },
    { tipo: 'bosque', distancia: 150, alto: 15, base: -1, semilla: 2 },
  ],
  marcas: {
    centro: [0, 0, -1], oscar: [0, 0, -1.8], mesa: [0, 0, -1.0], hiram: [-1.0, 0, 0.4], vecino: [1.3, 0, 0.5],
    buzon: [3.4, 0, 0.3], cofre: [-3.4, 0, -2.2], retrato: [3.2, 0, -2.6], porche: [-1.0, 0, 0.4],
    cola_ini: [-9, 0, 1.2], cola_fin: [-2.4, 0, 0.2],
  },
  piezas: [
    // --- suelo: el patio de tierra y el camino al granero
    ['camino', { en: [0, 0.015, -1.4], gira: 90, largo: 40, ancho: 7, textura: 'tierra' }],
    ['camino', { en: [3.0, 0.02, -6.4], largo: 7, ancho: 4.4, textura: 'tierra' }],
    // --- el fondo grande: granero, silo, casa, molino
    ['campo-granero', { en: [3, 0, -12], id: 'granero' }],
    ['campo-silo', { en: [10.2, 0, -12], id: 'silo' }],
    ['campo-casa', { en: [-7.8, 0, -5.6], id: 'casa' }],
    ['campo-bomba', { en: [-5.0, 0, -12.8], gira: 14, lado: -1, id: 'molino' }],
    ['cartel', { tipo: 'pared', texto: 'SE VENDE', ancho: 2.5, altoCartel: 1.0, fondo: '#f7f1e2', colorTexto: '#d62f2f', en: [-0.5, 2.1, -8.44], gira: [0, 0, -5], id: 'cartel_vende' }],
    // --- trigales
    ['trigal', { fila: { desde: [-20, 0, -19.5], hasta: [20, 0, -19.5], n: 6 }, color: '#dcae40', alto: 0.9 }],
    ['trigal', { fila: { desde: [-18, 0, -25], hasta: [22, 0, -25], n: 6 }, color: '#e6bc4c', semilla: 3 }],
    ['trigal', { fila: { desde: [10.5, 0, -5.2], hasta: [10.5, 0, 4.8], n: 3 }, color: '#e2b244', semilla: 2 }],
    ['trigal', { fila: { desde: [18.5, 0, -5.2], hasta: [18.5, 0, 4.8], n: 3 }, color: '#d9a83c', semilla: 5 }],
    ['trigal', { fila: { desde: [-21, 0, -6], hasta: [-21, 0, 4], n: 3 }, color: '#e2b244', semilla: 6 }],
    ['trigal', { fila: { desde: [-3.5, 0, -17], hasta: [-14, 0, -17], n: 2 }, color: '#e8c050', semilla: 8 }],
    // --- vallas
    ['valla', { en: [5.3, 0, -1.2], gira: 90, largo: 4 }],
    ['valla', { en: [5.3, 0, 2.8], gira: 90, largo: 4 }],
    ['valla', { en: [5.3, 0, -5.2], gira: 90, largo: 4 }],
    ['valla', { en: [5.3, 0, 6.8], gira: 90, largo: 4 }],
    ['valla', { en: [-9.5, 0, -1.7], largo: 4 }],
    ['valla', { en: [-13.5, 0, -1.7], largo: 4 }],
    ['valla', { en: [-17.2, 0, 1.2], gira: 90, largo: 4 }],
    // --- árboles y matas
    ['arbol', { en: [-17, 0, -9], alto: 9, semilla: 3, id: 'roble' }],
    ['arbol', { en: [15.5, 0, -11], alto: 8, semilla: 5 }],
    ['arbol', { en: [-16.5, 0, 5], alto: 7, semilla: 7 }],
    ['arbol', { en: [14.5, 0, 6], alto: 6.5, semilla: 2 }],
    ['arbol', { en: [-2, 0, -17.5], alto: 7.5, semilla: 8 }],
    ['arbol', { en: [19.5, 0, -4], alto: 7, semilla: 11 }],
    ['arbusto', { en: [-10.3, 0, -3.2], flores: '#ff5d73' }],
    ['arbusto', { en: [-4.0, 0, -4.1], flores: '#ffd23f', semilla: 2 }],
    ['arbusto', { en: [5.0, 0, -9.8], semilla: 3 }],
    ['flores', { en: [-6.2, 0, -3.5], n: 14 }],
    ['flores', { en: [-8.9, 0, -3.5], n: 14 }],
    ['flores', { en: [-5.0, 0, 3.2], n: 12, semilla: 2 }],
    ['flores', { en: [2.4, 0, 3.4], n: 12, semilla: 3 }],
    ['hierba', { dispersa: { n: 26, zona: [-14, -6, 14, 6], semilla: 3, libre: [[0, -1, 5], [-5.5, 0.8, 5]], separa: 2.5 } }],
    ['hierba', { fila: { desde: [-14, 0, 2.5], hasta: [14, 0, 2.5], n: 14 }, alto: 0.4 }],
    ['hierba', { fila: { desde: [-13, 0, 4.2], hasta: [13, 0, 4.2], n: 10 }, alto: 0.45, semilla: 4 }],
    ['flores', { en: [8.4, 0, 3.4], n: 12, semilla: 4 }],
    ['flores', { en: [-10.5, 0, 3.6], n: 12, semilla: 5 }],
    ['arbusto', { en: [11, 0, 3.8], semilla: 4, flores: '#ffffff' }],
    ['arbusto', { en: [-12.5, 0, 2.6], semilla: 5 }],
    ['roca', { en: [6.4, 0, 3.6], tam: 0.7, musgo: true }],
    ['roca', { en: [-4.8, 0, 3.3], tam: 0.5, semilla: 3 }],
    // --- la mesa de Oscar y su feria
    ['campo-mesa', { en: [0, 0, -1.0], id: 'mesa_oscar' }],
    ['cartel', { tipo: 'pared', texto: 'CUOTA DRAKE', ancho: 1.55, altoCartel: 0.42, fondo: '#f2c230', colorTexto: '#b3202c', en: [0, 0.5, -0.455], id: 'cartel_cuota' }],
    ['hucha', { en: [-0.55, 0.8, -1.0], tam: 0.45, id: 'hucha' }],
    ['sobres', { en: [0.5, 0.8, -1.05], n: 7, tam: 1.1 }],
    ['saco_dinero', { en: [0.82, 0.8, -1.3], alto: 0.45, abierto: true }],
    ['libros', { en: [-0.05, 0.8, -1.25], n: 3 }],
    ['silla', { en: [0.0, 0, -2.4], gira: 0 }],
    ['barril', { en: [-1.9, 0, -2.2], alto: 0.9 }],
    // --- el retrato de Drake y el cofre
    ['campo-caballete', { en: [3.2, 0, -2.6], gira: -8, id: 'retrato_drake' }],
    ['campo-cofre', { en: [-3.4, 0, -2.2], gira: 16, id: 'cofre' }],
    // --- el buzón
    ['buzon', { en: [3.4, 0, 0.3], escala: 1.2, id: 'buzon' }],
    ['hierba', { en: [3.0, 0, 0.1], alto: 0.35 }],
    ['hierba', { en: [3.8, 0, 0.6], alto: 0.3, semilla: 2 }],
    // --- vida de granja
    ['campo-carreta', { en: [7.2, 0, -7.2], gira: -12 }],
    ['campo-paca', { en: [-2.4, 0, -7.4], n: 6, gira: 8 }],
    ['campo-paca', { en: [1.2, 0, -7.0], n: 1, gira: 20 }],
    ['barril', { en: [1.9, 0, -7.4] }],
    ['saco', { en: [-1.0, 0, -7.1] }],
    ['caja', { en: [0.2, 0, -7.2], tam: 0.7 }],
    ['tocon', { en: [-5.3, 0, -1.0], hacha: true }],
    ['cubo', { en: [-11.0, 0, -0.3] }],
    ['campo-gallina', { en: [-2.6, 0, -0.9], gira: 0, color: '#d9a066' }],
    ['campo-gallina', { en: [2.1, 0, -3.5], gira: 180, escala: 0.9 }],
    ['campo-gallina', { en: [4.4, 0, -1.4], gira: 0, escala: 1.1, color: '#b8561f' }],
    ['campo-gallina', { en: [-6.6, 0, -2.3], gira: 180, color: '#d9a066' }],
  ],
  multitudes: {
    cola: {
      tipo: 'fila', en: [-9, 0, 1.2], hasta: [-2.4, 0, 0.2], n: 10, mira: 'der', accion: 'quieto', variantes: 8, semilla: 4, desorden: 0.5,
      base: { ropa: { color: '#3f66b5', patron: 'peto', color2: '#f4f0e6' }, sombrero: 'sombrero', cejas: 'gruesas', variantes: { sombreros: ['sombrero'], colores: ['#3f66b5', '#4a74c4', '#35569c'] } },
      estado: { pose: 'abajo', expresion: 'contento' },
    },
  },
  banco: {
    centro: [0, 0, -1], amplitud: 12,
    figurantes: [[-1.0, 0, 0.4], [1.3, 0, 0.5]],
    camaras: [
      { a: [-2.2, 1.1, -0.4], alto: 6.2, apunta: 0.5, lado: -24, altura: 6, focal: 32 },                    // 1 conjunto mesa y fila
      { a: 'retrato_drake', alto: 2.1, lado: 8, focal: 50 },                                                // 2 detalle retrato
      { a: [0, 1.2, -1.8], plano: 'medio', focal: 40 },                                                     // 3 medio de Oscar
      { a: 'figurante1', plano: 'primer', lado: 28, focal: 50 },                                            // 4 primer de Hiram
      { a: 'cofre', alto: 2.0, lado: -6, altura: 20, apunta: 0.5, focal: 45 },                                           // 5 detalle cofre
      { a: [0, 1.0, -0.9], alto: 2.8, lado: 12, focal: 40 },                                                // 6 medio de la mesa
      { a: [0.15, 1.0, 0.45], alto: 2.7, focal: 40 },                                                       // 7 medio de los dos
      { pos: [-3.2, 0.9, 3.6], mira: [0.8, 2.8, -8.5], focal: 26 },                                         // 13 general bajo del granero
      { a: 'buzon', alto: 2.8, lado: 25, apunta: 0.5, focal: 40 },                                          // 14 medio del buzón
      { a: 'cofre', plano: 'medio', lado: -10, focal: 40 },                                                 // 22 medio del cofre
    ],
  },
};
