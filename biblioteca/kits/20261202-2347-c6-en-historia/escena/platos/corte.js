// Plató «corte»: el fondo del mar cortado de lado, como una pecera de libro de texto (planos 18, 19 y 20).
// Se mira desde +Z. La cara del corte está en z = 0,53 (el cristal del agua en z = 0,50). Superficie del agua en y = 0,6;
// cima de la cresta en y = 0; fondo del mar en y = −6; subsuelo en estratos hasta y = −16. Ancho del corte: 24 m.
// Al fondo, sobre el mar, la isla amurallada (la cresta va hacia ella) y dos barcos.
import '../piezas/corte-pecera.js';
import '../piezas/corte-cresta.js';
import '../piezas/corte-dique.js';
import '../piezas/corte-peces.js';
import '../piezas/corte-algas.js';
import '../piezas/corte-burbujas.js';
import '../piezas/corte-coral.js';
import { alturaCresta } from '../piezas/corte-cresta.js';

const LECHO = -6, CIMA = 0, AGUA = 0.6, FRENTE = 0.53;

/** Altura del fondo (la cresta o el lecho) en x. */
const sobre = (x) => LECHO + alturaCresta(x);
const en = (x, z, hunde = 0.04) => [x, sobre(x) - hunde, z];

// cámaras de los planos (también las del banco)
const CAM18 = { pos: [0, 3.2, 14], mira: [0, -2.4, 0], focal: 24 };
const CAM19 = { pos: [0.5, 0.85, 4.6], mira: [0, 0.75, 0], focal: 50 };
const CAM20 = { pos: [0, 1.4, 12], mira: [0, -1.2, 0], focal: 28 };

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 15, el: 58, fuerza: 0.6, color: [0.78, 0.88, 1.0], luna: false },
    ambiente: { cielo: [0.3, 0.4, 0.78], suelo: [0.16, 0.17, 0.42] },
    cielo: { arriba: '#1b4bb4', medio: '#3d86e2', horizonte: '#a6dbff', disco: '#fff6d8', tamDisco: 2.2, halo: 0.6, estrellas: 0 },
    niebla: { color: '#79b2ec', cerca: 60, lejos: 460 },
    nubes: { luz: '#ffffff', sombra: '#bccaf2' },
    fondo: { tinte: '#6f8fd8', bruma: 0.45 },
  },
  cielo: { nubes: 8 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 30, base: -4, color: '#6f86c8', bruma: 0.55, semilla: 3 },
  ],
  marcas: {
    cresta_cima: [0, 0, 0],
    dique_arriba: [0, 1.6, -0.2],
    fondo: [-5.4, -6, -0.6],
    fondo_der: [5.4, -6, -0.6],
    superficie: [0, AGUA, 0],
    isla: [4, 6, -110],
  },
  piezas: [
    // --- la caja del corte: subsuelo, agua, paredes, superficie, rayos, charco de luz ---
    ['corte_pecera', { en: [0, 0, 0], fondo: 3, frente: FRENTE, superficie: AGUA, lecho: LECHO, charco: [0.4, 4.6, 2.6] }],
    ['mar', { en: [0, AGUA - 0.03, FRENTE - 150], ancho: 600, fondo: 300, color: '#2c8ee0' }],
    // --- lo de la historia ---
    ['corte_cresta', { en: [0, LECHO, FRENTE], id: 'cresta' }],
    ['corte_dique', { en: [0, CIMA, FRENTE], id: 'dique_corte', oculto: true }],
    // --- peces (los lados del corte y, por encima de la cima, detrás del dique) ---
    ['corte_peces', { en: [0, 0, 0], n: 3, zona: [-7.6, -4.1], alto: [-5.3, -4.2], hondo: [-2.4, -0.5], tam: 0.55, vel: 0.8, semilla: 2 }],
    ['corte_peces', { en: [0, 0, 0], n: 3, zona: [-7.6, -3.3], alto: [-3.2, -1.6], hondo: [-2.4, -0.5], tam: 0.45, vel: 1.0, semilla: 5, colores: ['#ffd23f', '#3fd0c9', '#ff8a1f'] }],
    ['corte_peces', { en: [0, 0, 0], n: 3, zona: [4.1, 7.6], alto: [-5.2, -4.0], hondo: [-2.4, -0.5], tam: 0.55, vel: 0.75, semilla: 7 }],
    ['corte_peces', { en: [0, 0, 0], n: 3, zona: [3.3, 7.6], alto: [-3.0, -1.4], hondo: [-2.4, -0.5], tam: 0.42, vel: 0.95, semilla: 9, colores: ['#ff5fa2', '#9b6bff', '#ffd23f'] }],
    ['corte_peces', { en: [0, 0, 0], n: 3, modo: 'cruza', zona: [-9, 9], alto: [0.17, 0.4], hondo: [-2.5, -1.9], tam: 0.32, vel: 0.75, semilla: 11, colores: ['#ff8a1f', '#3fd0c9', '#ffd23f'], id: 'peces_cima' }],
    // --- algas: en el fondo y subiendo por las faldas de la cresta ---
    ['corte_algas', { en: [-5.3, LECHO - 0.03, -0.5], alto: 2.0, n: 6, color: '#3fae5a', semilla: 1 }],
    ['corte_algas', { en: [5.6, LECHO - 0.03, -1.0], alto: 2.3, n: 6, color: '#3fae5a', color2: '#c8e04a', semilla: 3 }],
    ['corte_algas', { en: [-6.6, LECHO - 0.03, -2.2], alto: 2.8, n: 7, color: '#2f9a5a', semilla: 6 }],
    ['corte_algas', { en: [7.0, LECHO - 0.03, -2.3], alto: 2.6, n: 7, color: '#2f9a5a', semilla: 5 }],
    ['corte_algas', { en: en(-3.5, -0.7), alto: 1.2, n: 4, color: '#2fb59a', semilla: 2 }],
    ['corte_algas', { en: en(3.3, -1.3), alto: 1.1, n: 4, color: '#5cbf4a', semilla: 8 }],
    ['corte_algas', { en: en(-2.4, -2.2), alto: 0.8, n: 3, color: '#8bcf3a', semilla: 9 }],
    ['corte_algas', { en: en(2.3, -0.5), alto: 0.6, n: 3, color: '#2fb59a', semilla: 4 }],
    ['corte_algas', { en: [-1.0, CIMA - 0.03, -2.4], alto: 0.5, n: 3, color: '#5cbf4a', semilla: 10 }],
    // --- burbujas ---
    ['corte_burbujas', { en: [-5.9, LECHO, -1.0], alto: AGUA - LECHO - 0.08, n: 8, vel: 0.8, semilla: 1 }],
    ['corte_burbujas', { en: [5.0, LECHO, -1.6], alto: AGUA - LECHO - 0.08, n: 8, vel: 0.7, semilla: 2 }],
    ['corte_burbujas', { en: en(2.8, -0.9, 0), alto: AGUA - sobre(2.8) - 0.08, n: 5, vel: 0.6, radio: 0.07, semilla: 3 }],
    // --- rocas del fondo ---
    ['roca', { en: [-6.2, LECHO - 0.05, -1.4], tam: 1.3, color: '#8f86a8', musgo: true, semilla: 2 }],
    ['roca', { en: en(-4.3, -0.4, 0.08), tam: 0.6, color: '#9a8fb2', semilla: 4 }],
    ['roca', { en: [6.1, LECHO - 0.05, -0.5], tam: 1.0, color: '#8f86a8', musgo: true, semilla: 6 }],
    ['roca', { en: en(4.0, -2.2, 0.08), tam: 0.7, color: '#9a8fb2', semilla: 8 }],
    // --- coral y bichos del fondo ---
    ['corte_coral', { en: [-4.9, LECHO, -1.6], tipo: 'rama', tam: 1.2, color: '#ff6f9c', semilla: 1 }],
    ['corte_coral', { en: [4.8, LECHO, -0.6], tipo: 'rama', tam: 1.3, color: '#ff9a3c', semilla: 2 }],
    ['corte_coral', { en: [5.9, LECHO, -2.4], tipo: 'cerebro', tam: 1.1, color: '#e8d34a', semilla: 3 }],
    ['corte_coral', { en: [-5.8, LECHO, -0.3], tipo: 'cerebro', tam: 0.8, color: '#7fd35a', semilla: 4 }],
    ['corte_coral', { en: [-6.9, LECHO, -2.6], tipo: 'abanico', tam: 1.4, color: '#b06cff', semilla: 5 }],
    ['corte_coral', { en: [6.8, LECHO, -1.2], tipo: 'abanico', tam: 1.2, color: '#ff5fa2', semilla: 6 }],
    ['corte_coral', { en: [-4.6, LECHO, -0.25], tipo: 'estrella', tam: 1.1, color: '#ff7a3a', semilla: 7 }],
    ['corte_coral', { en: [5.3, LECHO, -0.2], tipo: 'estrella', tam: 1.0, color: '#ffd23f', semilla: 8 }],
    ['corte_coral', { en: [0.85, CIMA, -1.5], tipo: 'estrella', tam: 0.8, color: '#ff7a3a', semilla: 9 }],
    ['corte_coral', { en: [-0.6, CIMA, -1.7], tipo: 'concha', tam: 1.1, color: '#ffe2c4', semilla: 10 }],
    ['corte_coral', { en: en(-3.9, -1.9, 0.03), tipo: 'concha', tam: 1.1, color: '#ffc2d8', semilla: 11 }],
    ['jarra', { en: [6.6, LECHO + 0.12, -0.5], tipo: 'anfora', gira: [0, 20, 72], color: '#c96f4a' }],
    // --- sobre el mar, al fondo: la isla amurallada y dos barcos ---
    ['colina', { en: [4, AGUA - 0.2, -124], radio: 24, alto: 7, color: '#e2c27c' }],
    ['muralla', { en: [4, AGUA - 0.1, -108], largo: 30, alto: 8, grosor: 2, color: '#e8d6b0', adornos: false }],
    ['torre', { en: [-11.5, AGUA - 0.1, -108], radio: 2.6, alto: 11, color: '#e8d6b0', cuadrada: true, conTejado: false }],
    ['torre', { en: [19.5, AGUA - 0.1, -108], radio: 2.6, alto: 11, color: '#e8d6b0', cuadrada: true, conTejado: false }],
    ['torre', { en: [4, AGUA - 0.1, -108], radio: 2.2, alto: 12.5, color: '#e8d6b0', cuadrada: true, conTejado: false, bandera: '#8e3fb0' }],
    ['templo', { en: [9, 7.0, -124], color: '#f2ead8', tejado: '#c8573a', escala: 1.1 }],
    ['obelisco', { en: [-3, 6.6, -121], alto: 12, color: '#e8d6b0' }],
    ['barco', { en: [-26, AGUA, -70], color2: '#8e3fb0', escala: 1.2 }],
    ['barco', { en: [30, AGUA, -92], gira: 180, color2: '#2456c8' }],
  ],
  banco: {
    centro: [0, -2, 0],
    amplitud: 16,
    figurantes: [[0, 0, 0], [0, 1.6, -0.2]],
    camaras: [CAM18, CAM19, CAM20],
    corto: {
      reparto: {
        figurante1: { cuerpo: 'tubo', ropa: { color: '#c98f4a', patron: 'peto', cinturon: '#5b3a29' }, sombrero: 'casco', bigote: 'fino' },
        figurante2: { cuerpo: 'tunica', ropa: { color: '#d33a2c', patron: 'banda', color2: '#f2c230', cinturon: '#5b3a29' }, sombrero: 'corona', pelo: 'rizado', colorPelo: '#e0b040', cejas: 'gruesas' },
      },
      planos: [
        { plato: 'banco', de: 0, camara: { ...CAM18, empuje: 0 }, actores: {}, desenfoque: 0 },
        { plato: 'banco', de: 1, camara: { ...CAM19, empuje: 0 }, desenfoque: 0,
          actores: { figurante1: { en: 'cresta_cima', mira: 'der', pose: 'abajo', expresion: 'sorpresa' } } },
        { plato: 'banco', de: 2, camara: { ...CAM20, empuje: 0 }, desenfoque: 0,
          actores: { figurante2: { en: 'dique_arriba', mira: 'izq', pose: 'jarras', expresion: 'guino' } },
          alFotograma: (_, { piezas }) => { piezas.dique_corte.userData.caer(1); } },
      ],
    },
  },
};
