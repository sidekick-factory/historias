// escenario imaginario: la balanza de la confianza (la mente de la víctima), Nueva York, 1849
// Un teatro de cartón: tablones brillantes, cortinas granates al fondo, una balanza gigante sobre una tarima y, a cada lado,
// los carteles TRUST (dorado sobre azul) y THIEF (rojo). Foco cenital cálido en el centro; el azul violeta es el ambiente.
import { texturaPropia } from '../motor/src/motor.js';
import '../piezas/reloj_oro.js';
import '../piezas/mente-foco.js';
import '../piezas/mente-candilejas.js';
import '../piezas/mente-signo.js';
import '../piezas/mente-engranaje.js';
import '../piezas/mente-cenefa.js';

// el telón de fondo de la mente: violeta con rayos de teatro que salen de detrás de la balanza y estrellas
const fondoMente = texturaPropia('mente-fondo-v1', null, 1024, (g, w, h, r) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#1b1260'); gr.addColorStop(0.55, '#3b22a0'); gr.addColorStop(1, '#5a2fb8');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.7, n = 18;
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI + (i / n) * Math.PI, a1 = a0 + (Math.PI / n) * 0.5, R = w * 1.2;
    g.fillStyle = 'rgba(255,196,120,0.13)';
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R); g.lineTo(cx + Math.cos(a1) * R, cy + Math.sin(a1) * R); g.closePath(); g.fill();
  }
  for (let i = 0; i < 70; i++) {
    const x = r() * w, y = r() * h * 0.7, t = 2 + r() * 4;
    g.fillStyle = r() > 0.5 ? '#ffe9a0' : '#d9c8ff';
    g.beginPath(); g.moveTo(x, y - t * 2.2); g.lineTo(x + t * 0.6, y); g.lineTo(x, y + t * 2.2); g.lineTo(x - t * 0.6, y); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x - t * 1.4, y); g.lineTo(x, y + t * 0.5); g.lineTo(x + t * 1.4, y); g.lineTo(x, y - t * 0.5); g.closePath(); g.fill();
  }
});

const ESC = 3.6;                  // escala de la balanza
const BY = 0.5;                   // altura de la tarima
const BZ = -1;                    // la balanza está en x = 0, z = -1
const L = 0.45 * ESC;             // semibrazo: los platos cuelgan a x = ±1,62
const PIVOTE = BY + 0.81 * ESC;   // eje del brazo (y)
const PLATO_Y = PIVOTE - 0.405 * ESC + 0.02;   // el fondo del plato en reposo (y ≈ 1,97)

// cortinas del fondo: 9 de ancho 2 (de -8 a 8), alternando granates
const cortinas = [];
for (let i = 0; i < 9; i++) cortinas.push(['cortina', { en: [-8 + i * 2, 0, -6.8], alto: 5, color: i % 2 ? '#8f1a35' : '#b3243f' }]);

