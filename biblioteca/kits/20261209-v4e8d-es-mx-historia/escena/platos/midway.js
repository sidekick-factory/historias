// Midway: atolón de arena (14 x 10 m) en mitad del Pacífico. Mediodía (dia); el plano 24 lo usa en amanecer.
// Las piezas del kit y propias llevan el prefijo midway_.
import '../piezas/midway-isla.js';
import '../piezas/midway-microfono.js';
import '../piezas/midway-torre.js';
import '../piezas/midway-desalinizadora.js';
import '../piezas/portaaviones.js';

const Y = -0.22;   // nivel del mar; la arena queda en y = 0,02 (los pies de los personajes, en 0)

export default {
  luz: { base: 'dia', sol: { az: 55, el: 58 } },
  cielo: { nubes: 9 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 560, alto: 3, base: -2, color: '#9ec8dc', color2: '#b9d9e8', bruma: 0.75 },   // brumas bajas en el horizonte
  ],
  marcas: {
    cripto1: [-1.2, 0, 1.5],
    jefe_radio: [1.2, 0, 0.8],
    mesa_radio: [1.2, 0, -0.3],
    maquina: [-2.6, 0, -1.6],
    barriles: [2.6, 0, -1.2],
    cartel: [0.5, 0, -1.2],
    horizonte: [0, 0, -60],
  },
  piezas: [
    // mar hasta el horizonte (y a los lados, para el plano cenital)
    ['mar', { en: [0, Y - 0.06, -120], ancho: 900, fondo: 560, color: '#1790d8', velocidad: 0.5 }],
    ['midway_isla', { en: [0, 0, 0], id: 'isla' }],
    // barco japonés al fondo (proa a +X, de costado)
    ['portaaviones', { en: [9, Y, -40], escala: 0.7, nacion: 'jp', id: 'barco_jap' }],
    // palmeras
    ['arbol', { tipo: 'palmera', alto: 6.6, en: [-5.4, 0, -2.6], semilla: 3, id: 'palmera_1' }],
    ['arbol', { tipo: 'palmera', alto: 7.2, en: [5.4, 0, -3.2], semilla: 5, gira: 30, id: 'palmera_2' }],
    ['arbol', { tipo: 'palmera', alto: 5.4, en: [-3.4, 0, -4.1], semilla: 8, gira: 110, id: 'palmera_3' }],
    // torre de radio detrás de la mesa
    ['midway_torre', { en: [2.4, 0, -3.4], alto: 10, id: 'antena_radio' }],
    // mesa con radio y micrófono
    ['mesa', { en: [1.2, 0, -0.3], largo: 1.5, ancho: 0.75, color: '#8a5a33', id: 'mesa_radio' }],
    ['midway_microfono', { en: [1.2, 0.78, -0.3], id: 'microfono' }],
    ['taburete', { en: [0.2, 0, -0.9], gira: 25 }],
    // desalinizadora averiada
    ['midway_desalinizadora', { en: [-2.6, 0, -1.6], id: 'maquina' }],
    // cartel
    ['cartel', { en: [0.5, 0, -1.2], texto: 'NO WATER', ancho: 1.7, altoCartel: 0.7, alto: 1.9, fondo: '#c9302c', colorTexto: '#fff6dc', id: 'cartel_agua' }],
    // cuatro barriles vacíos
    ['barril', { en: [2.7, 0, -0.5], id: 'barril_1' }],
    ['barril', { en: [3.3, 0.38, -1.5], gira: [0, 20, 90], id: 'barril_2' }],
    ['barril', { en: [1.7, 0.38, -1.7], gira: [0, -35, 90], id: 'barril_3' }],
    ['barril', { en: [3.9, 0, -0.3], gira: [0, 0, 0], id: 'barril_4' }],
    // atrezo del campamento
    ['caja', { en: [-4.5, 0, 0.4], gira: 20 }],
    ['caja', { en: [-4.8, 0, -0.4], gira: -10 }],
    ['saco', { en: [-3.9, 0, 0.9] }],
    ['saco', { en: [-3.6, 0, 1.3], gira: 40 }],
    ['tienda', { en: [5.1, 0, 0.6], radio: 1.5, alto: 2.4, color: '#7a8a52', color2: '#5a6a3a', gira: -30 }],
    ['tronco', { en: [-3.2, 0.05, 3.6], gira: [0, 15, 0], escala: 0.7, color: '#b8a888' }],
    ['roca', { en: [-5.9, 0, -3.5], tam: 0.9, semilla: 4, color: '#8d8b92' }],
    ['roca', { en: [6.4, 0, -1.2], tam: 0.7, semilla: 7, color: '#8d8b92' }],
    ['roca', { en: [4.0, 0, 3.2], tam: 0.5, semilla: 2, color: '#8d8b92' }],
    ['arbusto', { en: [-6.2, 0, 1.4], escala: 0.8 }],
    ['arbusto', { en: [6.0, 0, -2.6], escala: 0.7 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, 0], amplitud: 12,
    figurantes: [[-1.2, 0, 1.5], [1.2, 0, 0.8]],
    camaras: [
      { a: 'cripto1', plano: 'medio', lado: -14, focal: 40 },                 // plano 1
      { a: [0, 0, 0], alto: 60, altura: 40, lado: 0 },                        // plano 6
      { a: 'jefe_radio', plano: 'americano', lado: 12 },                      // plano 13
      { a: 'maquina', plano: 'medio', lado: 8 },                              // plano 14 (ráfaga a la máquina)
      { a: 'jefe_radio', plano: 'medio', lado: 10 },                          // plano 24
      { a: [0, 1.2, 0], alto: 14, altura: 12, lado: 0 },                      // vista general
    ],
  },
};
