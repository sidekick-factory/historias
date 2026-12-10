// Plató «mar»: Pacífico abierto con flota. Luz declarada: atardecer (cada plano elige la suya: dia, amanecer, atardecer).
import '../piezas/portaaviones.js';
import '../piezas/mar-bote.js';
import '../piezas/mar-islote.js';
import '../piezas/mar-espuma.js';

const jap = (id, x, fuego = false) => ['portaaviones', { id, en: [x, 0, -6], nacion: 'jp', fuego, escala: 0.4 }];
const usa = (id, x) => ['portaaviones', { id, en: [x, 0, -14], nacion: 'us', escala: 0.4 }];

export default {
  luz: 'atardecer',
  cielo: { nubes: 16 },
  suelo: { textura: { tipo: 'agua', color: '#2b86d6' }, y: -0.4 },
  fondos: [],
  marcas: {
    jap1: [-9, 0, -6], jap2: [-3, 0, -6], jap3: [3, 0, -6], jap4: [9, 0, -6],
    usa1: [-7, 0, -14], usa2: [0, 0, -14], usa3: [7, 0, -14],
    bote: [0, 0, 0.4], islote: [14, 0, -30],
  },
  piezas: [
    ['mar', { en: [0, 0, -60], ancho: 400, fondo: 300, color: '#2b86d6' }],
    ['mar_islote', { id: 'islote', en: [14, 0, -30], ancho: 20 }],
    jap('jap1', -9), jap('jap2', -3), jap('jap3', 3), jap('jap4', 9),
    jap('jap1f', -9, true), jap('jap2f', -3, true), jap('jap3f', 3, true), jap('jap4f', 9, true),
    usa('usa1', -7), usa('usa2', 0), usa('usa3', 7),
    ['mar_espuma', { dispersa: { n: 26, zona: [-40, -40, 40, 12], semilla: 3, libre: [[0, -10, 9], [0, 0.4, 3]], separa: 6, escala: [0.9, 1.8], gira: true } }],
    ['mar_bote', { id: 'bote', en: [0, 0, 0.4] }],
  ],
  montar(plato) {
    for (const k of ['jap1f', 'jap2f', 'jap3f', 'jap4f']) plato.piezas[k].visible = false;
  },
  banco: {
    centro: [0, 2, -8], amplitud: 14,
    figurantes: [[0, 0.1, 0.4], [1.2, 0.1, 0.4]],
    camaras: [
      { a: [0, 0.5, -6], plano: 'gran_general', lado: 20, altura: 8, focal: 35 },
      { a: [0, 0.5, -14], plano: 'gran_general', lado: -20, altura: 8, focal: 35 },
      { a: [9, 1, -22], plano: 'gran_general', lado: 14, altura: 6, focal: 35 },
      { a: 'bote', plano: 'medio', lado: 0, focal: 35 },
    ],
  },
};
