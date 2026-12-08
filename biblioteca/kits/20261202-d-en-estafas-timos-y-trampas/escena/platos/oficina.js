// La oficina del sheriff (Texas, años veinte). Interior cálido de día con sol que entra por la ventana de la derecha;
// por la del fondo se ve el desierto. De noche (luz 'noche' por plano) la alumbra la lámpara verde del escritorio.
// La cámara mira desde +Z: escritorio en el centro con la caja de billetes; caja fuerte con «COUNTY TAX» a la izquierda;
// la ventana detrás del sheriff (su camisa mostaza se recorta contra el cielo); esposas y teléfono a la derecha.
import '../piezas/caja-dinero.js';
import '../piezas/oficina-esposas.js';
import '../piezas/oficina-telefono.js';
import '../piezas/oficina-escopeta.js';

const ZP = -3;            // cara interior de la pared del fondo
const MADERA = '#8a4a22', OSCURA = '#5b3a29';

export default {
  luz: { base: 'interior_calido', sol: { az: 96, el: 32, fuerza: 1.9 }, ambiente: { cielo: [0.36, 0.28, 0.32], suelo: [0.2, 0.15, 0.24] } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'tierra', color: '#e2b06c' }, y: -0.05 },
  sala: {
    ancho: 8, fondo: 6, alto: 3.4,
    pared: { tipo: 'enlucido', color: '#e8b45a' },
    zocalo: { tipo: 'tablones', color: '#7a4a2a' }, zocaloAlto: 1.0,
    suelo: { tipo: 'tablones', color: '#b9773f' },
    techo: '#6e4a2c',
    sombra: true,
    huecos: [
      { pared: 'fondo', x: 1.05, y: 1.0, ancho: 1.3, alto: 1.3 },     // ventana al desierto, detrás del sheriff
      { pared: 'der', x: -1.2, y: 1.0, ancho: 1.2, alto: 1.35 },      // ventana por la que entra el sol
      { pared: 'izq', x: 1.3, y: 0, ancho: 0.95, alto: 2.05 },        // puerta a la calle
    ],
  },
  fondos: [
    { tipo: 'montanas', distancia: 320, alto: 70, base: -6, color: '#c8693c', color2: '#e08a4e', semilla: 3 },
    { tipo: 'dunas', distancia: 140, alto: 14, base: -2, color: '#e9b56a', semilla: 2 },
  ],
  marcas: {
    sheriff: [0.8, 0, -1.42],     // detrás de la mesa, a la derecha de la caja
    conde: [-0.95, 0, -0.38],     // a la izquierda de la caja, por delante de la mesa
    silla: [1.38, 0, -1.02],      // delante de la silla, junto a la caja (de noche)
    fuerte: [-1.75, 0, -1.75],    // delante y a la derecha de la caja fuerte abierta
    ventana: [1.05, 0, -2.4],     // al pie de la ventana del fondo
    ranura: [0.25, 0.92, -0.43],  // ranura de salida de los billetes (frente de la caja)
    puerta: [-3.4, 0, 1.3],       // por dentro de la puerta de la calle
  },
  piezas: [
    // --- el escritorio y lo que hay encima ---
    ['alfombra', { en: [0.1, 0.012, -0.55], gira: 90, ancho: 2.3, largo: 3.4, color: '#a52a3c', borde: '#e3b33d', motivo: '#6b1a22' }],
    ['escritorio', { en: [0.1, 0, -0.75], ancho: 1.8, fondo: 0.85, alto: 0.75, color: '#9a5a2e', patas: OSCURA, id: 'mesa' }],
    ['caja-dinero', { en: [0.25, 0.75, -0.72], id: 'caja' }],
    ['lampara', { tipo: 'mesa', en: [-0.55, 0.75, -0.98], color: '#2f7d5b', fuerza: 1.9, alcance: 5.5, id: 'lampara' }],
    ['contrato', { tumbado: true, en: [-0.5, 0.755, -0.5], gira: 12, escala: 0.6 }],
    ['libros', { n: 3, en: [0.92, 0.75, -0.98], gira: -8, escala: 0.8, semilla: 4 }],
    ['vela', { en: [0.9, 0.75, -0.5], fuerza: 1.1, alcance: 3.5 }],   // vela junto a la silla: tiñe al sheriff sentado de noche
    ['jarra', { tipo: 'jarra', en: [-0.25, 0.75, -1.05], color: '#d9d2c3' }],
    ['silla', { en: [1.38, 0, -1.38], color: MADERA }],
    // --- pared del fondo, de izquierda a derecha ---
    ['estanteria', { en: [-3.5, 0, -2.82], ancho: 0.8, alto: 2.0, color: OSCURA, semilla: 3 }],
    ['caja_fuerte', { en: [-2.6, 0, -2.56], abierta: 105, oro: false, color: '#3b7a5e', id: 'fuerte' }],
    ['cartel', { tipo: 'pared', texto: 'COUNTY TAX', en: [-2.6, 1.95, ZP + 0.005], ancho: 1.2, altoCartel: 0.38, fondo: '#7a2418', colorTexto: '#ffe7a0', id: 'cartel' }],
    ['tablon', { texto: 'WANTED', en: [-1.25, 0, -2.82], escala: 0.85, color: '#9a6535' }],
    ['cuadro', { tipo: 'mapa', en: [-0.08, 1.55, ZP + 0.005], ancho: 0.62, alto: 0.5, marco: OSCURA, semilla: 2 }],
    ['reloj_pared', { en: [-0.05, 2.5, ZP + 0.005], radio: 0.28, hora: 10.17, marco: OSCURA, id: 'reloj' }],
    ['ventana', { en: [1.05, 1.0, ZP - 0.125], ancho: 1.3, alto: 1.3, marco: '#6b3f22', cortinas: '#c0392b' }],
    ['cartel', { tipo: 'pared', texto: 'SHERIFF', en: [1.05, 2.82, ZP + 0.005], ancho: 1.3, altoCartel: 0.34, fondo: '#1f3f73', colorTexto: '#ffd23f' }],
    ['oficina-esposas', { en: [2.05, 1.95, ZP + 0.01], id: 'esposas' }],
    ['oficina-telefono', { en: [2.5, 1.05, ZP + 0.01], id: 'telefono' }],
    ['maceta', { tipo: 'cactus', alto: 0.8, tiesto: '#c9683f', en: [2.0, 0, -2.75], semilla: 2 }],
    ['archivador', { en: [3.3, 0, -2.68], color: '#7d8a6a' }],
    ['libros', { n: 2, en: [3.28, 1.32, -2.7], escala: 0.8, semilla: 7 }],
    ['oficina-escopeta', { en: [3.15, 1.95, ZP + 0.03], gira: [0, 0, 90] }],
    ['oficina-escopeta', { en: [3.45, 1.95, ZP + 0.03], gira: [0, 0, 90] }],
    // --- paredes laterales y techo ---
    ['ventana', { en: [4.125, 1.0, -1.2], gira: -90, ancho: 1.2, alto: 1.35, marco: '#6b3f22' }],
    ['puerta_interior', { en: [-4.125, 0, 1.3], gira: 90, color: '#9a6535', marco: '#6b3f22' }],
    ['alfombra', { redonda: true, en: [-2.3, 0.012, -1.25], ancho: 1.5, largo: 1.5, color: '#2f6e8a', borde: '#e3b33d' }],
    ['cubo', { en: [-1.45, 0, -1.0], alto: 0.26, color: '#d8961a', agua: null }],
    ['banco_madera', { en: [-3.6, 0, -0.5], gira: 90, largo: 1.6, color: '#9a6535' }],
    // --- primer término ---
    ['barril', { en: [2.3, 0, 1.4], escala: 0.9, color: '#a9703c' }],
    ['cubo', { en: [1.75, 0, -0.35], alto: 0.26, color: '#d8961a', agua: null }],
    ['caja', { en: [3.1, 0, 0.6], tam: 0.7, tipo: 'madera', gira: 12 }],
    ['saco', { en: [3.55, 0, 1.25], alto: 0.7, gira: -20 }],
    // --- fuera: desierto ---
    ['cactus', { en: [1.6, 0, -8.5], alto: 2.6 }],
    ['cactus', { en: [-1.5, 0, -11], alto: 2.2, flor: false }],
    ['cactus', { dispersa: { n: 10, zona: [-24, -40, 24, -9], semilla: 6, escala: [0.8, 1.4], separa: 4 } }],
    ['roca', { dispersa: { n: 6, zona: [-18, -30, 18, -7], semilla: 3, escala: [0.6, 1.6] }, color: '#c98a5a' }],
    // --- atrezo para la historia ---
    ['oficina-escopeta', { en: [1.38, 1.1, -0.95], id: 'escopeta' }],   // oculta en reposo (ver montar)
  ],
  montar(plato) {
    // la escopeta del sheriff sale solo en el plano que la use (lleva/anclaDe); en reposo, oculta
    plato.piezas.escopeta.visible = false;
  },
  banco: {
    centro: [0, 0, -1],
    amplitud: 8,
    figurantes: [[-0.95, 0, -0.38], [0.8, 0, -1.42]],   // figurante1 = conde, figurante2 = sheriff
    camaras: [
      { a: ['figurante2', 'caja'], plano: 'medio', focal: 35, desplaza: [0, 0.12] },                     // plano 1 (y 9): de frente, a la altura de la mesa
      { a: ['figurante1', 'figurante2'], plano: 'americano', focal: 35 },             // plano 3: los dos con el reloj detrás
      { a: 'caja', plano: 'detalle', lado: 20, focal: 50, apunta: 0.1 },                         // planos 2, 4, 6, 19: detalle de la caja
      { a: 'fuerte', plano: 'americano', lado: -10, focal: 35, desplaza: [-0.15, 0] }, // plano 7: la caja fuerte y «COUNTY TAX»
      { a: 'silla', plano: 'medio', altura: -4, focal: 35 },                          // planos 8, 16, 20: el sheriff sentado
    ],
  },
};
