// Laboratorio de pruebas de seguridad informática con puertas que responden (Inglaterra, 2017)
// Nave azul de noche: bancos con laptops y matraces, racks de servidores, pizarra «TRUCO: HUIR DEL LAB» y, en la pared del
// fondo, 6 puertas idénticas con timbre (laboratorio_puerta, ids puerta1..puerta6) que se abren con userData.abre(k).
import '../piezas/laboratorio-puerta.js';
import '../piezas/laboratorio-banco.js';
import '../piezas/laboratorio-friso.js';

const ZP = -4.5;                                   // cara interior de la pared del fondo
const XP = [-5.5, -3.3, -1.1, 1.1, 3.3, 5.5];      // centros de las 6 puertas
const COL = ['#ff3d5a', '#ff8a1f', '#2bd96b', '#19c3ff', '#b04dff', '#ff4fd0'];

const marcas = {
  centro: [0, 0, -1.5],
  jefe: [-1.5, 0, -1],
  experto: [2, 0, -3],
  pasillo_ini: [-5, 0, 0],
  pasillo_fin: [5, 0, 0],
  pizarra: [-0.7, 1.6, -1.85],
};
XP.forEach((x, i) => {
  marcas['ante' + (i + 1)] = [x + 0.55, 0, -3.7];          // de pie junto al timbre de la puerta i
  marcas['boton' + (i + 1)] = [x + 1.01, 1.22, ZP + 0.1];  // el pulsador-timbre
  marcas['puerta' + (i + 1)] = [x, 1.15, ZP + 0.3];        // centro de la puerta
});

