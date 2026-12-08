// taller · el cuarto del falsificador, de noche, 1925 (plano 4).
// Sala de 5 × 4 m con papel pintado verde botella, escritorio con flexo rojo, papeles oficiales y el sello de goma.
// Por la ventana del fondo, la noche de París con la Torre Eiffel encendida a lo lejos.
// Marcas: conde (detrás del escritorio, de cara) y mesa (el punto del papel donde estampa, a la altura del tablero).
// Piezas con id: sello (partes.cuerpo baja, partes.marca = huella), papel (la hoja que se estampa), monton, flexo, ventana, torre.
import { texturaPropia } from '../motor/src/motor.js';
import reparto from '../reparto.js';
import '../piezas/torre-eiffel.js';
import '../piezas/taller-papeles.js';
import '../piezas/taller-sello.js';
import '../piezas/taller-tampon.js';
import '../piezas/taller-tintero.js';

// Papel pintado: verde botella con rayas finas y rombos dorados (París, años veinte).
const papelPintado = texturaPropia('taller-papel-pintado', [0.5, 0.5], 256, (g, w, h) => {
  g.fillStyle = '#1b8a5a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#14744a'; g.fillRect(0, 0, w * 0.18, h); g.fillRect(w * 0.5, 0, w * 0.18, h);
  g.fillStyle = '#e8b93a';
  for (const [x, y] of [[w * 0.34, h * 0.25], [w * 0.84, h * 0.75]]) {
    g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 9, y); g.lineTo(x, y + 14); g.lineTo(x - 9, y); g.closePath(); g.fill();
  }
});

const MESA_Y = 0.78;           // alto del tablero del escritorio
const PAPEL_Y = MESA_Y + 0.0046; // la cara de arriba de la hoja suelta

