// Plató «salon»: el salón de la mansión de Ella (París, 1890). Ficha en planos.md → «salon».
// Sala de 10 × 8 × 4 m: pared del fondo en z = −4, laterales en x = ±5. Caja fuerte en el centro-derecha mirando a +Z,
// retrato del millonario a la izquierda del ventanal, puerta de los acreedores en la pared izquierda.
import '../piezas/caja-humbert.js';
import '../piezas/salon-retrato.js';
import '../piezas/salon-arana.js';
import '../piezas/salon-molduras.js';

const PAPEL = { tipo: 'papel', color: '#2f6f8f' };
const ROJO = '#c8283c', ORO = '#f2c230';

// acreedores: banqueros de chistera y bombín, trajes gris, marrón y azul oscuro (nadie fucsia)
const BANQUERO = {
  ropa: { color: '#6b6f7a', patron: 'traje' }, sombrero: 'chistera',
  variantes: { sombreros: ['chistera', 'sombrero', 'chistera'], colores: ['#6b6f7a', '#7a5236', '#2c3a5e', '#55585f', '#8a6a4a'] },
};

export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 10, fondo: 8, alto: 4,
    pared: PAPEL, suelo: { tipo: 'tablones', color: '#b0703a' }, techo: '#24506a',
    zocalo: '#f3e6c6', zocaloAlto: 1.0,
    huecos: [
      { pared: 'fondo', x: 2.8, y: 0.3, ancho: 1.6, alto: 3.1 },   // ventanal
      { pared: 'izq', x: 0.5, y: 0, ancho: 1.2, alto: 2.6 },        // puerta de los acreedores
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 16, base: -8, luces: true, encendidas: 0.35, semilla: 4 },
  ],
  marcas: {
    caja: [0.6, 0, -2.2],
    ella: [-0.7, 0, -1.6],
    banquero: [1.9, 0, -1.2],
    retrato: [-2.4, 2.4, -3.95],
    sobrino1: [-1.9, 0, -1.3],
    sobrino2: [-2.8, 0, -1.0],
    juez: [2.4, 0, -1.0],
    cerrajero: [1.3, 0, -1.3],
    puerta: [-4.6, 0, 0.5],
  },
  piezas: [
    // la caja de la historia
    ['caja-humbert', { en: 'caja', id: 'caja' }],
    // paredes: molduras, ventanal con cortinas, puerta
    ['salon-molduras', { tramos: [
      [-5, -4, 2.0, -4], [3.6, -4, 5, -4], [2.0, -4, 3.6, -4, true, false, false],
      [-5, 4, -5, 1.15], [-5, -0.15, -5, -4], [-5, 1.15, -5, -0.15, true, false, false],
      [5, -4, 5, 4],
    ] }],
    ['ventana', { en: [2.8, 0.3, -4.125], ancho: 1.6, alto: 3.1, marco: '#f3e6c6', cortinas: null }],
    ['cortina', { en: [2.8, 0, -3.8], ancho: 2.9, alto: 3.75, abierta: true, color: ROJO, barra: ORO }],
    ['puerta_interior', { en: [-5.125, 0, 0.5], gira: 90, ancho: 1.2, alto: 2.6, color: '#7a3f22', marco: '#f3e6c6', id: 'puerta_salon' }],
    ['columna', { en: [-4.65, 0, -3.65], alto: 4, radio: 0.26, color: '#f3e6c6' }],
    ['columna', { en: [4.65, 0, -3.65], alto: 4, radio: 0.26, color: '#f3e6c6' }],
    // pared del fondo: retrato sobre el sofá, espejo dorado sobre la caja
    ['salon-retrato', { en: [-2.4, 2.4, -3.99], id: 'retrato' }],
    ['espejo', { en: [0.6, 2.75, -3.99], escala: 1.45, marco: ORO }],
    ['sofa', { en: [-2.4, 0, -3.45], ancho: 2.3, color: '#e0a83a', cojines: 3, patas: '#5b3a29' }],
    ['candelabro', { en: [-4.0, 0, -3.5], fuerza: 1.3, alcance: 4 }],
    ['candelabro', { en: [-0.85, 0, -3.5], fuerza: 1.3, alcance: 4 }],
    ['mesa_simple', { en: [-2.45, 0, -2.45], ancho: 0.8, fondo: 0.8, alto: 0.6, redonda: true, color: '#6e3a22', mantel: null }],
    ['jarron', { en: [-2.45, 0.6, -2.45], alto: 0.45, color: '#f5efe0', franja: '#2f6f8f', flores: true }],
    ['maceta', { en: [1.65, 0, -3.55], alto: 1.3, color: '#3fae4f', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [4.15, 0, -3.5], alto: 1.6, color: '#3fae4f', tiesto: '#c9683f', semilla: 5 }],
    // pared izquierda: consola con jarrón y palmatoria, cuadro
    ['mesa_simple', { en: [-4.72, 0, -2.0], gira: 90, ancho: 1.3, fondo: 0.45, alto: 0.85, color: '#6e3a22', mantel: null }],
    ['jarron', { en: [-4.72, 0.85, -2.4], alto: 0.4, color: '#e23b3b', franja: ORO, flores: false }],
    ['candelabro', { en: [-4.72, 0.85, -1.6], palmatoria: true, fuerza: 0.8, alcance: 3 }],
    ['cuadro', { en: [-4.99, 2.35, -2.0], gira: 90, ancho: 1.3, alto: 0.95, tipo: 'paisaje', semilla: 3, marco: ORO }],
    ['cuadro', { en: [-4.99, 2.3, 2.4], gira: 90, ancho: 0.8, alto: 1.0, tipo: 'retrato', semilla: 7, marco: ORO }],
    // pared derecha: librerías, cuadro, reloj
    ['estanteria', { en: [4.83, 0, -2.4], gira: -90, ancho: 1.1, alto: 2.3, color: '#6e3a22', semilla: 3 }],
    ['estanteria', { en: [4.83, 0, -1.2], gira: -90, ancho: 1.1, alto: 2.3, color: '#6e3a22', semilla: 8 }],
    ['cuadro', { en: [4.99, 2.4, 0.6], gira: -90, ancho: 1.4, alto: 1.0, tipo: 'paisaje', semilla: 9, marco: ORO }],
    ['reloj_pared', { en: [4.99, 3.1, -1.8], gira: -90, radio: 0.28, marco: ORO }],
    // suelo: alfombra roja, alfombra redonda, cofre de «pruebas»
    ['alfombra', { en: [0.3, 0.012, -0.6], ancho: 6.2, largo: 5.2, color: ROJO, borde: ORO, motivo: '#f0a83a' }],
    ['alfombra', { en: [-2.45, 0.022, -2.6], ancho: 2, largo: 1.6, redonda: true, color: '#f3e6c6' }],
    ['cofre', { en: [3.9, 0, -2.6], gira: -30, color: '#7a4424', abierto: 0 }],
    // techo: la araña
    ['salon-arana', { en: [0.3, 4, -1.2], alto: 1.15 }],
    // primer término (a los lados, fuera de la línea de cámara)
    ['lampara', { en: [-4.3, 0, 2.6], tipo: 'pie', color: '#e0a83a', fuerza: 1.2, alcance: 4 }],
    ['sofa', { en: [-3.7, 0, 3.4], gira: 125, ancho: 1.1, color: '#e0a83a', cojines: 1, patas: '#5b3a29' }],
    ['maceta', { en: [4.4, 0, 3.0], alto: 1.5, color: '#3fae4f', tiesto: '#2f6f8f', semilla: 11 }],
    ['mesa_simple', { en: [4.3, 0, 1.6], ancho: 0.6, fondo: 0.6, alto: 0.7, redonda: true, color: '#6e3a22', mantel: null }],
    ['lampara', { en: [4.3, 0.7, 1.6], tipo: 'mesa', color: '#2fa36b', fuerza: 0.9, alcance: 3 }],
  ],
  multitudes: {
    // plano 15: la fila de acreedores desde la puerta hasta delante de la caja
    fila: { tipo: 'fila', en: [-4.0, 0, 0.7], hasta: [-0.1, 0, -0.95], n: 8, mira: 'der', semilla: 5, variantes: 6,
            base: BANQUERO, estado: { objeto: 'maletin', expresion: 'serio' } },
    // plano 20: acreedores furiosos a los dos lados, dejando libre el centro y la línea de cámara
    acreedores: { tipo: 'formacion', en: [0.8, 0, 1.5], filas: 7, columnas: 2, separa: [5.6, 0.33], desorden: 0.08,
                  accion: 'vitorea', mira: 'mezcla', semilla: 9, variantes: 8,
                  base: BANQUERO, estado: { expresion: 'enfado' } },
  },
  banco: {
    centro: [0.6, 1, -2.2], amplitud: 9,
    figurantes: [[-0.7, 0, -1.6], [1.9, 0, -1.2]],
    camaras: [
      { a: 'caja', plano: 'entero', lado: 10 },                  // planos 1, 3, 5
      { a: 'retrato', plano: 'medio', lado: -15 },               // plano 2 (ráfaga al retrato)
      { a: 'ella', plano: 'primer', lado: -15 },                 // planos 2 y 6
      { a: 'banquero', plano: 'primer', lado: 20 },              // plano 4
      { a: 'caja', plano: 'conjunto', lado: 20 },                // planos 15, 19, 20
    ],
  },
};
