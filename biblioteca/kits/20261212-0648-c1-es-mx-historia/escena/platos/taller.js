// el taller de carpintero escondido en el bosque (Dorchester, Massachusetts, 1776)
// Claro de pinos nevados al atardecer: marcos de madera (chandeliers) rellenos de heno y ramas, hoguera, caballetes.
// Ejes: la cámara mira a −Z desde +Z. Putnam en el centro, el coronel a la derecha, soldado4 a la izquierda.
import '../piezas/marco-heno.js';
import '../piezas/taller-pino.js';
import '../piezas/taller-paca.js';
import '../piezas/taller-fajina.js';
import '../piezas/taller-caballete.js';
import '../piezas/taller-monton.js';
import '../piezas/taller-serrin.js';
import '../piezas/taller-cobertizo.js';
import '../piezas/taller-pajas.js';

const NIEVE = '#e9f0ff';
const piezas = [];
const P = (...a) => piezas.push(a);

// --- marcos de Putnam (los tres de la historia) ---
P('marco-heno', { en: [0.4, 0, -1.7], relleno: 0, semilla: 2, id: 'marco_a' });                               // solo armazón, detrás de Putnam
P('marco-heno', { en: [-1, 0, 1.5], escala: 0.6, gira: 4, relleno: 0.5, semilla: 3, id: 'marco_b' });         // a medio rellenar, para el detalle
P('taller_pajas', { en: [-1, 0, 1.5], escala: 0.6, gira: 4, alto: 1.25, semilla: 3 });                       // pajas y ramas que asoman del marco_b
P('marco-heno', { en: [4.6, 0, -2.4], gira: -18, relleno: 1, semilla: 5, id: 'marco_c' });                    // lleno

// --- hoguera y sus asientos ---
P('hoguera', { en: [-3.5, 0, -1.7], tam: 1.15, id: 'hoguera', fuerza: 3.2, alcance: 11 });
P('tronco', { en: [-4.9, 0, -0.4], gira: 75, largo: 2, radio: 0.3 });
P('tocon', { en: [-2.6, 0, -0.6], alto: 0.45 });
P('tocon', { en: [-5.4, 0, -2.2], alto: 0.4, radio: 0.34 });
P('taller_serrin', { en: [-1.2, 0, -1.6], semilla: 2 });

// --- el banco de trabajo ---
P('taller_caballete', { en: [-2.5, 0, -2.7], gira: 8, serrucho: true });
P('taller_caballete', { en: [1.9, 0, -2.9], gira: -12 });
P('taller_caballete', { en: [-1.3, 0, -3.6], gira: 4, tablon: false });
P('tocon', { en: [-4.6, 0, 1.4], alto: 0.5, hacha: true });
P('taller_serrin', { en: [0.9, 0, 0.7], semilla: 1 });
P('taller_serrin', { en: [-0.5, 0, -0.7], semilla: 4 });
P('taller_serrin', { en: [1.8, 0, -2.2], semilla: 3 });
P('taller_serrin', { en: [-1.6, 0, 0.2], semilla: 5 });
P('barril', { en: [3.9, 0, -3.1], alto: 0.95 });
P('barril', { en: [4.5, 0, -3.5], alto: 0.9, color: '#8e5a2e' });
P('cubo', { en: [0.9, 0, -0.9], agua: null });
P('caja', { en: [3.3, 0, -1.3], tam: [0.7, 0.45, 0.5], gira: 25 });

// --- materia prima: troncos, heno, ramas ---
P('tronco', { en: [-6.2, 0, -4.0], gira: 12, largo: 2.8 });
P('tronco', { en: [-6.0, 0.55, -4.1], gira: 8, largo: 2.6, radio: 0.3 });
P('tronco', { en: [2.4, 0, -5.4], gira: -8, largo: 2.6 });
P('tronco', { en: [6.4, 0, -0.5], gira: 90, largo: 2.2, radio: 0.3 });
P('taller_paca', { en: [5.3, 0, -0.2], gira: 90 });
P('taller_paca', { en: [5.3, 0.45, -0.2], gira: 80 });
P('taller_paca', { en: [4.3, 0, -0.9], gira: 20 });
P('taller_paca', { en: [-3.4, 0, -4.4], gira: -10 });
P('taller_paca', { en: [-2.6, 0, -4.9], gira: 14 });
P('taller_paca', { en: [-3.0, 0.45, -4.7], gira: 5 });
P('taller_fajina', { en: [-4.6, 0, -3.3], gira: 14 });
P('taller_fajina', { en: [-4.5, 0.27, -3.4], gira: 20 });
P('taller_fajina', { en: [-4.9, 0, -3.0], gira: -6 });
P('taller_fajina', { en: [2.9, 0, 2.0], gira: -16 });
P('taller_fajina', { en: [-3.0, 0, 2.2], gira: 25 });
P('taller_fajina', { en: [0.2, 0.08, -4.6], gira: 0 });
P('taller_monton', { en: [-2.1, 0, 2.3], gira: 40, ancho: 1.5, semilla: 2 });
P('taller_monton', { en: [1.4, 0, -1.2], ancho: 1.2, semilla: 4 });
P('taller_monton', { en: [3.0, 0, 3.0], ancho: 1.3, semilla: 6 });

