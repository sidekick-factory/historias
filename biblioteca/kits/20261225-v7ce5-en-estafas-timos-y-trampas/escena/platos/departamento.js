// departamento: el salón de un departamento de alquiler con balcón (Nueva York, EE. UU., 1900)
// Sala 6 x 5,5 m. Tres zonas: sala (sofá, alfombra, lámpara de pie), balcón en la pared derecha (z = -1,8) con la
// ciudad y el puente al fondo, y el marco vacío en la pared izquierda (z = -1,0). Marcas: mateo, lucia, llave, sofa, balcon, marco.
import '../piezas/departamento-marco.js';
import '../piezas/departamento-hoja.js';
import '../piezas/departamento-molduras.js';
import '../piezas/departamento-balcon.js';
import '../piezas/departamento-charco.js';
import '../piezas/puente_brooklyn.js';

const PAPEL = { tipo: 'papel', color: '#f4e6c6', color2: '#dfc08c', rayas: 12, metros: 1.6, semilla: 3 };

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: 92, el: 17, color: [1.0, 0.72, 0.42], fuerza: 1.25 },
    ambiente: { cielo: [0.62, 0.46, 0.46], suelo: [0.4, 0.28, 0.3] },
    cielo: { arriba: '#3e74d6', medio: '#f0a266', horizonte: '#ffd18a', disco: '#fff0c0', tamDisco: 3, halo: 0.5, estrellas: 0 },
    niebla: { color: '#ffd9a6', cerca: 80, lejos: 700 },
    grado: { saturacion: 1.2, contraste: 1.1, vineta: 0.22, resplandor: 0.9 },
  },
  cielo: { nubes: 6 },
  sala: {
    ancho: 6, fondo: 5.5, alto: 3.2, sombra: true,
    pared: PAPEL,
    suelo: { tipo: 'tablones', color: '#b9733a', tablas: 7, vertical: false, metros: 2, semilla: 4 },
    techo: '#fbefd2',
    zocalo: { tipo: 'madera', color: '#8a4326' }, zocaloAlto: 0.98,
    huecos: [
      { pared: 'fondo', x: -2.0, y: 0.9, ancho: 0.95, alto: 1.6 },
      { pared: 'der', x: -1.8, y: 0, ancho: 1.5, alto: 2.3, arco: true },
    ],
  },
  suelo: { textura: { tipo: 'agua', color: '#4f8fcf' }, y: -22, tam: 3000 },
  fondos: [
    { tipo: 'ciudad', distancia: 420, alto: 70, base: -22, color: '#c98a6a', color2: '#9a6a7e', semilla: 5, bruma: 0.35, luces: false },
    { tipo: 'ciudad', distancia: 260, alto: 36, base: -22, color: '#d99a6a', color2: '#b0707a', semilla: 9, bruma: 0.2, luces: false },
  ],
  marcas: {
    centro: [0, 0, 0],
    mateo: [0.4, 0, 0.5], lucia: [-0.9, 0, 0.6], llave: [0.7, 1.2, 0.9],
    sofa: [0.3, 0, -2.2], balcon: [3.2, 0, -1.8], marco: [-2.82, 1.4, -1.0],
  },
  piezas: [
    ['departamento_molduras', { en: [0, 0, 0], ancho: 6, fondo: 5.5, alto: 3.2, hueco: [-2.55, -1.05] }],
    // --- zona sala ---
    ['alfombra', { en: [-0.2, 0.015, 0.3], ancho: 3.4, largo: 3.4, color: '#27407a', borde: '#e3b33d', motivo: '#c4932c' }],
    ['sofa', { en: [0.3, 0, -2.35], id: 'sofa', ancho: 2.2, color: '#8c1f35', cojines: 3 }],
    ['cuadro', { en: [0.35, 1.72, -2.74], ancho: 1.5, alto: 1.05, tipo: 'paisaje', marco: '#e0a526', semilla: 4 }],
    ['cuadro', { en: [1.75, 1.75, -2.74], ancho: 0.5, alto: 0.7, tipo: 'retrato', marco: '#e0a526', semilla: 2 }],
    ['reloj_pared', { en: [1.75, 2.58, -2.74], radio: 0.28, hora: 4.5, anda: false }],
    ['mesa_simple', { en: [-1.4, 0, -2.2], ancho: 0.7, fondo: 0.7, redonda: true, mantel: '#f3d9a0', color: '#7a3f22' }],
    ['jarron', { en: [-1.4, 0.75, -2.2], alto: 0.4, color: '#f2c230', franja: '#c8402f' }],
    ['lampara', { en: [2.3, 0, -2.3], tipo: 'pie', color: '#f6c870', fuerza: 2.2, alcance: 7, id: 'lampara_pie' }],
    ['planta', { en: [2.7, 0, -2.3], alto: 1.35, maceta: '#c8532f', semilla: 3 }],
    ['planta', { en: [-2.5, 0, 1.9], alto: 1.5, maceta: '#c8532f', color: '#3e9a38', semilla: 7 }],
    ['cortina', { en: [-2.0, 0, -2.74], ancho: 1.7, alto: 2.75, color: '#7b2d6b', abierta: true }],
    ['ventana', { en: [-2.0, 0.9, -2.875], ancho: 0.95, alto: 1.6, cruz: true, cristal: true }],
    // moving boxes in the empty flat
    ['caja', { en: [-2.45, 0, 0.9], tam: [0.7, 0.55, 0.55], tipo: 'carton', gira: 14 }],
    ['caja', { en: [-2.5, 0.55, 0.92], tam: [0.55, 0.4, 0.5], tipo: 'carton', gira: -8 }],
    ['caja', { en: [-2.4, 0, 0.1], tam: [0.6, 0.45, 0.5], tipo: 'carton', gira: -5 }],
    ['departamento_marco', { en: [-2.82, 1.4, -1.0], gira: 90, id: 'marco' }],
    ['lampara', { en: [0.2, 3.2, -0.3], tipo: 'techo', alto: 0.55, color: '#f6e6b0', fuerza: 1.4, alcance: 6, id: 'lampara_techo' }],
    ['libros', { en: [-1.0, 0.02, -0.5], n: 5 }],
    // --- zona balcón (pared derecha) ---
    ['ventana', { en: [3.125, 0, -1.8], gira: -90, ancho: 1.5, alto: 2.3, cruz: false, cristal: false, alfeizar: false, grosor: 0.25, marco: '#d9b98a' }],
    ['departamento_hoja', { en: [3.0, 0, -2.55], gira: -90, ancho: 0.75, alto: 2.25, abierta: 92, lado: -1, marco: '#e6d3a8' }],
    ['departamento_hoja', { en: [3.0, 0, -1.05], gira: 90, ancho: 0.75, alto: 2.25, abierta: 92, lado: 1, marco: '#e6d3a8' }],
    ['cortina', { en: [2.99, 0, -0.55], gira: -90, ancho: 1.2, alto: 2.8, color: '#7b2d6b', abierta: true }],
    ['cortina', { en: [2.99, 0, -3.0], gira: -90, ancho: 0.5, alto: 2.8, color: '#7b2d6b' }],
    ['cuadro', { en: [2.98, 1.7, 0.9], gira: -90, ancho: 0.8, alto: 0.6, tipo: 'mapa', marco: '#e0a526', semilla: 6 }],
    ['puente_brooklyn', { en: [170, -4, -20], id: 'puente', vano: 70 }],
    ['departamento_charco', { en: [2.95, 0.0, -1.8], largo: 4.2, ancho: 1.4 }],
    ['departamento_balcon', { en: [3.25, 0.02, -1.8], id: 'balcon' }],
  ],
  banco: {
    centro: [0, 0, -0.5], amplitud: 8,
    figurantes: [[0.4, 0, 0.5], [-0.9, 0, 0.6]],
    camaras: [
      { a: ['figurante1', 'figurante2'], alto: 3.3, apunta: 0.5, lado: 0, focal: 40 },
      { a: [0.7, 1.2, 0.9], plano: 'detalle', lado: 0, focal: 50 },
      { pos: [-2.0, 1.25, 3.9], mira: [1.3, 0.3, -1.8], focal: 26 },
      { pos: [1.0, 1.45, -1.0], mira: [-3, 1.4, -1.0], focal: 35 },
      { pos: [-0.3, 1.5, 0.3], mira: [4.5, 1.3, -1.8], focal: 24 },
    ],
  },
};