export default {
  luz: {
    base: 'noche',
    sol: { az: 12, el: 80, color: [1.0, 0.8, 0.52], fuerza: 1.7, luna: false },
    ambiente: { cielo: [0.2, 0.2, 0.62], suelo: [0.22, 0.15, 0.46] },
    tarjeta: { dir: 0.75, amb: 2.3 },
    letrero: '#ffffff',
    grado: { saturacion: 1.25, contraste: 1.1, vineta: 0.3, resplandor: 1.0 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 18, fondo: 14, alto: 13,
    pared: '#2a1f6e', pared_fondo: fondoMente,
    suelo: { tipo: 'tablones', color: '#8f4c2a', tablas: 7, metros: 2 },
    zocalo: '#f2c230', zocaloAlto: 0.35,
  },
  fondos: [],
  marcas: {
    senor: [-1.5, 0, 1.5],
    timador: [1.4, 0, 1.5],
    plato_izq: [-L, PLATO_Y, BZ],
    plato_der: [L, PLATO_Y, BZ],
    eje: [0, PIVOTE, BZ],
    centro: [0, 0, 0.5],
    cartel_trust: [3.7, 0, -0.5],
    cartel_thief: [-3.7, 0, -0.5],
  },
  piezas: [
    // ---- el fondo: telón y cenefa, engranajes de la mente por encima
    ...cortinas,
    ['mente_cenefa', { en: [0, 5.0, -6.85], ancho: 18 }],
    ['mente_engranaje', { en: [-5.6, 6.9, -6.9], radio: 1.5, dientes: 14, vel: 0.3, color: '#e0a83a' }],
    ['mente_engranaje', { en: [-3.0, 6.3, -6.9], radio: 0.8, dientes: 9, vel: -0.56, color: '#2fc4b0', fase: 0.3 }],
    ['mente_engranaje', { en: [5.4, 7.0, -6.9], radio: 1.4, dientes: 13, vel: -0.3, color: '#ff7a3d', fase: 0.2 }],
    ['mente_engranaje', { en: [2.9, 6.4, -6.9], radio: 0.75, dientes: 9, vel: 0.56, color: '#e0a83a' }],
    ['mente_engranaje', { en: [-1.6, 8.8, -6.9], radio: 1.1, dientes: 11, vel: 0.4, color: '#b06cff' }],
    ['mente_engranaje', { en: [1.2, 9.2, -6.9], radio: 0.7, dientes: 8, vel: -0.64, color: '#2fc4b0', fase: 0.5 }],
    ['columna', { en: [-6.0, 0, -4.6], alto: 5, radio: 0.4, color: '#e4d8ff' }],
    ['columna', { en: [6.0, 0, -4.6], alto: 5, radio: 0.4, color: '#e4d8ff' }],
    ['banderines', { en: [0, 6.3, -5.6], largo: 12, n: 20, caida: 0.9, colores: ['#f2c230', '#e23b3b', '#2fc4b0', '#b06cff', '#ffffff'] }],

    // ---- la tarima y la balanza gigante, con el reloj de oro en su plato izquierdo
    ['tarima', { en: [0, 0, BZ], ancho: 6, fondo: 3.2, alto: BY, color: '#d49a5a', faldon: '#8f1a35', id: 'tarima' }],
    ['balanza', { en: [0, BY, BZ], escala: ESC, id: 'balanza', oro: false, color: '#f2b52a' }],
    ['reloj_oro', { en: [-L, PLATO_Y + 0.02, BZ + 0.1], gira: [-35, 0, 0], escala: 1.4, id: 'reloj' }],

    // ---- los carteles, uno a cada lado del escenario
    ['cartel', { en: 'cartel_trust', id: 'cartel_trust', texto: 'CONFIANZA', ancho: 1.8, altoCartel: 0.85, alto: 2.7, fondo: '#1f4fd6', colorTexto: '#ffd23f' }],
    ['cartel', { en: 'cartel_thief', id: 'cartel_thief', texto: 'LADRÓN', ancho: 1.8, altoCartel: 0.85, alto: 2.7, fondo: '#d92b2b', colorTexto: '#fff6dc' }],

    // ---- luces de teatro
    ['mente_foco', { en: [0, 0, -2.8], alto: 7.6, caida: 1.3, fuerza: 4.5, alcance: 14, tam: 1.2, colorLuz: '#ffd48a' }],
    ['mente_foco', { en: [3.7, 0, -0.3], alto: 6.2, caida: 1.2, fuerza: 2.4, alcance: 7, colorLuz: '#ffe28a' }],
    ['mente_foco', { en: [-3.7, 0, -0.3], alto: 6.2, caida: 1.2, fuerza: 2.0, alcance: 7, colorLuz: '#ff9a8a' }],
    ['mente_candilejas', { en: [0, 0, 3.9], largo: 9, n: 13 }],

    // ---- el charco dorado donde actúan los dos
    ['alfombra', { en: [0, 0, 1.4], ancho: 5.6, largo: 5.6, redonda: true, color: '#9c1f3a', borde: '#f2c230', motivo: '#7a1230' }],

    // ---- la mente flota por encima: símbolos
    ['mente_signo', { en: [-3.0, 4.7, -3.2], texto: '?', radio: 0.5, color: '#7b2fd0', fase: 0 }],
    ['mente_signo', { en: [3.0, 4.9, -3.4], texto: '$', radio: 0.5, color: '#1f9d6a', fase: 2 }],
    ['mente_signo', { en: [-4.6, 3.5, -4.4], texto: '!', radio: 0.45, color: '#e0572b', fase: 4 }],
    ['mente_signo', { en: [4.7, 3.7, -4.6], texto: '?', radio: 0.45, color: '#2a7fe0', fase: 1 }],

    // ---- primeros términos y bordes
    ['libros', { en: [-3.7, 0, 3.0], n: 6, escala: 2.2, gira: 20, semilla: 3 }],
    ['monedas', { en: [3.6, 0, 3.0], tipo: 'pilas', n: 14, escala: 2.4, semilla: 2 }],
    ['saco_dinero', { en: [4.5, 0, 2.2], alto: 0.9 }],
    ['cofre_tesoro', { en: [-4.9, 0, 2.2], gira: 25 }],
    ['maceta', { en: [-7.4, 0, 1.0], alto: 1.4, color: '#4faa3c' }],
    ['maceta', { en: [7.5, 0, 1.2], alto: 1.4, color: '#2fc4b0', tiesto: '#a52a3c' }],
    ['lampara', { tipo: 'pie', en: [-6.4, 0, 1.2], color: '#7b2fd0', fuerza: 1.2, alcance: 6 }],
    ['lampara', { tipo: 'pie', en: [6.4, 0, 1.4], color: '#7b2fd0', fuerza: 1.2, alcance: 6 }],
    ['jarron', { en: [-2.9, 0, -3.0], alto: 0.9, color: '#2fc4b0' }],
    ['jarron', { en: [2.9, 0, -3.0], alto: 0.9, color: '#e0572b' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0, 0],
    amplitud: 9,
    figurantes: [[-1.5, 0, 1.5], [1.4, 0, 1.5]],
    camaras: [
      { a: [0, 2.9, 0], alto: 10, lado: 0, altura: 3, focal: 35 },
      { a: 'balanza', alto: 7, apunta: 0.55, lado: 0, altura: 2, focal: 40 },
      { a: 'cartel_thief', plano: 'primer', apunta: 0.8, lado: 0, altura: 0, focal: 40 },
      { a: [0, 0.9, 1.5], alto: 7.6, lado: 0, altura: 0, focal: 40 },
      { a: [-1.62, 1.75, -1], plano: 'medio', lado: 0, altura: 0, focal: 40 },
    ],
  },
};
