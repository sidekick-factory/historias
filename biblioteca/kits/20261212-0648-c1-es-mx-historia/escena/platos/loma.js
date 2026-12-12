// la loma de Dorchester sobre Boston (Boston, EE. UU., 1776)
// Cima nevada llana; los seis marcos de heno en arco (m1…m6, de izquierda a derecha), la banqueta central donde se para el
// coronel, dos cañones en las troneras (c1, c2) que apuntan a −Z, y abajo, el puerto con la flota (barco1…3) y Boston lejos.
import '../piezas/marco-heno.js';
import '../piezas/loma-terreno.js';
import '../piezas/loma-pino.js';
import '../piezas/loma-heno.js';
import '../piezas/loma-pico.js';
import { alturaLoma, Y_MAR } from '../piezas/loma-terreno.js';

// arco de marcos: círculo de radio R con el ápice en z = −2,5; cada marco mira al centro
const R = 6.5, CZ = -2.5 + R;
const ANG = [-91.6, -63.8, -40, 40, 63.8, 91.6];          // grados desde −Z (positivo = hacia +X)
const marcos = ANG.map((a, i) => {
  const q = (a * Math.PI) / 180;
  return ['marco-heno', { id: 'm' + (i + 1), en: [R * Math.sin(q), 0, CZ - R * Math.cos(q)], gira: -a, semilla: i + 1 }];
});

// pinos en la ladera y en los flancos (asentados sobre la altura del terreno)
const pinos = [
  [-8.6, -6.5, 7.6], [-11.5, -2.2, 8.8], [-13.4, 3.2, 5.0], [-10.4, 8.4, 4.4], [-15.5, -8, 6.5], [-6.5, -12, 4.6],
  [8.9, -6.8, 8.2], [11.8, -1.8, 7.4], [13.6, 4.2, 4.8], [10.2, 9.0, 4.6], [15.8, -9, 6.2], [6.8, -12.5, 4.4], [-16.5, 1.5, 7.0], [-5.8, -15, 5.4], [5.2, -15.5, 5.0], [-12.5, -12, 6.0], [12.8, -13, 5.8],
].map(([x, z, h], i) => ['loma_pino', { en: [x, alturaLoma(Math.hypot(x, z)), z], alto: h, semilla: i + 1, gira: i * 47 }]);

const rocas = [[-7.2, 7.0, 0.9, '#aab4e6'], [7.4, 6.8, 0.7, '#a3add8'], [-9.5, -3.4, 1.3, '#b7bfea'], [9.6, -3.0, 1.1, '#aab4e6'], [-3.8, -8.6, 1.0, '#b2bbe8'], [4.2, -9.0, 0.8, '#a7b1de']]
  .map(([x, z, tam, color], i) => ['roca', { en: [x, alturaLoma(Math.hypot(x, z)) - 0.05, z], tam, color, semilla: i + 3, gira: i * 71 }]);

// Boston al otro lado del puerto: una orilla baja con casas de tejado nevado y el campanario
const ORILLA = { x: 0, z: -122, R: 70, F: 0.3, alto: 4 };
const alturaOrilla = (x, z) => ORILLA.alto * Math.sqrt(Math.max(0, 1 - ((x - ORILLA.x) / ORILLA.R) ** 2 - ((z - ORILLA.z) / (ORILLA.R * ORILLA.F)) ** 2));
const casasBoston = [];
{
  const col = ['#e8d8bd', '#d9a58b', '#c9b48f', '#e6c9a0', '#b9c2e0', '#f0e2c4'];
  for (let i = 0; i < 26; i++) {
    const x = -52 + i * 4.1 + (i % 3) * 0.8, z = ORILLA.z + ((i * 7) % 5 - 2) * 3.2 - 6 * (i % 2);
    const h = alturaOrilla(x, z);
    if (h < 0.6) continue;
    casasBoston.push(['casa', { en: [x, Y_MAR + h - 0.5, z], ancho: 4 + (i % 3), fondo: 3.6, pisos: 1 + (i % 3 === 0 ? 1 : 0), color: col[i % col.length], tejado: i % 2 ? '#dfe6ff' : '#c9d2f5', luces: true, semilla: i + 1 }]);
  }
  casasBoston.push(['torre', { en: [-6, Y_MAR + alturaOrilla(-6, ORILLA.z - 8) - 0.5, ORILLA.z - 8], radio: 1.5, alto: 15, cuadrada: true, color: '#efe4cf', tejado: '#e6ecff', ventanas: 2 }]);
}

