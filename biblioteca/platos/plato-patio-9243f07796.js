// Plató «patio»: el patio de una escuela primaria a mediodía. Escuela amarilla de dos pisos con torre y reloj al fondo
// (−Z), cancha de hormigón con rayuela, asta bandera, canasta, cooperativa, bancos, árboles, papel picado y valla de
// estacas alrededor. En el centro, dos niños se jalonean la mochila roja y un corro de niños mira con codicia.
// Planos: 17 (medio de nino1 y nino2, de frente) y 18 (general sobre el corro hacia la mochila; ráfaga a la mochila).
import { pieza } from '../motor/src/motor.js';
import '../piezas/patio-mochila.js';
import '../piezas/patio-escuela.js';
import '../piezas/patio-rayuela.js';
import '../piezas/patio-canasta.js';
import '../piezas/patio-asta.js';

// atrezo pequeño sin registrar (funciones-pieza)
const balon = () => pieza('patio_balon', (p) => {
  p.esfera({ radio: 0.12, en: [0, 0.12, 0], color: '#ff7a1a' });
  p.tubo({ puntos: [[-0.121, 0.12, 0], [0, 0.241, 0], [0.121, 0.12, 0], [0, 0, 0]], radio: 0.006, color: '#2a2238', tinta: false });
});
const mochilaSuelta = (color, gira = 0) => () => pieza('patio_mochila_suelta', (p) => {
  p.caja({ tam: [0.34, 0.3, 0.2], en: [0, 0, 0], gira, color });
  p.cilindro({ radio: 0.17, alto: 0.2, gira: [90, gira, 0], centro: true, en: [0, 0.3, 0], color, funde: true });
  p.caja({ tam: [0.26, 0.14, 0.06], en: [Math.sin(gira * Math.PI / 180) * 0.12, 0.02, Math.cos(gira * Math.PI / 180) * 0.12], gira, color: '#2a2238' });
});

const NINOS = { nino1: [-0.65, 0, 0], nino2: [0.65, 0, 0] };
const CAMARAS = [
  // plano 17: medio de los dos niños, de frente
  { a: ['nino1', 'nino2'], plano: 'medio', lado: 0 },
  // plano 18 (recomendada): general alto por encima del corro, hacia la mochila
  { pos: [0, 3.4, 7.0], mira: [0, 0.8, -1.4], focal: 26 },
  // plano 18 (literal): desde detrás del corro, mirando a la mochila
  { pos: [1.0, 2.9, -8.4], mira: [0, 0.8, 0], focal: 30 },
  // plano 18, ráfaga: medio de la mochila
  { a: 'mochila', plano: 'medio', lado: 0 },
];

