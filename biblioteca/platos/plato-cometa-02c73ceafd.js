// Plató «cometa»: prado soleado con una cometa roja (planos 15 y 16). Luz `dia`, cielo azul saturado con nubes, colinas verdes.
// Adaptado de la biblioteca (plato-cometa-0768a9bc18): una sola cometa, sin cometa secreta ni carrete de Cliff.
//
//   ids      pieza           qué es                                                         reposo
//   cometa   cometa_roja     rombo rojo con cola de lazos. Origen = amarre. partes: `cola`  [-5, 8, -8] (marca cometa_alta)
//   cuerda   cometa_cuerda   cable de 1 m a lo largo de +X, para `tiende()`                 tensa: carrete_izq -> cometa
//   cuerda_b, cuerda_c       tramos extra OCULTOS (para dibujar la cuerda floja con `tiende`)
//   carrete  cometa_carrete  carrete del niño, en carrete_izq (se puede mover con `lleva`)
// `anima` mece la cometa y su cola (rotation.z): si el plano la mueve, que ESCRIBA rotation (=), no sume.
// Si el plano mueve `cometa`, repetir `tiende(piezas.cuerda, mano, piezas.cometa.position.toArray())` en alFotograma.
import '../piezas/cometa-roja.js';
import '../piezas/cometa-cuerda.js';
import '../piezas/cometa-carrete.js';
import '../piezas/cometa-pajaros.js';
import { tiende } from '../ayudas.js';

const marcas = {
  centro: [0, 0, 0],
  nino: [-3.2, 0, 1.0],
  carrete_izq: [-2.9, 1.0, 1.0],          // mano/carrete del niño
  cliff_cometa: [0.3, 0, 0.8],
  cometa_alta: [-5, 8, -8],
};

const camaras = [
  { a: ['figurante1', 'figurante2'], plano: 'americano', lado: -6 },                       // 15: americano de nino + astro, prado detrás
  { pos: [-3.8, 1.3, 3.6], mira: [-5, 7.5, -8], focal: 30 },                       // 15 p122: ráfaga siguiendo la cuerda
  { pos: [0, 3.2, 14], mira: [-0.5, 5, -6], focal: 26 },                          // 16: general, cometa alta y cuerda
  { a: [-3.2, 1.0, 1.0], plano: 'medio', lado: -8, focal: 35 },                    // medio del niño
];

