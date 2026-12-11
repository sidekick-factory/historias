// Cocina de casa a pleno día (plano 14). Sala 6 × 5 m: fondo en z = −2,5. Mesa con mantel en el centro, el tarro de miel
// y la fila de hormigas encima; encimera, fogón y nevera al fondo; ventana con sol.
import '../piezas/cocina-cazos.js';
import '../piezas/cocina-encimera.js';
import '../piezas/cocina-escoba.js';
import '../piezas/cocina-estante.js';
import '../piezas/cocina-fogon.js';
import '../piezas/cocina-frutero.js';
import '../piezas/cocina-hormigas.js';
import '../piezas/cocina-mantel.js';
import '../piezas/cocina-miel.js';
import '../piezas/cocina-nevera.js';
import '../piezas/cocina-olla.js';
import '../piezas/cocina-taza.js';

const M = 0.75;
export default {
  luz: { base: 'interior_calido', sol: { az: 150, el: 35 }, grado: { exposicion: 1.12 } },
  cielo: { nubes: 5 },
  sala: {
    ancho: 6, fondo: 5, alto: 3, pared: '#ffd84a', suelo: { tipo: 'baldosa', color: '#e9e2cf' }, techo: '#fff6dc',
    zocalo: '#3fb8a2', zocaloAlto: 0.12,
    huecos: [{ pared: 'fondo', x: -1.6, y: 1.25, ancho: 1.2, alto: 1.0 }],
  },
  fondos: [{ tipo: 'colinas', distancia: 80, alto: 20, base: -2 }, { tipo: 'pueblo', distancia: 40, alto: 8 }],
  marcas: { astro: [1.0, 0, 0.9], mesa: [0, M, 0], miel: [0.18, M, -0.04] },
  piezas: [
    ['mesa_simple', { en: [0, 0, 0], id: 'mesa_cocina', color: '#a56c3a' }],
    ['cocina_mantel', { en: [0, 0, 0] }],
    ['cocina_miel', { en: [0.18, M + 0.005, -0.04], id: 'miel' }],
    ['cocina_hormigas', { en: [0, M + 0.006, 0], id: 'hormigas' }],
    ['cocina_frutero', { en: [-0.45, M + 0.005, -0.25] }],
    ['cocina_taza', { en: [0.5, M + 0.005, 0.22] }],
    ['cocina_escoba', { en: [1.5, 0, 0.55], id: 'escoba', inclina: 12 }],
    ['silla', { en: [-0.95, 0, -0.1], gira: 90 }],
    ['silla', { en: [0, 0, -0.75] }],
    ['cocina_encimera', { en: [-1.6, 0, -2.19], ancho: 1.6, fregadero: 0 }],
    ['ventana', { en: [-1.6, 1.25, -2.5], ancho: 1.2, alto: 1.0, cortinas: '#e2434b' }],
    ['cocina_fogon', { en: [-0.35, 0, -2.18] }],
    ['cocina_olla', { en: [-0.5, 0.9, -2.25] }],
    ['cocina_olla', { en: [-0.2, 0.9, -2.1], tipo: 'tetera', color: '#3d7fd9' }],
    ['cocina_nevera', { en: [1.9, 0, -2.13] }],
    ['cocina_estante', { en: [-1.6, 2.35, -2.49] }],
    ['cocina_cazos', { en: [0.6, 2.0, -2.49] }],
    ['cocina_estante', { en: [2.99, 1.6, -0.6], gira: -90, semilla: 3 }],
    ['reloj_pared', { en: [0.6, 2.6, -2.49], radio: 0.22 }],
    ['maceta', { en: [2.5, 0, 1.6], semilla: 4 }],
    ['planta', { en: [-2.6, 0, 1.0], semilla: 2 }],
    ['alfombra', { en: [0, 0.012, 0.1], ancho: 2.2, largo: 2.0, redonda: true, color: '#e2434b' }],
    ['cuadro', { en: [-2.99, 1.7, -0.6], gira: 90, tipo: 'paisaje', semilla: 6 }],
    ['cubo', { en: [-2.4, 0, -1.6] }],
  ],
  banco: {
    centro: [0, 0.75, 0], amplitud: 5,
    figurantes: [[1.0, 0, 0.9], [-2.0, 0, 1.5]],
    camaras: [
      { pos: [-0.25, 1.02, 0.85], mira: [0.1, 0.78, -0.02], focal: 30 },
      { a: 'miel', plano: 'detalle', lado: -10 },
      { pos: [0.5, 1.4, 3.6], mira: [0.5, 1.0, 0.3], focal: 30 },
    ],
  },
};
