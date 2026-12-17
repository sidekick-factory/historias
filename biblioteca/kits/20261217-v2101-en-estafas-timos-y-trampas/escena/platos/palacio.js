// palacio — la sala del trono (Jerusalén, Judea, 4 a. C.)
// Sala del trono de Herodes al atardecer: trono dorado y azul sobre su tarima al fondo, alfombra roja, columnas, tapices,
// braseros, ventanales por los que entra el sol bajo y, a la derecha, el cartel «4 A. C.», cuatro velas en fila y el cartel «AÑO 1».
// Mira a +Z; trono al fondo (z = -3.2). Zona libre delante de la tarima para que ruede la corona: x -1.6..1.9, z -2.1..+1.5.
import '../piezas/palacio-vela.js';
import '../piezas/palacio-cartel.js';

const ORO = '#f2c230';
const ZF = -4.5;   // cara interior de la pared del fondo

export default {
  luz: {
    base: 'atardecer',
    sol: { az: 252, el: 13, color: [1.0, 0.55, 0.2], fuerza: 1.9 },
    ambiente: { cielo: [0.34, 0.3, 0.62], suelo: [0.4, 0.24, 0.36] },
    puntuales: 1,
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.22, resplandor: 0.7 },
  },
  cielo: { nubes: 6 },
  fondos: [
    { tipo: 'colinas', distancia: 260, alto: 50, base: -4, color: '#a0527a', color2: '#d9785a', bruma: 0.3 },
    { tipo: 'ciudad', distancia: 150, alto: 26, base: -2, color: '#e0a870', semilla: 4, bruma: 0.35 },
  ],
  sala: {
    ancho: 15, fondo: 9, alto: 6.5,
    pared: { tipo: 'sillares', color: '#dd9550' },
    suelo: { tipo: 'marmol', color: '#e8c690' },
    techo: '#8a4a2a',
    zocalo: '#17707c', zocaloAlto: 0.8,
    sombra: true,
    huecos: [
      { pared: 'izq', x: -2.6, y: 1.2, ancho: 1.4, alto: 3.2 },
      { pared: 'izq', x: 0.4, y: 1.2, ancho: 1.4, alto: 3.2 },
      { pared: 'izq', x: 3.4, y: 1.2, ancho: 1.4, alto: 3.2 },
    ],
  },
  marcas: {
    centro: [0, 0, -1],
    trono: [0, 0, -3.2],
    herodes: [0, 0.25, -3.0],
    corona_final: [1.4, 0, -2.0],
    monje: [2.4, 0, 0.4],
    cartel_4ac: [2.05, 1.5, -3.3],
    cartel_ano1: [6.5, 1.5, -3.3],
    velas: [4.25, 1.6, -3.3],
  },
  piezas: [
    // ----- el fondo: tapiz grande tras el trono, vidrieras, columnas, estandartes -----
    ['tapiz', { en: [0, 5.7, ZF + 0.04], ancho: 3.2, alto: 5.5, color: '#1d3f9c', color2: ORO, emblema: 'sol' }],
    ['tapiz', { en: [4.5, 4.9, ZF + 0.04], ancho: 3.4, alto: 4.6, color: '#146a74', color2: ORO, emblema: 'corona' }],
    ['vidriera', { en: [-3.9, 0.9, ZF], ancho: 1.7, alto: 4.6, color: '#c9a56a', luz: true, semilla: 3 }],
    ['vidriera', { en: [-6.2, 0.9, ZF], ancho: 1.3, alto: 3.8, color: '#c9a56a', semilla: 7 }],
    ['columna', { en: [-2.5, 0, ZF + 0.55], alto: 6.5, radio: 0.42, color: '#f3dfb4' }],
    ['columna', { en: [2.5, 0, ZF + 0.55], alto: 6.5, radio: 0.42, color: '#f3dfb4' }],
    ['columna', { en: [6.9, 0, ZF + 0.55], alto: 6.5, radio: 0.42, color: '#f3dfb4' }],
    ['columna', { en: [-6.9, 0, ZF + 0.55], alto: 6.5, radio: 0.42, color: '#f3dfb4' }],
    ['estandarte', { en: [-5.4, 5.9, ZF + 0.05], ancho: 1.1, alto: 3.0, color: '#d28a1e', color2: '#1d3f9c', emblema: 'estrella' }],
    ['estandarte', { en: [-1.4, 5.9, ZF + 0.05], ancho: 0.9, alto: 3.4, color: '#146a74', color2: ORO, emblema: 'corona' }],
    ['estandarte', { en: [1.4, 5.9, ZF + 0.05], ancho: 0.9, alto: 3.4, color: '#146a74', color2: ORO, emblema: 'corona' }],

    // ----- el trono -----
    ['trono', { en: [0, 0, -3.2], alto: 3.0, ancho: 1.2, color: '#1f6fd0', oro: ORO, id: 'trono' }],
    ['candelabro', { en: [-1.5, 0, -3.8], escala: 1.3, fuerza: 0.8, alcance: 3.5, luz: false }],
    ['jarron', { en: [-2.0, 0, -3.9], alto: 1.1, color: '#d28a1e', franja: '#1d3f9c', flores: true }],
    ['jarron', { en: [2.0, 0, -4.1], alto: 1.0, color: '#146a74', franja: ORO, flores: true }],

    // ----- paredes laterales: ventanales altos (el sol bajo entra por aquí) -----
    ['ventana', { en: [-7.5, 1.2, -2.6], gira: 90, ancho: 1.4, alto: 3.2, cristal: false, cruz: false, marco: '#7a4422' }],
    ['ventana', { en: [-7.5, 1.2, 0.4], gira: 90, ancho: 1.4, alto: 3.2, cristal: false, cruz: false, marco: '#7a4422' }],
    ['ventana', { en: [-7.5, 1.2, 3.4], gira: 90, ancho: 1.4, alto: 3.2, cristal: false, cruz: false, marco: '#7a4422' }],
    ['cortina', { en: [-7.45, 0, -1.1], gira: 90, ancho: 0.9, alto: 4.4, color: '#c0392b', barra: ORO }],
    ['cortina', { en: [-7.45, 0, 1.9], gira: 90, ancho: 0.9, alto: 4.4, color: '#c0392b', barra: ORO }],
    ['estandarte', { en: [7.47, 5.8, -1.6], gira: -90, ancho: 1.3, alto: 3.2, color: '#1d3f9c', color2: ORO, emblema: 'leon' }],
    ['estandarte', { en: [7.47, 5.8, 1.6], gira: -90, ancho: 1.3, alto: 3.2, color: '#d28a1e', color2: '#1d3f9c', emblema: 'torre' }],
    ['tapiz', { en: [7.47, 4.2, -0.0], gira: -90, ancho: 1.7, alto: 3.4, color: '#146a74', color2: ORO, emblema: 'estrella' }],
    ['banco_madera', { en: [7.0, 0, 1.6], gira: -90, largo: 2.2, color: '#7a4422' }],
    ['banco_madera', { en: [7.0, 0, 3.6], gira: -90, largo: 2.2, color: '#7a4422' }],

    // ----- hileras de columnas laterales -----
    ['columna', { fila: { desde: [-5.4, 0, -2.2], hasta: [-5.4, 0, 3.6], n: 3 }, alto: 6.5, radio: 0.4, color: '#f3dfb4' }],

    // ----- suelo: alfombra roja desde la tarima, alfombras redondas, charcos de luz -----
    ['alfombra', { en: [0, 0.015, 1.65], ancho: 2.4, largo: 7.5, color: '#d8222c', borde: ORO, motivo: '#a51520' }],
    ['alfombra', { en: [-3.3, 0.012, 0.6], ancho: 2.6, largo: 2.6, redonda: true, color: '#146a74' }],
    ['alfombra', { en: [4.0, 0.012, 0.9], ancho: 2.4, largo: 2.4, redonda: true, color: '#d28a1e' }],

    // ----- braseros con fuego -----
    ['brasero', { en: [-2.3, 0, -2.0], escala: 1.35, fuerza: 2.4, alcance: 7, id: 'brasero1' }],
    ['brasero', { en: [-4.0, 0, 1.6], escala: 1.3, fuerza: 1.8, alcance: 6 }],
    ['brasero', { en: [7.0, 0, -0.5], escala: 1.3, fuerza: 1.6, alcance: 5 }],

    // ----- lámparas colgantes (sin luz puntual) -----
    ['lampara', { en: [-2.2, 6.5, 0.4], tipo: 'techo', alto: 1.6, color: ORO, luz: false }],
    ['lampara', { en: [2.4, 6.5, 0.4], tipo: 'techo', alto: 1.6, color: ORO, luz: false }],
    ['lampara', { en: [0, 6.5, -2.4], tipo: 'techo', alto: 2.2, color: ORO, luz: false }],

    // ----- la escena de los años: «4 A. C.», cuatro velas en fila, «AÑO 1» -----
    ['palacio_cartel', { en: [2.05, 0, -3.3], texto: '4 A. C.', ancho: 1.7, alto: 1.05, alzado: 0.95, fondo: '#1c3fa0', colorTexto: '#ffe27a', id: 'cartel_4ac' }],
    ['palacio_vela', { en: [3.2, 0, -3.3], id: 'vela1' }],
    ['palacio_vela', { en: [3.9, 0, -3.3], id: 'vela2' }],
    ['palacio_vela', { en: [4.6, 0, -3.3], id: 'vela3' }],
    ['palacio_vela', { en: [5.3, 0, -3.3], id: 'vela4' }],
    ['palacio_cartel', { en: [6.5, 0, -3.3], texto: 'YEAR 1', ancho: 1.7, alto: 1.05, alzado: 0.95, fondo: '#0f7f62', colorTexto: '#fff2c4', id: 'cartel_ano1' }],

    // ----- primer término y relleno -----
    ['jarron', { en: [-3.3, 0, 3.2], alto: 1.2, color: '#d28a1e', franja: '#1d3f9c', flores: true }],
    ['jarron', { en: [3.4, 0, 3.4], alto: 0.9, color: '#146a74', franja: ORO, flores: false }],
    ['cofre', { en: [-6.4, 0, -3.4], gira: 25, tesoro: true }],
    ['mesa_simple', { en: [-5.8, 0, -0.3], gira: 90, ancho: 1.6, fondo: 0.8, mantel: '#1d3f9c' }],
    ['jarra', { en: [-5.8, 0.75, -0.1], tipo: 'copa' }],
    ['saco_dinero', { en: [-6.3, 0, 2.3], gira: 20, alto: 0.7 }],
    ['monedas', { en: [-6.3, 0.01, 1.4], tipo: 'monton', n: 24, semilla: 3 }],
  ],
  banco: {
    centro: [1.5, 1.4, -2.5],
    amplitud: 10,
    figurantes: [[0, 0.25, -3.0], [2.4, 0, 0.4]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 0, focal: 35 },
      { a: [0.6, 1.1, -2.6], alto: 5.5, apunta: 0.5, lado: 0, altura: 4, focal: 35 },
      { pos: [2.05, 1.55, 1.6], mira: [2.05, 1.5, -3.3], focal: 35 },
      { pos: [4.25, 1.55, 1.6], mira: [4.25, 1.5, -3.3], focal: 35 },
      { pos: [6.5, 1.55, 1.6], mira: [6.5, 1.5, -3.3], focal: 35 },
      { a: [0, 2.4, -1.5], alto: 10, apunta: 0.5, lado: 0, altura: 6, focal: 28 },
    ],
  },
};