export default {
  luz: { base: 'dia', sol: { az: 48, el: 46 } },
  cielo: { nubes: 7, semilla: 4 },
  suelo: { textura: { tipo: 'tierra', color: '#d9a466' } },
  fondos: [
    { tipo: 'montanas', distancia: 320, alto: 70, base: -10, semilla: 3 },
    { tipo: 'colinas', distancia: 150, alto: 22, base: -3, semilla: 5 },
    { tipo: 'pueblo', distancia: 60, alto: 12, base: -1, semilla: 2 },
  ],
  marcas: {
    nino1: NINOS.nino1,
    nino2: NINOS.nino2,
    mochila: [0, 0.85, 0.05],
    centro: [0, 0, -1],
    escuela: [0, 0, -11.5],
    reloj: [0, 8.2, -10],
  },
  piezas: [
    // suelo: cancha de hormigón con su rayuela
    ['camino', { en: [0, 0.01, -3], largo: 13, ancho: 17.5, textura: 'hormigon', color: '#e2d6c2' }],
    ['patio_rayuela', { en: [1.7, 0, 2.1] }],
    // al fondo: la escuela y lo que tiene delante
    ['patio_escuela', { en: [0, 0, -11.5], id: 'escuela' }],
    ['arbusto', { en: [-3.4, 0, -9.0], alto: 1.0, flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [3.4, 0, -9.0], alto: 1.0, flores: '#ffd23f', semilla: 3 }],
    ['maceta', { fila: { desde: [-10.6, 0, -9.7], hasta: [-6.2, 0, -9.7], n: 3 }, alto: 0.9, tiesto: '#c9683f' }],
    ['maceta', { fila: { desde: [6.2, 0, -9.7], hasta: [10.6, 0, -9.7], n: 3 }, alto: 0.9, tiesto: '#c9683f', semilla: 2 }],
    ['patio_asta', { en: [-4.8, 0, -7.8], id: 'asta' }],
    ['flores', { en: [-4.8, 0.02, -6.7], ancho: 1.4, n: 12, semilla: 2 }],
    ['banco_calle', { en: [-7.6, 0, -8.4], color: '#e07b24' }],
    ['kiosco', { en: [7.4, 0, -8.0], gira: -18, color: '#2a8f6f', toldo: '#f08a24', texto: 'COOPERATIVA' }],
    ['contenedor', { en: [10.0, 0, -6.4], gira: -90, color: '#2fa866' }],
    // lados: árboles, canasta, bancos
    ['arbol', { en: [-9.4, 0, -5.0], alto: 6, semilla: 2 }],
    ['arbol', { en: [9.4, 0, -4.4], alto: 5.6, semilla: 4, frutos: '#ffb02e' }],
    ['arbol', { en: [-9.3, 0, 2.8], alto: 5.4, semilla: 6 }],
    ['arbol', { en: [9.3, 0, 3.4], alto: 6.2, semilla: 8 }],
    ['tocon', { en: [-8.2, 0, 3.6] }],
    ['tocon', { en: [-8.6, 0, 1.9], alto: 0.4, radio: 0.32 }],
    ['patio_canasta', { en: [-8.0, 0, -1.4], gira: 90 }],
    ['banco_calle', { en: [7.2, 0, 0.4], gira: -90, color: '#d9534f' }],
    [mochilaSuelta('#7a5bd6', -60), { en: [7.1, 0.45, 1.1] }],
    [mochilaSuelta('#2fa866', 15), { en: [6.6, 0, -0.6] }],
    [balon, { en: [-1.9, 0, 1.4] }],
    // papel picado de lado a lado, atado a los árboles
    ['banderines', { en: [0, 4.1, -4.8], largo: 18.6, n: 25, caida: 0.9, colores: ['#e23b3b', '#f6c32c', '#2fa866', '#ff7a1a', '#58b6ff', '#ffffff'] }],
    ['banderines', { en: [0, 4.3, 3.1], largo: 18.6, n: 25, caida: 1.0, colores: ['#ff7a1a', '#58b6ff', '#e23b3b', '#ffffff', '#2fa866', '#f6c32c'] }],
    // valla de estacas alrededor
    ['valla', { en: [-10.9, 0, -1.6], gira: 90, largo: 19, tipo: 'estacas' }],
    ['valla', { en: [10.9, 0, -1.6], gira: 90, largo: 19, tipo: 'estacas' }],
    ['valla', { en: [0, 0, 7.9], largo: 21.8, tipo: 'estacas' }],
    // matas de hierba en los bordes y fuera, árboles del barrio
    ['hierba', { dispersa: { n: 18, zona: [-10.6, -9.6, 10.6, 7.6], semilla: 3, libre: [[0, -2.5, 8.2], [0, 2.5, 5]], separa: 1.2, escala: [0.7, 1.2] } }],
    ['arbol', { dispersa: { n: 6, zona: [-26, -14, -13, 14], semilla: 7, separa: 5, escala: [0.9, 1.4] } }],
    ['arbol', { dispersa: { n: 6, zona: [13, -14, 26, 14], semilla: 9, separa: 5, escala: [0.9, 1.4] } }],
    ['arbol', { dispersa: { n: 5, zona: [-14, 10, 14, 20], semilla: 11, separa: 5, escala: [0.9, 1.3] } }],
    // la mochila de la historia
    ['patio_mochila', { en: 'mochila', id: 'mochila' }],
  ],
  multitudes: {
    // el corro: 12 niños en semicírculo detrás de los dos (centro 6, alas 3 + 3), mirando a la mochila
    corro: {
      tipo: 'fila', en: [-1.5, 0, -3.4], hasta: [1.5, 0, -3.4], n: 6, mira: 'mezcla', altura: 1.2, variantes: 8, semilla: 5,
      base: { cuerpo: 'tubo', ropa: { color: '#2fa866' }, pelo: 'corto', variantes: { colores: ['#2fa866', '#ff7a1a', '#8e5bd6', '#20b5a8', '#f6f3ea', '#7cc242', '#e8603c', '#5fc4e8'], pelos: ['corto', 'coleta', 'rizado', 'flequillo', 'pincho', 'largo'] } },
      estado: { expresion: 'codicia', pose: 'frotar' },
    },
    corro_izq: {
      tipo: 'fila', en: [-3.0, 0, -1.5], hasta: [-2.4, 0, -2.9], n: 3, mira: 'der', altura: 1.2, variantes: 3, semilla: 11,
      base: { cuerpo: 'tubo', ropa: { color: '#ff7a1a' }, pelo: 'rizado', variantes: { colores: ['#ff7a1a', '#20b5a8', '#7cc242'], pelos: ['corto', 'coleta', 'flequillo'] } },
      estado: { expresion: 'codicia', pose: 'frotar' },
    },
    corro_der: {
      tipo: 'fila', en: [2.4, 0, -2.9], hasta: [3.0, 0, -1.5], n: 3, mira: 'izq', altura: 1.2, variantes: 3, semilla: 17,
      base: { cuerpo: 'tubo', ropa: { color: '#8e5bd6' }, pelo: 'coleta', variantes: { colores: ['#8e5bd6', '#5fc4e8', '#e8603c'], pelos: ['largo', 'pincho', 'corto'] } },
      estado: { expresion: 'codicia', pose: 'frotar' },
    },
  },
  banco: {
    centro: [0, 0.6, -1],
    amplitud: 14,
    figurantes: [NINOS.nino1, NINOS.nino2],
    camaras: CAMARAS,
    // el banco fotografía con los dos niños de la historia (1,2 m) tirando de la mochila
    corto: {
      reparto: {
        nino1: { cuerpo: 'tubo', altura: 1.2, ropa: { color: '#3d7fd9' }, pelo: 'corto', colorPelo: '#4a3020' },
        nino2: { cuerpo: 'tubo', altura: 1.2, ropa: { color: '#f2c230' }, pelo: 'coleta', colorPelo: '#8a4b2a' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 },
        actores: {
          nino1: { en: 'nino1', mira: 'der', pose: 'sostener', expresion: 'enfado' },
          nino2: { en: 'nino2', mira: 'izq', pose: 'sostener', expresion: 'enfado' },
        },
      })),
    },
  },
};
