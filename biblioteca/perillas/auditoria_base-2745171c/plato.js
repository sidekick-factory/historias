// Plató «auditoria»: sala de auditoría de 1920 (EEUU, oficina de empresa). Oscura, un solo escritorio con lámpara verde,
// libros de contabilidad, archiveros de madera, ventana con luz fría. Sin computadoras ni logos modernos.
import { pieza } from '../motor/src/motor.js';

const ANCHO = 9, FONDO = 7, ALTO = 3.4;
const ZF = -FONDO / 2;

// archivero de madera de 3 cajones con tiradores de latón y etiquetas (mira a +Z)
const archivero = () => pieza('auditoria_archivero', (p) => {
  p.caja({ tam: [0.8, 1.35, 0.6], en: [0, 0, 0], color: '#8a5a2b' });
  for (let i = 0; i < 3; i++) {
    const y = 0.07 + i * 0.43;
    p.caja({ tam: [0.7, 0.37, 0.03], en: [0, y, 0.3], color: '#a8712f' });
    p.caja({ tam: [0.2, 0.05, 0.03], en: [0, y + 0.2, 0.33], color: '#e8d9a8' });
    p.caja({ tam: [0.14, 0.03, 0.04], en: [0, y + 0.08, 0.34], color: '#d9a82e' });
  }
}, { tinta: 'objeto' });

// pila de libros mayores de contabilidad
const mayores = () => pieza('auditoria_mayores', (p) => {
  const cols = ['#9c1f1f', '#1f4f8f', '#2e6b3a', '#7a4a1a'];
  for (let i = 0; i < 4; i++) {
    p.caja({ tam: [0.36 - i * 0.02, 0.07, 0.26], en: [0.01 * i, i * 0.07, 0], color: cols[i], gira: [0, i * 9 - 10, 0] });
  }
}, { tinta: 'objeto' });

const colgante = () => pieza('auditoria_colgante', (p) => {
  p.cilindro({ radio: 0.01, alto: 0.7, en: [0, -0.7, 0], color: '#222222' });
  p.cilindro({ radio: 0.28, radio2: 0.08, alto: 0.2, en: [0, -0.9, 0], color: '#2f7d5b', lados: 14 });
}, { tinta: 'objeto' });

export default {
  luz: { base: 'interior_frio', grado: { vineta: 0.45 } },
  cielo: { nubes: 3 },
  sala: {
    ancho: ANCHO, fondo: FONDO, alto: ALTO,
    pared: { tipo: 'enlucido', color: '#3f6a5a' },
    suelo: 'tablones',
    techo: '#1d2a34',
    zocalo: '#5a3a1e', zocaloAlto: 1.0,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: 2.8, y: 0.9, ancho: 1.4, alto: 1.8 },
      { pared: 'der', x: 1.0, y: 0, ancho: 0.95, alto: 2.1 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 80, alto: 18, base: -3, semilla: 5, color: '#33425e', luces: true, encendidas: 0.2 },
  ],
  marcas: {
    centro: [0, 0, 0],
    auditor1: [-1.3, 0, -0.6],
    mesa: [0.5, 0, -1.6],
    puerta: [3.3, 0, 1.1],
  },
  piezas: [
    ['ventana', { en: [2.8, 0.9, ZF - 0.125], ancho: 1.4, alto: 1.8, cortinas: '#5a2a2a', id: 'ventana' }],
    ['cartel', { tipo: 'pared', texto: 'AUDITORÍA', en: [-1.2, 2.35, ZF + 0.012], ancho: 1.8, altoCartel: 0.4, fondo: '#12306e', colorTexto: '#f5e6a8', id: 'cartel@1' }],
    ['reloj_pared', { en: [0.8, 2.4, ZF + 0.012], radio: 0.26, hora: 10.1, anda: false }],
    ['cuadro', { en: [-3.4, 2.1, ZF + 0.012], ancho: 0.7, alto: 0.9, tipo: 'retrato', marco: '#c9962e', semilla: 4 }],
    [archivero, { en: [-3.9, 0, ZF + 0.3] }],
    [archivero, { en: [-3.0, 0, ZF + 0.3] }],
    [archivero, { en: [-2.1, 0, ZF + 0.3] }],
    ['estanteria', { en: [4.0, 0, ZF + 0.17], ancho: 1.0, alto: 1.9, baldas: 4, semilla: 6 }],
    [archivero, { en: [-4.2, 0, -0.8], gira: 90 }],
    [archivero, { en: [-4.2, 0, 0.2], gira: 90 }],
    ['cuadro', { en: [-4.49, 2.0, -2.2], gira: 90, ancho: 1.0, alto: 0.7, tipo: 'mapa', semilla: 2 }],
    ['puerta_oficina', { en: [ANCHO / 2 + 0.125, 0, 1.1], gira: -90, color: '#5a3a1e' }],
    ['alfombra', { en: [0.3, 0.012, -1.3], ancho: 3.4, largo: 3.0, color: '#7a1f2a', borde: '#c9a24a', motivo: '#9c3340' }],
    // el único escritorio
    ['escritorio', { en: [0.5, 0, -2.0], color: '#6b3f1c', id: 'escritorio' }],
    ['lampara', { tipo: 'mesa', color: '#1f9e5a', luz: true, en: [-0.1, 0.75, -2.15], id: 'lampara_verde' }],
    [mayores, { en: [0.9, 0.75, -2.0], id: 'mayores' }],
    [mayores, { en: [0.5, 0.75, -1.85], gira: 20 }],
    ['silla', { en: [0.5, 0, -2.9], gira: 15 }],
    ['papelera', { en: [1.6, 0, -2.5] }],
    ['caja', { en: [-1.0, 0, -3.0], tam: [0.5, 0.4, 0.4], tipo: 'madera', gira: 12 }],
    [colgante, { en: [0.5, ALTO, -1.8] }],
  ],
  banco: {
    centro: [0, 0, -1.5],
    amplitud: 8,
    figurantes: [[-1.3, 0, -0.6], [0.5, 0, 0.2]],
  },
};
