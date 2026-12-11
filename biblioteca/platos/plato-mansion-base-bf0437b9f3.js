// Plató «mansion»: salón de mansión de nuevo rico, Boston 1920 (madera oscura, alfombra roja, araña déco, trofeos y dinero).
// Sala de 10 × 8 × 4 m: pared del fondo en z = −4, laterales en x = ±5.
import '../piezas/salon-arana.js';
import '../piezas/salon-molduras.js';

const MADERA = { tipo: 'madera', color: '#5a2e18' };
const ROJO = '#d01f2f', ORO = '#f2c230';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 10, fondo: 8, alto: 4,
    pared: MADERA, suelo: { tipo: 'tablones', color: '#7a3f1e' }, techo: '#3a2014',
    zocalo: '#2b140a', zocaloAlto: 1.0,
    huecos: [
      { pared: 'fondo', x: 2.8, y: 0.3, ancho: 1.6, alto: 3.1 },   // ventanal
      { pared: 'izq', x: 0.5, y: 0, ancho: 1.2, alto: 2.6 },        // puerta
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 16, base: -8, luces: true, encendidas: 0.35, semilla: 4 },
  ],
  marcas: {
    centro: [0.3, 0, -0.8],
    ventana: [2.8, 0, -3.0],
    puerta: [-4.3, 0, 0.6],
    sofa: [-2.4, 0, -2.6],
  },
  piezas: [
    ['salon-molduras', { oro: ORO, crema: '#c9a15a', tramos: [
      [-5, -4, 2.0, -4], [3.6, -4, 5, -4], [2.0, -4, 3.6, -4, true, false, false],
      [-5, 4, -5, 1.15], [-5, -0.15, -5, -4], [-5, 1.15, -5, -0.15, true, false, false],
      [5, -4, 5, 4],
    ] }],
    ['ventana', { id: 'ventanal', en: [2.8, 0.3, -4.125], ancho: 1.6, alto: 3.1, marco: ORO, cortinas: null }],
    ['cortina', { en: [2.8, 0, -3.8], ancho: 2.9, alto: 3.75, abierta: true, color: ROJO, barra: ORO }],
    ['puerta_interior', { en: [-5.125, 0, 0.5], gira: 90, ancho: 1.2, alto: 2.6, color: '#3a1d0e', marco: ORO }],
    ['columna', { en: [-4.65, 0, -3.65], alto: 4, radio: 0.26, color: '#2b140a' }],
    ['columna', { en: [4.65, 0, -3.65], alto: 4, radio: 0.26, color: '#2b140a' }],
    ['espejo', { en: [0.3, 2.6, -3.99], escala: 1.6, marco: ORO }],
    ['reloj_pared', { en: [-2.4, 3.0, -3.99], radio: 0.3, marco: ORO }],
    ['sofa', { id: 'sofa', en: [-2.4, 0, -3.45], ancho: 2.3, color: '#0f8a6a', cojines: 3, patas: '#2b140a' }],
    ['mesa_simple', { en: [-2.45, 0, -2.2], ancho: 0.8, fondo: 0.8, alto: 0.5, redonda: true, color: '#3a1d0e', mantel: null }],
    ['jarron', { en: [-2.45, 0.5, -2.2], alto: 0.45, color: '#f5efe0', franja: ROJO, flores: true }],
    ['candelabro', { en: [-4.0, 0, -3.5], fuerza: 1.3, alcance: 4 }],
    ['candelabro', { en: [-0.85, 0, -3.5], fuerza: 1.3, alcance: 4 }],
    ['maceta', { en: [1.65, 0, -3.55], alto: 1.3, color: '#3fae4f', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [4.15, 0, -3.5], alto: 1.6, color: '#3fae4f', tiesto: '#c9683f', semilla: 5 }],
    // dinero y trofeos
    ['caja_fuerte', { id: 'caja', en: [0.3, 0, -3.5] }],
    ['lingotes', { en: [-1.2, 0, -3.3], n: 10 }],
    ['saco_dinero', { en: [1.6, 0, -2.6], abierto: 1 }],
    ['cofre_tesoro', { en: [3.7, 0, -2.6], gira: -30, abierto: 40 }],
    ['podio', { id: 'trofeos', en: [-4.0, 0, -1.2], gira: 90, escala: 0.7 }],
    ['diamante', { en: [-4.2, 0, -2.4], escala: 0.6 }],
    ['mesa_simple', { en: [-4.72, 0, -2.0], gira: 90, ancho: 1.3, fondo: 0.45, alto: 0.85, color: '#3a1d0e', mantel: null }],
    ['jarron', { en: [-4.72, 0.85, -2.4], alto: 0.4, color: ORO, franja: ROJO, flores: false }],
    ['cuadro', { en: [-4.99, 2.35, -2.0], gira: 90, ancho: 1.3, alto: 0.95, tipo: 'paisaje', semilla: 3, marco: ORO }],
    ['cuadro', { en: [4.99, 2.4, 0.6], gira: -90, ancho: 1.4, alto: 1.0, tipo: 'paisaje', semilla: 9, marco: ORO }],
    ['estanteria', { en: [4.83, 0, -2.4], gira: -90, ancho: 1.1, alto: 2.3, color: '#3a1d0e', semilla: 3 }],
    ['estanteria', { en: [4.83, 0, -1.2], gira: -90, ancho: 1.1, alto: 2.3, color: '#3a1d0e', semilla: 8 }],
    ['monedas', { en: [3.0, 0, -1.2], tipo: 'pilas' }],
    ['alfombra', { en: [0.3, 0.012, -0.6], ancho: 6.2, largo: 5.2, color: ROJO, borde: ORO, motivo: '#f0a83a' }],
    ['salon-arana', { id: 'arana', en: [0.3, 4, -1.2], alto: 1.15 }],
    ['lampara', { en: [-4.3, 0, 2.6], tipo: 'pie', color: ORO, fuerza: 1.2, alcance: 4 }],
    ['maceta', { en: [4.4, 0, 3.0], alto: 1.5, color: '#3fae4f', tiesto: ROJO, semilla: 11 }],
    ['mesa_simple', { en: [4.3, 0, 1.6], ancho: 0.6, fondo: 0.6, alto: 0.7, redonda: true, color: '#3a1d0e', mantel: null }],
    ['lampara', { en: [4.3, 0.7, 1.6], tipo: 'mesa', color: '#2fa36b', fuerza: 0.9, alcance: 3 }],
  ],
  banco: {
    centro: [0.3, 1, -2.0], amplitud: 9,
    figurantes: [[0.3, 0, -0.8], [-2.4, 0, -2.6]],
    camaras: [
      { a: 'caja', plano: 'conjunto', lado: 10 },
      { a: 'sofa', plano: 'medio', lado: -15 },
      { a: 'arana', plano: 'medio', lado: 15 },
    ],
  },
};