export default {
  luz: { base: 'dia', sol: { az: 52, el: 40, fuerza: 1.15 }, cielo: { arriba: '#1857e0', medio: '#2f86f5', horizonte: '#b7defc' } },
  cielo: { nubes: 14 },
  suelo: { textura: { tipo: 'hierba', color: '#97dc3a' } },
  fondos: [
    { tipo: 'montanas', distancia: 560, alto: 120, base: -4, color: '#7d9be0', color2: '#a9c0f0', semilla: 3, bruma: 0.5 },
    { tipo: 'colinas', distancia: 330, alto: 56, base: -3, color: '#3fbf72', color2: '#8fdc55', semilla: 5 },
    { tipo: 'colinas', distancia: 190, alto: 26, base: -2, color: '#7fd24a', color2: '#b4e857', semilla: 9 },
  ],
  marcas,
  piezas: [
    // --- las cometas, sus cuerdas y los carretes ---
    ['cometa_roja', { en: marcas.cometa_alta, id: 'cometa', ancho: 2.6, alto: 3.4 }],
    ['cometa_cuerda', { id: 'cuerda' }],
    ['cometa_cuerda', { id: 'cuerda_b' }],
    ['cometa_cuerda', { id: 'cuerda_c' }],
    ['cometa_carrete', { en: marcas.carrete_izq, id: 'carrete' }],
    ['cometa_pajaros', { en: [-1.5, 11.5, -16], escala: 1.3 }],
    ['cometa_pajaros', { en: [13, 14, -25], escala: 1.8, gira: [0, -20, 0] }],

    // --- el relieve: lomas verdes en tres filas, el molino de viento y el camino de tierra ---
    ['colina', { en: [-22, 0, -22], radio: 15, alto: 5, color: '#a8e24c' }],
    ['colina', { en: [-4, 0, -34], radio: 20, alto: 7.5, color: '#86d44a' }],
    ['colina', { en: [20, 0, -26], radio: 17, alto: 6, color: '#b9e84f' }],
    ['colina', { en: [38, 0, -44], radio: 24, alto: 11, color: '#6cc958' }],
    ['colina', { en: [-42, 0, -46], radio: 24, alto: 10, color: '#9ee04c' }],
    ['molino', { en: [20, 6.1, -26], escala: 0.9, velocidad: 0.14 }],
    ['camino', { en: [0, 0.015, -4.5], gira: 90, largo: 60, ancho: 2.2, textura: 'tierra', color: '#e6bc7a' }],
    ['camino', { en: [-1, 0.015, -14], gira: 90, largo: 80, ancho: 1.6, textura: 'tierra', color: '#e0b573' }],

    // --- árboles: uno grande a cada lado, bosquecillo al fondo ---
    ['arbol', { en: [-11.5, 0, -4.5], alto: 7, semilla: 3, color: '#38b43a', frutos: '#ff4a3d' }],
    ['arbol', { en: [10.5, 0, -6], alto: 6.2, semilla: 5, color: '#4fc43c' }],
    ['arbol', { en: [13.5, 0, 1.5], alto: 4.6, semilla: 8, color: '#2fa84a', tipo: 'pino' }],
    ['arbol', { en: [-14.5, 0, 4], alto: 5.2, semilla: 2, color: '#6ad048' }],
    ['arbol', { dispersa: { n: 9, zona: [-34, -20, 34, -11], semilla: 11, separa: 5, escala: [0.9, 1.5], libre: [[-3, -14, 4], [5, -14, 4]] } }],

    // --- matorrales y flores: la hierba alta delante, florecillas por todo el prado ---
    ['arbusto', { en: [-8.6, 0, -2.4], alto: 1.3, color: '#2f9f46', flores: '#ff5d73', semilla: 3 }],
    ['arbusto', { en: [7.6, 0, -3.2], alto: 1.1, color: '#3aae3e', flores: '#ffd23f', semilla: 5 }],
    ['arbusto', { en: [-7, 0, -12], alto: 1.8, color: '#2c9a45', semilla: 7 }],
    ['arbusto', { en: [11.5, 0, -10], alto: 1.5, color: '#3aae3e', flores: '#ffffff', semilla: 9 }],
    ['flores', { dispersa: { n: 22, zona: [-14, -6, 14, 4], semilla: 4, separa: 1.4, escala: [0.9, 1.6], libre: [[-3.2, 1, 2.2], [3, 1, 2.2], [0.6, 0.9, 2.2]] } }],
    ['flores', { dispersa: { n: 12, zona: [-12, 4.2, 12, 8], semilla: 6, separa: 1.8, escala: [0.9, 1.5], libre: [[-3.5, 4.4, 2], [3, 4.4, 2]] } }],
    ['hierba', { dispersa: { n: 26, zona: [-13, -3, 13, 6.5], semilla: 8, libre: [[-3.2, 1, 1.6], [3, 1, 1.6], [0.5, 1, 1.4]], escala: [1, 1.8] } }],
    ['hierba', { dispersa: { n: 18, zona: [-26, -18, 26, -8], semilla: 12, escala: [1.2, 2.2] } }],
    ['seta', { en: [-6.2, 0, 0.6], tam: 0.5 }],
    ['seta', { en: [-5.8, 0, 0.9], tam: 0.32 }],
    ['roca', { en: [5.6, 0, 1.6], tam: 0.7, musgo: true, semilla: 3, color: '#a7a4b8' }],
    ['roca', { en: [-8.2, 0, 2.2], tam: 0.9, semilla: 6, color: '#a7a4b8' }],
    ['roca', { en: [-9.4, 0, 2.6], tam: 0.5, semilla: 8, color: '#a7a4b8' }],

    // --- el rincón de merienda y el cercado: rompen las rectas y dan escala ---
    ['tocon', { en: [-6.4, 0, 3.2], alto: 0.55 }],
    ['tronco', { en: [8.6, 0, 3.8], largo: 2.6, radio: 0.3, gira: 12 }],
    ['banco_madera', { en: [6.8, 0, -1.8], gira: -18, largo: 1.8 }],
    ['valla', { tipo: 'estacas', largo: 3, alto: 1.0, fila: { desde: [-12.5, 0, -8.5], hasta: [-3.5, 0, -8.5], n: 3 } }],
    ['valla', { tipo: 'estacas', largo: 3, alto: 1.0, fila: { desde: [4.5, 0, -9.2], hasta: [13.5, 0, -9.2], n: 3 } }],
    ['cartel', { en: [-9.8, 0, -1.2], gira: 14, texto: 'KITE FIELD', tipo: 'poste', ancho: 1.6, altoCartel: 0.55, alto: 1.8, fondo: '#f2c230', colorTexto: '#1c1c28' }],
  ],
  montar(plato) {
    const P = plato.piezas;
    const alta = marcas.cometa_alta, mano = marcas.carrete_izq;
    tiende(P.cuerda, mano, alta);                                      // tensa, hasta el amarre de la cometa
    P.cuerda_b.visible = false; P.cuerda_c.visible = false;            // tramos extra: los saca `tiende` en el plano
  },
  banco: {
    centro: [0, 4, 0],
    amplitud: 22,
    figurantes: [marcas.nino, marcas.cliff_cometa],
    camaras,
  },
};