// --- la cabaña de obra, al fondo, para que se lea «taller» ---
P('taller_cobertizo', { en: [-6.8, 0, -6.2], gira: 22 });
P('antorcha', { en: [-2.5, 0, 2.5], pie: true, fuerza: 2.4, alcance: 8 });
P('antorcha', { en: [3.9, 0, 0.9], pie: true, fuerza: 2.0, alcance: 8 });

// --- nieve y terreno: suelo pisado, ventisqueros, rocas ---
P('camino', { en: [0, 0.015, -1.2], gira: 90, largo: 9, ancho: 4.5, textura: 'tierra', color: '#b7aac6' });
P('camino', { en: [-3.2, 0.02, -1.6], gira: 0, largo: 5, ancho: 2.4, textura: 'tierra', color: '#a79bb8' });
P('colina', { en: [-8.5, 0, -5], radio: 4.5, alto: 0.9, color: NIEVE });
P('colina', { en: [8.5, 0, -4], radio: 4, alto: 0.8, color: NIEVE });
P('colina', { en: [0, 0, -11], radio: 6, alto: 1, color: '#f4f8ff' });
P('colina', { en: [-4, 0, 6.5], radio: 3.5, alto: 0.6, color: NIEVE });
P('colina', { en: [5.5, 0, 6], radio: 3.2, alto: 0.55, color: NIEVE });
P('roca', { en: [-7.2, 0, -1.0], tam: 1.1, color: '#c8d4ef', semilla: 3 });
P('roca', { en: [7.2, 0, -2.4], tam: 0.9, color: '#c8d4ef', semilla: 5 });
P('roca', { en: [3.8, 0, 3.8], tam: 0.6, color: '#c8d4ef', semilla: 7 });
P('arbusto', { en: [-7, 0, -6.4], color: '#2f7556', alto: 1.0, semilla: 4 });
P('arbusto', { en: [6.4, 0, -6.2], color: '#2f7556', alto: 1.2, semilla: 6 });
P('hierba', { en: [-1.2, 0, 3.4], color: '#b9a86a', alto: 0.35 });
P('hierba', { en: [2.2, 0, 3.6], color: '#b9a86a', alto: 0.35, semilla: 3 });

// --- pinos nevados cerrando el claro en círculo ---
const pinos = (n, rx, rz, a0, alto, jit, sem, cy = -1.5) => {
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2, j = 1 + Math.sin(i * 12.9898 + sem) * jit;
    const h = alto[0] + (alto[1] - alto[0]) * (0.5 + 0.5 * Math.sin(i * 7.31 + sem * 3));
    const px = Math.cos(a) * rx * j, pz = cy + Math.sin(a) * rz * j;
    if (pz > 3.5 && Math.abs(px) < 9) continue;   // el frente (donde está la cámara) queda abierto
    P('taller_pino', { en: [Math.cos(a) * rx * j, 0, cy + Math.sin(a) * rz * j], alto: h, semilla: sem * 31 + i, gira: i * 47 });
  }
};
pinos(15, 10.5, 9.5, 0.2, [6.5, 9], 0.08, 1);
pinos(16, 15, 14, 0.5, [8.5, 11.5], 0.1, 2);
pinos(8, 7.6, 7.8, 0.9, [3.2, 5], 0.06, 3);      // pinos jóvenes, más cerca
pinos(18, 21, 19, 0.1, [10, 13], 0.1, 4);

export default {
  luz: { base: 'atardecer', sol: { az: 125, el: 9, color: [1.0, 0.52, 0.24], fuerza: 1.7 }, niebla: { cerca: 22, lejos: 120 } },
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tierra', color: NIEVE, metros: 5, piedras: 8 }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 320, alto: 70, base: -4, color: '#c9d5f3', color2: '#b7c4ea', bruma: 0.3, semilla: 3 },
    { tipo: 'bosque', pinos: true, distancia: 120, alto: 38, base: -2, color: '#2c5f6e', semilla: 2, bruma: 0.2 },
  ],
  marcas: {
    putnam: [0, 0, 0], coronel: [2.8, 0, 0.5], soldado4: [-2, 0, 0.5], marco_detalle: [-1, 0, 1.5],
    hoguera: [-3.5, 0, -1.7], claro: [0, 0, -1],
  },
  piezas,
  banco: {
    centro: [0, 0, -1], amplitud: 14,
    figurantes: [[0, 0, 0], [2.8, 0, 0.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 8, focal: 40 },                                  // 8: medio de putnam
      { a: [-0.5, 1.0, -1.5], alto: 11, apunta: 0.5, altura: 5, focal: 30 },                        // 8: conjunto del claro
      { pos: [-0.95, 0.75, 3.1], mira: [-0.95, 0.6, 1.5], focal: 35 },                                              // 9: detalle del marco
      { a: 'figurante2', plano: 'medio', lado: -14, focal: 45 },                                // 10: medio del coronel
      { a: [0.3, 1.0, 0], alto: 7.5, apunta: 0.5, altura: 4, focal: 32 },                       // 10: conjunto
    ],
  },
};