export default {
  luz: {
    base: 'interior_calido',
    sol: { az: -38, el: 46, color: [1.0, 0.8, 0.56], fuerza: 0.5 },
    ambiente: { cielo: [0.34, 0.3, 0.46], suelo: [0.2, 0.16, 0.3] },
    cielo: { arriba: '#0b1246', medio: '#1c2a7e', horizonte: '#3d4cae', disco: '#f3f1ff', tamDisco: 3.0, halo: 0.55, estrellas: 1 },
    niebla: { color: '#2b3784', cerca: 60, lejos: 420 },
    fondo: { tinte: '#4a57b8', bruma: 0.3 },
    grado: { vineta: 0.32, contraste: 1.1, saturacion: 1.16 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: 5, fondo: 4, alto: 2.9,
    pared: papelPintado, zocalo: { tipo: 'madera', color: '#7a4424' }, zocaloAlto: 0.85,
    suelo: { tipo: 'tablones', color: '#9a6236' }, techo: '#3a2a3e',
    huecos: [{ pared: 'fondo', x: 1.05, y: 1.15, ancho: 1.0, alto: 1.3 }],
  },
  // la noche de París por la ventana (la cámara del plano 4 mira desde arriba: todo va bajo)
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 52, base: -62, color: '#26306e', color2: '#323d86', luces: true, encendidas: 0.45, semilla: 4 },
  ],
  marcas: {
    conde: [0, 0, -1.35],
    mesa: [0, PAPEL_Y, -0.75],
  },
  piezas: [
    // ---- la ventana y lo de fuera ----
    ['ventana', { en: [1.05, 1.15, -2.125], ancho: 1.0, alto: 1.3, marco: '#efe2c4', cortinas: '#c0392b', id: 'ventana' }],
    ['torre-eiffel', { en: [41, -40, -148], alto: 44, luces: true, id: 'torre' }],

    // ---- el escritorio y lo de encima ----
    ['alfombra', { en: [0, 0, -0.55], ancho: 3.0, largo: 2.4, color: '#a52a3c', borde: '#e3b33d', motivo: '#6e1626' }],
    ['escritorio', { en: [0, 0, -0.7], gira: 180, ancho: 1.7, fondo: 0.8, alto: MESA_Y, color: '#a8642e', patas: '#5b3a29' }],
    ['taller_papeles', { en: [0, MESA_Y, -0.75], n: 1, sellado: false, semilla: 2, id: 'papel' }],
    ['taller_sello', { en: [0, PAPEL_Y, -0.75], gira: -8, id: 'sello' }],
    ['taller_papeles', { en: [0.5, MESA_Y, -0.72], gira: -11, n: 9, sellado: true, semilla: 3, id: 'monton' }],
    ['taller_tampon', { en: [-0.36, MESA_Y, -0.48], gira: 10 }],
    ['lampara_flexo', { en: [-0.66, MESA_Y, -0.98], gira: 42, color: '#e23b3b', fuerza: 0.6, alcance: 2.6, id: 'flexo' }],
    ['taller_tintero', { en: [-0.4, MESA_Y, -1.0] }],
    ['taller_lupa', { en: [-0.72, MESA_Y, -0.55], gira: 20 }],
    ['vela', { en: [0.74, MESA_Y, -1.02], luz: false }],

    // ---- la pared del fondo ----
    ['cuadro', { en: [-0.9, 1.72, -1.99], ancho: 0.95, alto: 0.72, tipo: 'mapa', semilla: 3 }],
    ['reloj_pared', { en: [0.12, 2.42, -1.99], radio: 0.22, hora: 2.75, anda: false, marco: '#c9962f' }],
    ['estanteria', { en: [-1.85, 0, -1.82], ancho: 1.1, alto: 2.2, color: '#7a4424', semilla: 5 }],
    ['caja_fuerte', { en: [1.95, 0, -1.55], gira: -24, ancho: 0.7, alto: 0.85, fondo: 0.65, color: '#3f5a8a', oro: false }],
    ['taller_papeles', { en: [1.95, 0.85, -1.55], gira: -30, n: 5, sellado: true, semilla: 6 }],

    // ---- las paredes de los lados ----
    ['cuadro', { en: [2.49, 1.65, -0.65], gira: -90, ancho: 0.6, alto: 0.8, tipo: 'retrato', semilla: 2 }],
    ['estante', { en: [2.49, 1.25, 0.55], gira: -90, ancho: 1.0, color: '#7a4424', semilla: 4 }],
    ['archivador', { en: [-2.2, 0, 0.35], gira: 90, color: '#8a5530', cajones: 4 }],
    ['estante', { en: [-2.49, 1.75, -0.7], gira: 90, ancho: 1.1, color: '#7a4424', semilla: 2 }],
    ['lampara', { en: [0.6, 2.9, 0.3], tipo: 'techo', alto: 0.55, color: '#c9962f', fuerza: 0.9, alcance: 4.5 }],

    // ---- el suelo ----
    ['silla', { en: [-1.15, 0, -1.25], gira: 32, color: '#7a4424', cojin: '#c0392b' }],
    ['papelera', { en: [0.68, 0.026, 0.02], color: '#5d6578', papeles: 4, semilla: 2 }],
    ['taller_bolas', { en: [0.2, 0.026, 0.1], n: 6, radio: 0.5, semilla: 2 }],
    ['taller_bolas', { en: [1.3, 0.026, 0.6], n: 4, radio: 0.4, semilla: 5 }],
    ['caja', { en: [-1.55, 0, 1.0], gira: 18, tam: [0.7, 0.5, 0.55], tipo: 'madera' }],
    ['taller_papeles', { en: [-1.55, 0.5, 1.0], gira: 30, n: 6, sellado: true, semilla: 7 }],
    ['taller_papeles', { en: [0.3, 0.032, 0.12], gira: 35, n: 1, sellado: false, semilla: 8 }],
    ['taller_papeles', { en: [-0.42, 0.032, 0.05], gira: -20, n: 1, sellado: true, semilla: 9 }],
    ['maletin', { en: [1.6, 0, 0.75], gira: -30, abierto: false, color: '#5a2e1a' }],
    ['libros', { en: [1.55, 0, -0.95], n: 5, semilla: 3 }],
  ],
  banco: {
    centro: [0, 0, -0.8],
    figurantes: [[0, 0, -1.35], [-1.4, 0, 0.3]],
    camaras: [
      // 1) plano 4: medio del conde detrás de la mesa, desde arriba, con el sello y los papeles delante
      { pos: [0, 2.35, 1.25], mira: [0, 0.85, -0.85], focal: 28 },
      // 2) el cuarto entero
      { pos: [0.3, 1.9, 3.6], mira: [0, 0.95, -1], focal: 24 },
      // 3) detalle de la mesa (sello y papeles)
      { a: 'sello', plano: 'detalle', altura: 35, focal: 40 },
    ],
    corto: {
      reparto: { figurante1: reparto.conde, figurante2: reparto.colega1 },
    },
  },
};
