// Plató «bano»: baño de departamento de noche (plano 17). Azulejos celestes, plato de ducha con la cortina recogida y la
// regadera que cae; el astrónomo y su novia, vestidos, bajo el chorro. Luz cálida de interior con la noche en la ventana.
import { pieza } from '../motor/src/motor.js';
import '../piezas/bano-regadera.js';
import '../piezas/bano-plato.js';
import '../piezas/bano-lavabo.js';
import '../piezas/bano-toalla.js';
import '../piezas/bano-botes.js';
import '../piezas/bano-vater.js';
import '../piezas/bano-cesto.js';

const ANCHO = 5.4, FONDO = 4.4, ALTO = 2.8;
const ZF = -FONDO / 2;          // cara interior de la pared del fondo
const DX = 0.15;                // eje de la ducha

// franja de azulejo azul marino a media altura (cenefa) en las tres paredes
const cenefa = () => pieza('cenefa', (p) => {
  p.caja({ tam: [ANCHO, 0.1, 0.02], en: [0, 1.02, ZF + 0.01], color: '#2a5fc4' });
  p.caja({ tam: [ANCHO, 0.03, 0.02], en: [0, 1.15, ZF + 0.01], color: '#2a5fc4', funde: true });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.02, 0.1, FONDO], en: [s * (ANCHO / 2 - 0.01), 1.02, 0], color: '#2a5fc4' });
    p.caja({ tam: [0.02, 0.03, FONDO], en: [s * (ANCHO / 2 - 0.01), 1.15, 0], color: '#2a5fc4', funde: true });
  }
}, { tinta: 'suelo' });

// zapatillas de casa sobre la alfombrilla
const zapatillas = () => pieza('zapatillas', (p) => {
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 0.05, 0.26], en: [s * 0.08, 0, 0], gira: [0, s * 8, 0], color: '#3d7fd9' });
    p.esfera({ radio: 0.045, en: [s * 0.08 + s * 0.012, 0.06, 0.08], color: '#ffffff' });
  }
});

