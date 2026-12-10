// Plató «oficina»: ventanilla de madera de un local diminuto en Boston, 1920. Sobres, cupones y lámpara cálida.
import '../piezas/banco-tabique.js';
import '../piezas/banco-campanilla.js';
import '../piezas/banco-reja.js';

const CREMA = '#e8c48a', MADERA = '#a8552b', LATON = '#e0a83a';
const REPISA = 1.065;

const CAMARAS = [
  { a: 'cajero', plano: 'medio', apunta: 0.8, lado: -6, altura: 2, focal: 50 },
  { a: ['cajero', 'cliente'], plano: 'medio', lado: -10, altura: 2, focal: 45 },
  { a: [1.3, 0, 0.6], plano: 'conjunto', apunta: 0.5, lado: -12, altura: 3, focal: 30 },
];

export default {
  luz: { base: 'atardecer', sol: { az: -38, el: 30, fuerza: 0.9 }, grado: { vineta: 0.28 } },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'adoquin', color: '#b9a48a' }, y: 0 },
  fondos: [{ tipo: 'ciudad', distancia: 60, alto: 22, base: 0, color: '#b5532f', color2: '#d98a4a', luces: true, encendidas: 0.4, bruma: 0.3 }],
  marcas: {
    cajero: [0, 0, -0.55],
    cliente: [0.6, 0, 0.6],
    puerta: [2.2, 0, 0.55],
    repisa: [0, REPISA, 0.15],
  },
  piezas: [
    ['ventanilla', { en: [0, 0, 0], id: 'ventanilla', texto: 'WINDOW', color: CREMA, reja: false }],
    ['banco_reja', { en: [0, 0, 0], id: 'reja' }],
    ['banco_tabique', { en: [0, 0, 0.15], ancho: 2.2, alto: 0.95, grosor: 0.03, zocaloAlto: 0, cornisa: false, paneles: 3 }],
    ['banco_tabique', { en: [-2.2, 0, 0], ancho: 2.2 }],
    ['banco_tabique', { en: [2.2, 0, 0], ancho: 2.2, puerta: true }],
    ['puerta_interior', { en: [2.2, 0, 0], id: 'puerta', color: '#7a4a2a', marco: LATON }],
    ['cartel', { tipo: 'poste', texto: 'BOSTON 1920', ancho: 1.4, altoCartel: 0.4, alto: 3.2, en: [-3.6, 0, 0.8], fondo: MADERA, colorTexto: '#ffd45a' }],
    ['farola', { en: [3.9, 0, 1.2] }],
    ['lampara', { tipo: 'mesa', en: [-0.5, REPISA, 0.24], color: '#c8641e', fuerza: 1.8, alcance: 4 }],
    ['banco_campanilla', { en: [0.42, REPISA, 0.26], escala: 1.4, id: 'campanilla' }],
    ['libros', { en: [-0.9, REPISA, 0.2], n: 3, semilla: 3 }],
    ['contrato', { en: [0.1, REPISA, 0.3], tumbado: true }],
    ['caja', { en: [-1.4, 0, 1.3], tam: 0.7, tipo: 'madera' }],
    ['saco', { en: [3.2, 0, 1.7], semilla: 2 }],
    ['buzon', { en: [-3.0, 0, 1.8] }],
  ],
  banco: {
    centro: [0.3, 0, 0.2],
    amplitud: 7,
    figurantes: [[0, 0, -0.55], [0.6, 0, 0.6]],
    camaras: CAMARAS,
  },
};
