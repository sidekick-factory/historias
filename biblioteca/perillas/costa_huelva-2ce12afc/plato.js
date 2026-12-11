// costa-huelva — la costa de Huelva: mar abierto, playa con barca varada, faro y pueblo al otro lado de la bahía (Huelva, España, 1943)
import '../piezas/costahuelva-submarino.js';
import '../piezas/costahuelva-orilla.js';
import '../piezas/costahuelva-barca.js';
import '../piezas/costahuelva-faro.js';
import '../piezas/costahuelva-pueblo.js';
import '../piezas/costahuelva-aperos.js';

// La tierra acaba en z = -2.8 (línea de espuma). Al norte de ahí (−Z) todo es mar. Los personajes de la playa están en z de −1 a +1.
export default {
  luz: 'noche',
  cielo: { nubes: 10 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 520, alto: 34, base: -3, color: '#35604f', color2: '#274a3d', bruma: 0.62, semilla: 4, repite: 3, arboles: false },
  ],
  marcas: {
    // playa (planos 13-14)
    orilla: [0, 0, -1], pescador: [-1, 0, 1], oficial: [-1.4, 0, 0.5], espia: [1.5, 0, 0.5], hallazgo: [0.5, 0, -1],
    linea_agua: [0, 0, -2.8],
    // mar (plano 12)
    sub: [-5, 0, -14], agua_cae: [-3.5, 0, -10], cubierta: [-3.6, 1.0, -13.5], costa: [28, 3, -76], faro_luz: [16, 18, -60],
  },
  piezas: [
    // --- el mar y la playa
    ['mar', { en: [0, 0, -2.9 - 450], ancho: 1500, fondo: 900, color: '#1a68b8', velocidad: 0.55 }],
    ['costahuelva_orilla', { en: [0, 0, -2.8], ancho: 420, fondo: 60 }],
    // --- el submarino y su espuma
    ['costahuelva_submarino', { en: [-5, 0, -14], id: 'submarino' }],
    // --- el pueblo al otro lado de la bahía y el cabo con el faro
    ['costahuelva_pueblo', { en: [28, 0, -78], largo: 110, id: 'pueblo' }],
    ['costahuelva_faro', { en: [16, 0, -60], escala: 1.25, id: 'faro' }],
    // --- la playa: barca, redes, aperos
    ['costahuelva_barca', { en: [-3.1, 0, -1.4], gira: [0, 6, 0], id: 'barca' }],
    ['costahuelva_red', { en: [3.6, 0, -0.1], gira: [0, -14, 0], largo: 3.0, alto: 1.5, id: 'red_tendida' }],
    ['costahuelva_red', { en: [-8.2, 0, 1.2], gira: [0, 10, 0], largo: 2.6, alto: 1.3, color: '#c9a05a' }],
    ['barril', { en: [5.0, 0, -1.9], color: '#a9703c', alto: 0.9 }],
    ['barril', { en: [5.7, 0, -1.4], color: '#2a6fb5', alto: 0.9 }],
    ['caja', { en: [6.4, 0, -2.0], tam: [0.9, 0.5, 0.6], tipo: 'madera', gira: 20 }],
    ['caja', { en: [6.4, 0.5, -2.0], tam: [0.7, 0.4, 0.5], tipo: 'madera', gira: -10 }],
    ['cubo', { en: [-5.8, 0, 0.3], color: '#d63a2b', agua: false }],
    ['cubo', { en: [2.4, 0, 1.6], color: '#2a6fb5', agua: '#4a9fe0' }],
    ['escalera_mano', { en: [-7.6, 0, -2.0], gira: [0, 90, 0], alto: 2.2 }],
    ['costahuelva_ancla', { en: [2.6, 0, 2.4], gira: [0, -25, 0] }],
    ['costahuelva_aro', { en: [-2.4, 0, 2.8] }],
    ['costahuelva_conchas', { en: [1.4, 0, -2.0], semilla: 2 }],
    ['costahuelva_conchas', { en: [-4.4, 0, -0.2], semilla: 5 }],
    ['costahuelva_conchas', { en: [-0.2, 0, 2.2], semilla: 7 }],
    ['arbusto', { en: [1.7, 0, -1.7], alto: 0.25, color: '#4a6a3a' }],
    ['arbusto', { en: [-0.3, 0, -1.9], alto: 0.2, color: '#5a5a2f' }],
    ['barril', { en: [-6.4, 0, -0.2], color: '#a9703c', alto: 0.85 }],
    ['caja', { en: [-9.4, 0, 0.5], tam: [0.8, 0.5, 0.6], tipo: 'madera', gira: 15 }],
    ['cubo', { en: [-9.4, 0.5, 0.5], color: '#e8892b', agua: false }],
    ['tronco', { en: [-6.6, 0, 2.6], largo: 2.4, gira: [0, 8, 0] }],
    ['tronco', { en: [8.6, 0, 1.6], largo: 2.2, gira: [0, -14, 0] }],
    // --- rocas y espuma
    ['roca', { en: [-10.5, 0, -4.2], tam: 3.0, color: '#7f6f8e', semilla: 3 }],
    ['roca', { en: [-12.4, 0, -6.2], tam: 2.0, color: '#6f6188', semilla: 5 }],
    ['roca', { en: [-8.6, 0, -6.4], tam: 1.3, color: '#8d7da0', semilla: 8 }],
    ['roca', { en: [6.4, 0, -6.0], tam: 1.9, color: '#7f6f8e', semilla: 11 }],
    ['roca', { en: [7.4, 0, -8.8], tam: 1.2, color: '#8d7da0', semilla: 12 }],
    ['roca', { en: [2.6, 0, -9.5], tam: 0.9, color: '#6f6188', semilla: 14 }],
    ['roca', { en: [10.4, 0, -2.6], tam: 2.4, color: '#8a7a66', semilla: 2 }],
    ['roca', { en: [12.4, 0, -1.0], tam: 1.5, color: '#9a8a74', semilla: 6 }],
    ['roca', { en: [-13.8, 0, -1.2], tam: 2.6, color: '#8a7a66', semilla: 9 }],
    ['roca', { en: [-4.9, 0, 3.6], tam: 0.9, color: '#9a8a74', semilla: 15 }],
    ['roca', { en: [1.6, 0, 3.2], tam: 0.7, color: '#8a7a66', semilla: 16 }],
    ['roca', { en: [-1.6, 0, -5.4], tam: 0.8, color: '#6f6188', semilla: 21 }],
    ['roca', { en: [1.9, 0, -7.0], tam: 0.6, color: '#8d7da0', semilla: 22 }],
    ['costahuelva_espuma', { en: [-1.6, 0, -5.4], radio: 0.9 }],
    ['costahuelva_espuma', { en: [1.9, 0, -7.0], radio: 0.7 }],
    ['costahuelva_espuma', { en: [-10.5, 0, -4.2], radio: 2.6 }],
    ['costahuelva_espuma', { en: [-12.4, 0, -6.2], radio: 1.8 }],
    ['costahuelva_espuma', { en: [-8.6, 0, -6.4], radio: 1.2 }],
    ['costahuelva_espuma', { en: [6.4, 0, -6.0], radio: 1.8 }],
    ['costahuelva_espuma', { en: [7.4, 0, -8.8], radio: 1.2 }],
    ['costahuelva_espuma', { en: [2.6, 0, -9.5], radio: 0.9 }],
    // --- balizas en el mar
    ['costahuelva_boya', { en: [12, 0.03, -26] }],
    ['costahuelva_boya', { en: [-16, 0.03, -34], luz: false }],
    // --- dunas, pinos, matas
    ['colina', { en: [-16, -0.1, 6], radio: 8, alto: 2.2, color: '#d8b274', fondo: 0.8 }],
    ['colina', { en: [15, -0.1, 7], radio: 9, alto: 2.6, color: '#d8b274', fondo: 0.8 }],
    ['arbol', { en: [-13, 0, 4.5], tipo: 'pino', alto: 7, color: '#3c7f3f', semilla: 2 }],
    ['arbol', { en: [14.5, 0, 5], tipo: 'pino', alto: 8, color: '#3c7f3f', semilla: 4 }],
    ['arbol', { en: [11, 0, 8], tipo: 'pino', alto: 6, color: '#4f9448', semilla: 7 }],
    ['arbusto', { en: [-5.2, 0, 4.2], alto: 0.9, color: '#6f9a3a', flores: '#f4efe0' }],
    ['arbusto', { en: [6.2, 0, 4.4], alto: 1.0, color: '#5f8f3a' }],
    ['hierba', { dispersa: { n: 22, zona: [-14, 3.2, 14, 7], semilla: 6, libre: [[0, 3.6, 2.5]], separa: 1.1, escala: [0.8, 1.3] }, color: '#9bb04a' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1, -6], amplitud: 14,
    figurantes: [[-1, 0, 1], [0.5, 0, -1]],
    camaras: [
      // plano 12 (noche): general bajo del submarino, panorámica a las luces de la costa
      { pos: [1.4, 0.9, -1.7], mira: [-3.4, 2.2, -13.0], focal: 24 },
      { pos: [1.4, 0.9, -1.7], mira: [22, 6, -66], focal: 35 },
      // plano 13 (amanecer): americano del pescador; plano 14: medio de los dos
      { a: [-1, 0.9, 1], alto: 2.9, lado: 12, focal: 40, altura: 4 },
      { a: [0.05, 0.9, 0.5], alto: 3.0, lado: -10, focal: 40, altura: 3 },
      { pos: [5.5, 2.0, 6.5], mira: [-1.5, 1.0, -6], focal: 28 },
    ],
  },
};