export default {
  luz: 'noche',
  cielo: { nubes: 5 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 80, base: -12, color: '#9fb0ee', bruma: 0.5, repite: 1, semilla: 4 },
    { tipo: 'colinas', distancia: 440, alto: 34, base: -10, color: '#d4dcff', bruma: 0.35, repite: 3, semilla: 2 },
    { tipo: 'ciudad', distancia: 380, alto: 40, base: -9, color: '#6c74b6', bruma: 0.45, repite: 1, luces: true, encendidas: 0.5, semilla: 7 },
  ],
  marcas: {
    cima: [0, 0, 0], arco: [0, 0, -2.5],
    soldado1: [-1.2, 0, 1.5], soldado2: [1.4, 0, 1.5], soldado3: [2.8, 0, 0.5], putnam: [0, 0, 2.5],
    c1: [-2, 0, -2.5], c2: [2, 0, -2.5], flota: [0, 2, -40], coronel: [0.6, 1.4, -2.5],
  },
  piezas: [
    // la tierra y el mar
    ['loma_terreno', {}],
    ['mar', { en: [0, Y_MAR, 0], ancho: 760, fondo: 760, color: '#2a5fc4', velocidad: 0.4 }],
    ['loma_monticulo', { en: [-9.5, 0, -1.5], radio: 6, alto: 1.5, fondo: 0.8 }],
    ['loma_monticulo', { en: [10.5, 0, -1.0], radio: 5.5, alto: 1.3, fondo: 0.9 }],
    ['loma_monticulo', { en: [-13, 0, 7], radio: 5, alto: 1.1, fondo: 1.2 }],
    ['loma_monticulo', { en: [14, 0, 8], radio: 4.5, alto: 1.0, fondo: 1.3 }],
    // Boston, al otro lado del agua
    ['loma_monticulo', { en: [ORILLA.x, Y_MAR - 0.3, ORILLA.z], radio: ORILLA.R, alto: ORILLA.alto, fondo: ORILLA.F }],
    ...casasBoston,
    // la flota
    ['barco', { id: 'barco1', en: [-13, Y_MAR + 0.03, -46], escala: 1.6, gira: 8, calado: 0.35 }],
    ['barco', { id: 'barco2', en: [1, Y_MAR + 0.03, -41], escala: 1.8, gira: -6, color: '#8a5a30' }],
    ['barco', { id: 'barco3', en: [15, Y_MAR + 0.03, -48], escala: 1.5, gira: 10, color2: '#2456c8' }],
    // el fuerte
    ...marcos,
    ['loma_parapeto', { id: 'banqueta', en: [0, 0, -2.5], ancho: 2.4 }],
    ['canon', { id: 'c1', en: [-2, 0, -2.5], gira: 90 }],
    ['canon', { id: 'c2', en: [2, 0, -2.5], gira: 90 }],
    ['estandarte', { en: [-3.2, 0, -4.8], mastil: true, color: '#2456c8', color2: '#f6eedb', emblema: 'estrella' }],
    // material y herramientas
    ['loma_paca', { en: [-5.6, 0, -0.6], gira: 55, filas: [3, 2, 1], semilla: 1 }],
    ['loma_paca', { en: [5.9, 0, -0.9], gira: -50, filas: [2, 1], semilla: 4 }],
    ['loma_paca', { en: [-3.6, 0, 4.4], gira: 10, filas: [2, 1], semilla: 7 }],
    ['loma_fajinas', { en: [4.2, 0, 3.8], gira: 25, filas: 4 }],
    ['loma_fajinas', { en: [-6.6, 0, 3.6], gira: -35, filas: 3, semilla: 3 }],
    ['barril', { en: [-0.9, 0, -4.1], color: '#8a5a33' }],
    ['barril', { en: [0.1, 0, -4.3], color: '#a9703c', escala: 0.9 }],
    ['barril', { en: [3.6, 0, -4.2] }],
    ['barril', { en: [-4.6, 0, 1.6], escala: 0.9 }],
    ['caja', { en: [1.4, 0, -4.2], tam: [0.8, 0.6, 0.8], gira: 12 }],
    ['caja', { en: [-1.9, 0, -4.4], tam: 0.7, gira: -20, tipo: 'madera' }],
    ['loma_pico', { id: 'pico', en: [-3.0, 0, 2.6], gira: 20 }],
    ['loma_helada', { en: [-1.2, 0.02, 2.2], radio: 1.0 }],
    ['loma_monticulo', { en: [0.8, 0, 5.6], radio: 1.8, alto: 0.28, fondo: 0.7 }],
    ['loma_monticulo', { en: [-2.6, 0, 4.9], radio: 1.3, alto: 0.3, fondo: 0.8 }],
    ['loma_monticulo', { en: [3.6, 0, 5.2], radio: 1.5, alto: 0.35, fondo: 0.6 }],
    ['loma_pico', { en: [2.3, 0, 3.7], gira: -25, inclina: -18 }],
    ['saco', { en: [4.0, 0, 2.3], gira: 20 }],
    ['saco', { en: [4.6, 0, 3.0], gira: -30, tumbado: true }],
    ['roca', { en: [-2.7, 0, 6.3], tam: 0.45, color: '#b7bfea', semilla: 12 }],
    ['roca', { en: [3.0, 0, 6.6], tam: 0.38, color: '#aab4e6', semilla: 13 }],
    ['carro', { en: [-9.2, 0, 4.0], gira: 35, carga: 'heno' }],
    ['roca', { en: [-1.9, 0, 7.6], tam: 0.5, color: '#b7bfea', semilla: 9 }],
    ...rocas,
    ...pinos,
    // luz cálida contra el azul
    ['hoguera', { en: [-4.9, 0, 3.4], luz: true, fuerza: 3, alcance: 11 }],
    ['brasero', { en: [5.0, 0, 2.6], luz: true, fuerza: 2.2, alcance: 8 }],
    ['antorcha', { en: [-2.4, 0, 0.3], pie: true, fuerza: 2.2, alcance: 8 }],
    ['antorcha', { en: [3.0, 0, -0.4], pie: true, fuerza: 2.2, alcance: 8 }],
  ],
  banco: {
    centro: [0, 0, -2], amplitud: 14,
    figurantes: [[-1.2, 0, 1.5], [0.6, 1.4, -2.5]],
    camaras: [
      { pos: [0.3, 1.2, 8.5], mira: [0, 1.9, -2.5], focal: 20 },                                         // 1 conjunto bajo desde +Z
      { a: 'figurante1', alto: 3.2, lado: 75, altura: 5, apunta: 0.55, focal: 40 },                    // 6 lateral (de un lado)
      { a: 'figurante1', alto: 3.2, lado: -75, altura: 5, apunta: 0.55, focal: 40 },                   // 6 lateral (del otro)
      { pos: [2.5, 1.5, 7.5], mira: [0.5, 1.4, -2.5], focal: 28 },                                     // 19 conjunto
      { a: ['m5', 'm6'], plano: 'primer', lado: 14, altura: 3, focal: 40 },                            // 19 primer de dos marcos
      { pos: [-2.0, 1.0, -0.2], mira: [0, 1.8, -40], focal: 30 },                                     // 21 tras el cañón c1 → flota
      { a: 'figurante2', plano: 'medio', lado: 8, altura: -4, focal: 40 },                             // 25 medio del coronel
      { pos: [2.2, 2.4, 0.6], mira: [0, 0.8, -40], focal: 30 },                                         // 25 mirando a flota
    ],
  },
};
