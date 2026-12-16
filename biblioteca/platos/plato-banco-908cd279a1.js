// banco — la sucursal de la Hamburger Sparkasse (Hamburgo, Alemania Occidental, 1984)
import '../piezas/banco-mampara.js';

// Sala de atención de una caja de ahorros alemana de los 80: pared crema, zócalo y rótulo rojos, baldosa gris,
// mostrador de madera con encimera de mármol, cajas de seguridad al fondo, reloj, plantas y una ventana a la calle.
const ROJO = '#c8202a';
const ANCHO = 9, FONDO = 6, ALTO = 3.4;
const ZFONDO = -FONDO / 2; // cara interior de la pared del fondo
const Y = 0.85;            // altura de la encimera

export default {
  luz: 'dia',
  cielo: { nubes: 4 },
  suelo: false,
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: '#e6dfc9', suelo: { tipo: 'baldosa', color: '#bdb7a8', color2: '#a39e90', junta: '#8c8779', n: 4, metros: 2 },
    techo: '#f1ecdf', zocalo: ROJO, zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: -3.1, y: 0.95, ancho: 1.5, alto: 1.5 }],
  },
  marcas: {
    centro: [0, 0, -1.2],
    banquero: [0, 0, -1.4],
    calculadora: [1.3, Y, -1.1],
    caja: [-1, Y, -1.1],
    factura: [0.2, 1.0, -1.1],
  },
  piezas: [
    // pared del fondo
    ['ventana', { en: [-3.1, 0.95, ZFONDO - 0.125], ancho: 1.5, alto: 1.5, cortinas: '#a8262e', id: 'ventana' }],
    ['cajas_seguridad', { en: [0.7, 0, ZFONDO + 0.35], ancho: 3.4, alto: 2.1, id: 'cajas' }],
    ['cartel', { tipo: 'pared', texto: 'SPARKASSE', ancho: 2.6, altoCartel: 0.5, fondo: ROJO, colorTexto: '#ffffff', en: [0.7, 2.78, ZFONDO + 0.02], id: 'rotulo' }],
    ['reloj_pared', { en: [3.35, 2.3, ZFONDO + 0.02], radio: 0.3, hora: 10.17, anda: true, id: 'reloj' }],
    ['maceta', { en: [3.9, 0, ZFONDO + 0.5], alto: 1.2 }],
    ['maceta', { en: [-1.75, 0, ZFONDO + 0.4], alto: 1.0, semilla: 3 }],
    ['maceta', { en: [-4.0, 0, 0.8], alto: 1.1, semilla: 5 }],
    ['cuadro', { en: [-4.46, 1.9, -0.6], gira: 90, ancho: 1.0, alto: 0.75, tipo: 'mapa' }],
    ['cuadro', { en: [4.46, 1.9, -0.6], gira: -90, ancho: 0.9, alto: 0.7, tipo: 'paisaje', semilla: 4 }],
    // el mostrador (la encimera queda a Y) y su mampara con hueco en medio
    ['mostrador', { en: [0, 0, -0.95], largo: 5.6, alto: Y, fondo: 0.7, mampara: false, id: 'mostrador' }],
    ['banco-mampara', { en: [0, Y, -0.66], largo: 5.6, alto: 0.95, hueco: [-1.7, 2.35], id: 'mampara' }],
    // sobre la encimera
    ['caja_registradora', { en: [-1, Y, -1.1], id: 'caja' }],
    ['contrato', { en: [0.2, Y, -1.1], tumbado: true, ancho: 0.5, id: 'factura' }],
    ['calculadora', { en: [1.3, Y, -1.1], texto: '134.634', id: 'calculadora' }],
    ['fajos', { en: [2.05, Y, -1.1], n: 12, id: 'fajos' }],
    ['fajos', { en: [-0.35, Y, -1.18], n: 6, semilla: 3, tam: 0.3 }],
    ['fajos', { en: [-2.2, Y, -1.1], n: 8, semilla: 2 }],
    ['lampara', { tipo: 'mesa', en: [0.75, Y, -1.25], color: '#2f7d5b', fuerza: 1.2, alcance: 4 }],
    // luz de techo
    ['lampara', { tipo: 'techo', en: [-2, ALTO, -1.5], alto: 0.7, color: '#efe9d6', fuerza: 1.5, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [2, ALTO, -1.5], alto: 0.7, color: '#efe9d6', fuerza: 1.5, alcance: 7 }],
  ].filter((x) => x[1]),
  banco: {
    centro: [0, 0.9, -1.2],
    figurantes: [[0, 0, -1.4], [-2.6, 0, 0.4]],
    duracion: 5,
    camaras: [
      // 1 general de la sala
      { a: [-0.3, 1.5, -1.4], alto: 8, apunta: 0.5, lado: 0, altura: 4, focal: 24 },
      // 2 plano 2: medio del banquero ante la caja
      { a: ['figurante1', 'caja'], plano: 'medio', lado: 8, altura: 2, focal: 35 },
      // 3 plano 3: primer plano de la calculadora
      { a: 'calculadora', plano: 'primer', lado: -8, altura: 4, focal: 40 },
      // 4 plano 14: cenital leve sobre el contrato (mírese con --luz noche)
      { a: 'factura', alto: 2.2, apunta: 0.5, lado: 6, altura: 28, focal: 35 },
      // 5 tres cuartos de la sala
      { a: [0.5, 1.2, -1.4], alto: 3.6, lado: 32, altura: 6, focal: 35 },
    ],
  },
};