// la luna, detrás de la ventana
const luna = () => pieza('luna', (p) => {
  p.cilindro({ radio: 0.32, alto: 0.02, lados: 28, gira: [90, 0, 0], color: '#fff6c8', emite: '#fff1b0', fuerza: 1.6, tinta: false });
  p.cilindro({ radio: 0.3, alto: 0.02, lados: 28, gira: [90, 0, 0], en: [0.14, 0.08, 0.012], color: '#1c2a7e', tinta: false });
});

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 32, el: 40, fuerza: 0.7 },
    cielo: { arriba: '#0b1246', medio: '#1c2a7e', horizonte: '#3d4cae', disco: '#f3f1ff', tamDisco: 3, halo: 0.5, estrellas: 1 },
    niebla: { color: '#2b3784', cerca: 30, lejos: 260 },
    fondo: { tinte: '#4a57b8', bruma: 0.4 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'baldosa', color: '#4fbdf0', color2: '#8fd8f8', junta: '#eefaff', n: 4, metros: 0.8 },
    suelo: { tipo: 'baldosa', color: '#f3f1ea', color2: '#2a3f86', junta: '#1b2440', n: 4, metros: 1.2 },
    techo: '#eef3f8',
    zocalo: '#2a5fc4', zocaloAlto: 0.1,
    huecos: [{ pared: 'fondo', x: -0.45, y: 1.78, ancho: 0.7, alto: 0.62 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 30, base: -4, color: '#26306e', color2: '#323d86', luces: true, encendidas: 0.45 },
  ],
  marcas: {
    astro_ducha: [-0.32, 0.1, -1.3],
    novia_ducha: [0.62, 0.1, -1.3],
    regadera: [DX, 1.2, -1.64],
    centro: [DX, 0, -1.3],
  },
  piezas: [
    // la ducha
    ['bano_plato', { en: [DX, 0, -1.62], ancho: 1.9, fondo: 1.15, id: 'plato_ducha' }],
    ['bano_regadera', { en: [DX, 0, ZF + 0.005], alto: 2.15, saliente: 0.56, hasta: 0.1, id: 'regadera' }],
    ['cortina', { en: [DX, 0, -1.02], ancho: 2.4, alto: 2.45, abierta: true, color: '#3cc46a', barra: '#dfe7f0', id: 'cortina' }],
    ['ventana', { en: [-0.45, 1.78, ZF - 0.125], ancho: 0.7, alto: 0.62, marco: '#ffffff', alfeizar: true, cristal: false }],
    [luna, { en: [-0.68, 2.62, ZF - 2.5] }],
    ['estante', { en: [0.72, 1.28, ZF], ancho: 0.62, fondo: 0.16, lleno: false, color: '#ffffff' }],
    ['bano_botes', { en: [0.66, 1.3, ZF + 0.08], n: 3, patito: true, escala: 0.85, semilla: 1 }],
    ['bano_botes', { en: [-0.55, 0.1, ZF + 0.1], n: 2, escala: 0.8, semilla: 3 }],
    [cenefa, { en: [0, 0, 0] }],
    // el lavabo (izquierda)
    ['bano_lavabo', { en: [-1.78, 0, ZF], aplique: 2.22, fuerza: 1.3 }],
    ['espejo', { en: [-1.78, 1.58, ZF + 0.01], ancho: 0.66, alto: 0.88, marco: '#dfe7f0' }],
    ['bano_toalla', { en: [-1.2, 1.5, ZF], ancho: 0.38, largo: 0.7, color: '#ffd23f', raya: '#ffffff' }],
    ['alfombra', { en: [-1.78, 0.012, -1.45], ancho: 0.9, largo: 0.6, color: '#2456c8', borde: '#ffffff', motivo: '#3d7fd9' }],
    ['papelera', { en: [-1.3, 0, -1.95], color: '#ffffff' }],
    ['maceta', { en: [-2.32, 0, -1.85], alto: 1.0, semilla: 2 }],
    ['taburete', { en: [-2.25, 0, -0.7], color: '#ffffff' }],
    ['bano_toalla', { en: [-2.69, 1.45, -1.0], gira: 90, ancho: 0.45, largo: 0.6, color: '#e23b3b', raya: '#ffffff', doblada: true }],
    ['cuadro', { en: [-2.69, 1.75, 0.1], gira: 90, ancho: 0.55, alto: 0.45, tipo: 'paisaje', marco: '#ffffff', semilla: 3 }],
    // el inodoro (derecha)
    ['bano_vater', { en: [2.05, 0, ZF] }],
    ['vela', { en: [1.9, 0.82, ZF + 0.1], fuerza: 0.7 }],
    ['estante', { en: [2.05, 1.55, ZF], ancho: 0.7, fondo: 0.2, lleno: false, color: '#ffffff' }],
    ['bano_botes', { en: [1.95, 1.57, ZF + 0.1], n: 4, escala: 0.75, semilla: 2 }],
    ['bano_toalla', { en: [2.69, 1.45, -1.0], gira: -90, ancho: 0.5, largo: 0.8, color: '#2456c8', raya: '#ffd23f' }],
    ['bano_cesto', { en: [1.6, 0, -0.7], ropa: '#3fbf6a' }],
    ['planta', { en: [2.3, 0, 0.5], alto: 0.95, maceta: '#ffffff', semilla: 4 }],
    ['cuadro', { en: [2.69, 1.75, 0.3], gira: -90, ancho: 0.5, alto: 0.6, tipo: 'abstracto', marco: '#ffd23f', semilla: 5 }],
    // delante de la ducha
    ['alfombra', { en: [DX, 0.012, -0.62], ancho: 1.0, largo: 0.62, color: '#ffd23f', borde: '#ffffff', motivo: '#f2a81d' }],
    [zapatillas, { en: [-0.35, 0.02, -0.5], gira: 20 }],
    ['cubo', { en: [0.95, 0, -0.55], agua: '#7fd4ff', color: '#3d7fd9' }],
    ['lampara', { tipo: 'techo', en: [DX, ALTO, -0.3], alto: 0.28, color: '#ffffff', fuerza: 1.6, alcance: 6 }],
  ],
  banco: {
    centro: [DX, 0, -1.3],
    amplitud: 5,
    figurantes: [[-0.32, 0.1, -1.3], [0.62, 0.1, -1.3]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0, altura: 4, focal: 35 },   // plano 17 al empezar
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 0, altura: 3, focal: 40 },       // plano 17 tras el empuje
      { a: [DX, 1.2, -1.2], alto: 4.4, lado: 24, altura: 2, focal: 24 },                         // general de control
    ],
  },
};