const piezas = [
  // --- las 6 puertas con timbre (lo que cuenta la historia)
  ...XP.map((x, i) => ['laboratorio_puerta', { en: [x, 0, ZP], numero: String(i + 1), color: COL[i], id: 'puerta' + (i + 1) }]),
  // --- pared del fondo: friso, rótulo y carteles
  ['laboratorio_friso', { en: [0, 3.0, ZP], largo: 15.8, color: '#8f5bff' }],
  ['cartel', { en: [0, 3.72, ZP + 0.02], tipo: 'pared', texto: 'ZONA DE PRUEBAS · NIVEL 3', ancho: 5.4, altoCartel: 0.4, fondo: '#101650', colorTexto: '#7fe9ff', id: 'rotulo' }],
  ['cartel', { en: [-7.0, 2.6, ZP + 0.02], tipo: 'pared', texto: 'SALIDA', ancho: 1.0, altoCartel: 0.34, fondo: '#12a85a', colorTexto: '#ffffff' }],
  ['cartel', { en: [7.0, 2.6, ZP + 0.02], tipo: 'pared', texto: 'SALIDA', ancho: 1.0, altoCartel: 0.34, fondo: '#12a85a', colorTexto: '#ffffff' }],
  ['reloj_pared', { en: [-7.0, 3.35, ZP + 0.02], hora: 3.1, anda: false, radio: 0.3 }],
  ['camara_seguridad', { en: [7.3, 3.6, ZP], gira: 20 }],
  ['camara_seguridad', { en: [-7.3, 3.6, ZP], gira: -20 }],
  ['rack', { en: [-7.0, 0, ZP + 0.42], semilla: 11, luz: false }],
  ['rack', { en: [-7.7, 0, ZP + 0.42], semilla: 12, luz: false, colorLuz: '#ff6adf' }],
  ['rack', { en: [7.0, 0, ZP + 0.42], semilla: 13, luz: false, colorLuz: '#ffd23f' }],
  ['rack', { en: [7.7, 0, ZP + 0.42], semilla: 14, luz: false }],
  // --- suelo: pasillo de las puertas
  ['alfombra', { en: [0, 0.015, -3.3], gira: 90, ancho: 1.2, largo: 14.4, color: '#3b2aa0', borde: '#19c3ff', motivo: '#6a4cf0' }],
  // --- techo
  ['laboratorio_bandeja', { en: [0, 3.4, -0.4], largo: 14, colgar: 0.6, led: '#7b61ff' }],
  ['laboratorio_bandeja', { en: [0, 3.4, 2.6], largo: 14, colgar: 0.6, led: '#19c3ff' }],
  ...[-6, -2, 2, 6].flatMap((x) => [
    ['laboratorio_luminaria', { en: [x, 4.0, -2.3], largo: 1.6 }],
    ['laboratorio_luminaria', { en: [x, 4.0, 1.2], largo: 1.6 }],
  ]),
  // --- el sitio del jefe: pizarra y su zona
  ['pizarra', { en: [-0.7, 0, -1.9], ancho: 2.6, alto: 1.5, texto: 'TRUCO:\nHUIR DEL LAB', pie: true, marco: '#ff8a1f', id: 'pizarra' }],
  ['laboratorio_banco', { en: [3.5, 0, -2.0], largo: 1.8, portatiles: 1, matraces: 2, semilla: 9, acento: '#ff8a1f', id: 'banco_experto' }],
  ['alfombra', { en: [-0.8, 0.012, -1.5], ancho: 3.8, largo: 2.6, color: '#4b2fd0', borde: '#ffd23f', motivo: '#8a6cff' }],
  ['laboratorio_linea', { en: [0, 0.02, -2.55], largo: 14.4 }],
  ['laboratorio_linea', { en: [0, 0.02, 0.95], largo: 14.4 }],
  ['laboratorio_cables', { en: [-7, 0, -3.0], hasta: [6.6, 0, -3.0] }],
  ['maceta', { en: [-2.9, 0, -3.9], alto: 1.2, color: '#2bd96b', tiesto: '#ff8a1f' }],
  // --- bancos de trabajo (primer término y laterales)
  ['laboratorio_banco', { en: [-3.7, 0, 2.4], largo: 2.6, portatiles: 2, matraces: 3, semilla: 1, acento: '#19c3ff', id: 'banco_izq' }],
  ['laboratorio_banco', { en: [3.7, 0, 2.4], largo: 2.6, portatiles: 1, matraces: 4, osciloscopio: true, semilla: 2, acento: '#ff8a1f', grifo: true, id: 'banco_der' }],
  ['laboratorio_banco', { en: [-7.45, 0, 1.4], gira: 90, largo: 3.2, portatiles: 1, matraces: 3, semilla: 5, acento: '#b04dff' }],
  ['laboratorio_banco', { en: [7.45, 0, 1.4], gira: -90, largo: 3.2, portatiles: 2, matraces: 2, semilla: 7, acento: '#2bd96b' }],
  ['silla_oficina', { en: [-2.6, 0, 3.4], gira: 170, color: '#ff4fd0' }],
  ['silla_oficina', { en: [2.9, 0, 3.5], gira: 195, color: '#19c3ff' }],
  // --- racks de servidores en las paredes laterales y en el fondo
  ...[-0.9, -1.55, -2.2, -2.85].flatMap((z, i) => [
    ['rack', { en: [-7.55, 0, z], gira: 90, semilla: i + 1, luz: false }],
    ['rack', { en: [7.55, 0, z], gira: -90, semilla: i + 7, luz: false, colorLuz: '#ff6adf', color2: '#ffd23f' }],
  ]),
  ['monitor_pared', { en: [-7.97, 1.55, 1.4], gira: 90, ancho: 2.0, alto: 1.12, pantalla: 'tabla', luz: true, fuerza: 1.4, acento: '#5cf2c2' }],
  ['monitor_pared', { en: [7.97, 1.55, 1.4], gira: -90, ancho: 2.0, alto: 1.12, pantalla: 'grafica', luz: true, fuerza: 1.4, acento: '#ff6adf' }],
  // --- objetos sueltos que rompen las líneas rectas
  ['caja', { en: [-6.2, 0, 3.4], tam: [0.7, 0.5, 0.5], tipo: 'carton' }],
  ['caja', { en: [-5.6, 0, 3.55], tam: 0.5, tipo: 'carton', gira: 20 }],
  ['planta', { en: [7.0, 0, 3.4], alto: 1.4, color: '#2bd96b', maceta: '#ff3d5a' }],
  ['papelera', { en: [3.0, 0, 3.1], color: '#ff8a1f' }],
];

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 12, el: 62, color: [0.62, 0.7, 1.0], fuerza: 0.72 },
    ambiente: { cielo: [0.27, 0.32, 0.66], suelo: [0.2, 0.17, 0.42] },
    puntuales: 1.1,
    grado: { saturacion: 1.2, contraste: 1.08, vineta: 0.24, resplandor: 0.9 },
  },
  sala: {
    ancho: 16, fondo: 9, alto: 4.0,
    pared: '#2b3aa8', pared_fondo: '#27329a',
    suelo: { tipo: 'baldosa', color: '#5560b8' },
    techo: { tipo: 'baldosa', color: '#3b3fb0' },
    zocalo: '#19c3ff', zocaloAlto: 0.2,
  },
  marcas,
  piezas,
  banco: {
    centro: [0, 1.3, -2.0], amplitud: 11,
    figurantes: [marcas.jefe, marcas.experto],
    camaras: [
      // plano 18: medio del jefe frente a la pizarra, experto al fondo
      { a: 'figurante1', alto: 2.7, lado: -6, altura: 2, focal: 35, apunta: 0.6 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: -4, altura: 3, focal: 30 },
      // plano 19: general frontal a la fila de puertas (dos puntos del travelling y el plano de situación)
      { pos: [-3.3, 2.0, 4.2], mira: [-3.3, 1.25, ZP], focal: 24 },
      { pos: [3.3, 2.0, 4.2], mira: [3.3, 1.25, ZP], focal: 24 },
      { pos: [0, 1.9, 5.6], mira: [0, 1.7, ZP], focal: 20 },
    ],
  },
};
