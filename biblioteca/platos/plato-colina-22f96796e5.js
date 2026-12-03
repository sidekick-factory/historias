// Plató «colina»: la colina de Gálata de noche, vista de perfil desde +Z (a lo largo de X). Planos 1, 2, 9, 10, 11, 15, 16, 17, 18, 21.
//   agua del Bósforo (x < -24) · orilla de tierra con rocas (x -24..-15, y = 0) · ladera (x -15..-4) · cresta (x -4..4, y = 5) ·
//   ladera (x 4..15) · agua del Cuerno de Oro (x > 15). La pista de troncos va por z = 0. La luna sale detrás de la cresta.
import '../piezas/galera.js';
import '../piezas/colina-loma.js';
import '../piezas/colina-pista.js';
import '../piezas/colina-buey.js';
import '../piezas/colina-cuerda.js';
import '../piezas/colina-reflejo.js';
import { alto, angulo } from '../piezas/colina-loma.js';
import { TIRO } from '../piezas/colina-buey.js';

const G = Math.PI / 180;
const r2 = (v) => Math.round(v * 100) / 100;
const yS = (x, z = 0) => r2(alto(x, z));
const TRONCO = 0.26;                       // grosor de la pista: lo que se apoya en ella va 0,26 m sobre el terreno
const CUBIERTA = 1.4;                      // galera con calado 0: la cubierta (donde se pisa) a 1,40 sobre su `en`
/** Punto apoyado sobre la pista en x (desplazado `d` m por la normal de la ladera) y su giro. */
function apoyo(x, d = TRONCO) { const a = angulo(x) * G; return { en: [r2(x - d * Math.sin(a)), r2(alto(x) + d * Math.cos(a)), 0], a: r2(angulo(x)) }; }
/** Lleva un punto local (de una pieza girada `a` grados en Z y puesta en `en`) al mundo. */
function mundo(en, a, [lx, ly, lz]) { const c = Math.cos(a * G), s = Math.sin(a * G); return [r2(en[0] + lx * c - ly * s), r2(en[1] + lx * s + ly * c), r2(en[2] + lz)]; }
const PROA = [3.55, 1.5, 0];               // donde se ata la cuerda en la galera (local)

// galeras
const g1 = { en: [0, r2(alto(0) + TRONCO), 0], a: 0 };
const g2 = apoyo(-10.5);
const g3 = apoyo(9);
const gT = { en: [-19, -0.04, 5], a: -1.5 };
const gP = { en: [-21, TRONCO, 0], a: 0 };
// yuntas
const b1 = apoyo(5.5, 0);
const b2 = apoyo(-5.6, 0);
const cub1 = g1.en[1] + CUBIERTA;

// antorchas de pie: [x, z, con luz]
const ANTORCHAS = [
  [-22.5, 2.4, true], [-17.5, -2.4, true], [-13.2, 2.5, true], [-7.0, -2.4, true], [-1.5, -2.6, true], [2.2, -2.6, true],
  [6.2, -2.4, true], [12.6, -2.4, true],
  [-20.0, -2.4, false], [-10.5, -2.4, false], [-15.6, 2.4, false], [14.2, 2.4, false], [-4.4, -2.5, false],
];
// cipreses y olivos detrás de la pista: [x, z, alto, tipo]
const ARBOLES = [
  [-22, -8, 6.5, 'pino'], [-19.5, -11, 7.5, 'pino'], [-16.5, -7.5, 5.5, 'redondo'], [-14, -10.5, 8, 'pino'], [-11.5, -7, 6.5, 'pino'],
  [-9, -12, 7, 'pino'], [-6, -8.5, 4.5, 'redondo'], [-1, -12.5, 8.5, 'pino'], [6.5, -7.5, 7, 'pino'], [8.5, -11.5, 6, 'pino'],
  [11, -8, 4.5, 'redondo'], [13.5, -10, 7.5, 'pino'], [16, -6.5, 5.5, 'pino'], [-24, -12, 6, 'pino'], [1.5, -14, 6.5, 'pino'],
];
const ROCAS = [ // [x, z, tam, semilla] (junto a la galera de tierra y por la orilla)
  [-22.9, 4.4, 1.1, 2], [-15.4, 4.3, 0.9, 5], [-20.3, 5.95, 0.55, 7], [-17.9, 6.0, 0.45, 3], [-23.2, 7.6, 0.7, 9], [-15.0, 7.4, 0.8, 4],
  [-19.4, 6.05, 0.3, 11], [-18.6, 6.3, 0.25, 12], [-16.6, 5.8, 0.35, 13], [-21.4, 5.7, 0.4, 14],
  [-16.2, -1.9, 0.5, 6], [-23.6, -1.0, 0.9, 8], [-12.5, -2.4, 0.7, 1], [10.5, 2.6, 0.6, 2], [13, 3.4, 0.9, 5], [3.4, -4.8, 0.8, 3],
];
// la cara de la loma que mira a cámara (z 5..11): piedras y matas para que no quede lisa
const FRENTE = [[-13, 6.2], [-10.8, 8.4], [-8.2, 5.6], [-6.5, 9.6], [-4.2, 7], [-1.4, 8.8], [0.8, 6.4], [2.6, 10.2], [5.2, 7.6], [7.6, 9.4], [10.4, 6.6], [12.8, 9]];
const MATAS = [[-12, 4.5], [-9.5, 6], [-6, 5], [-2, 6.5], [1, 5.5], [6.5, 4.5], [9, 6.5], [12.5, 5.5], [-4.5, 9], [3, 9.5], [-10, 9.5], [8, 10], [-14.6, 8.6], [-23.4, 9.8]];

export default {
  luz: { base: 'noche', sol: { az: 174, el: 17, fuerza: 1.0 }, cielo: { tamDisco: 7.5, halo: 0.85 }, niebla: { cerca: 40, lejos: 320 } },
  cielo: { nubes: 0 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 300, alto: 46, base: -4, color: '#3b4a9a', semilla: 2 },
    { tipo: 'ciudad', distancia: 170, alto: 30, base: -2, luces: true, encendidas: 0.5, semilla: 4 },
  ],
  marcas: {
    centro: [-4, 3, 0],
    sultan: [4.0, yS(4.0, 3.6), 3.6],
    cubierta1: [-1.0, r2(cub1), 0.5],
    cubierta2: [1.3, r2(cub1), 0.5],
    remero_q: [1.9, r2(cub1), 0.4],
    obrero1: [-11, yS(-11, 2.2), 2.2],
    obrero2: [-8, yS(-8, 2.2), 2.2],
    tirador1: [-4.4, yS(-4.4, 1.9), 1.9],
    tirador2: [-3.3, yS(-3.3, 1.9), 1.9],
    levanta1: [-20.8, 0, 6.5],
    levanta2: [-19.0, 0, 6.5],
    levanta3: [-17.2, 0, 6.5],
    // puntos útiles para encuadrar
    quilla_tierra: [-19, 0.25, 5.9],
    casco_pista: [-21, 0.7, 1.2],
    agua_der: [17.5, -0.1, 0],
    ladera_izq: [-9.5, yS(-9.5), 0],
  },
  piezas: [
    ['mar', { en: [0, -0.12, 0], ancho: 520, fondo: 420, color: '#2f84d8', velocidad: 0.25 }],
    ['colina-loma', { en: [0, 0, 0] }],
    ['colina-pista', { en: [0, 0, 0], id: 'pista' }],

    // las galeras (calado 0: quilla en su `en`; cubierta a +1,40)
    ['galera', { en: g1.en, id: 'galera1', calado: 0, rema: true }],
    ['galera', { en: g2.en, gira: [0, 0, g2.a], id: 'galera2', calado: 0, remos: 0, fase: 0.3 }],
    ['galera', { en: g3.en, gira: [0, 0, g3.a], id: 'galera3', calado: 0, rema: true, fase: 0.6, color2: '#2456c8' }],
    ['galera', { en: gT.en, gira: [0, 0, gT.a], id: 'galera_tierra', calado: 0, remos: 0, color2: '#1f8a4c' }],
    ['galera', { en: gP.en, id: 'galera_pista', calado: 0, remos: 0, color2: '#7b2d8e' }],

    // las yuntas y sus cuerdas
    ['colina-buey', { en: b1.en, gira: [0, 0, b1.a], id: 'buey1' }],
    ['colina-buey', { en: b2.en, gira: [0, 0, b2.a], id: 'buey2', fase: 0.4 }],
    ['colina-cuerda', { id: 'cuerda1', desde: mundo(g1.en, 0, PROA), hasta: mundo(b1.en, b1.a, TIRO), comba: 0.12 }],
    ['colina-cuerda', { id: 'cuerda2', desde: mundo(g2.en, g2.a, PROA), hasta: mundo(b2.en, b2.a, TIRO), comba: 0.12 }],
    ['cubo', { en: [-7.35, r2(alto(-7.35, 2.75) - 0.03), 2.75], gira: [0, 0, r2(angulo(-7.35))], id: 'cubo_grasa', agua: '#f2c230', color: '#8c96a8' }],

    // antorchas de pie a los lados de la pista
    ...ANTORCHAS.map(([x, z, luz]) => ['antorcha', { en: [x, r2(alto(x, z) - 0.06), z], pie: true, luz, fuerza: 2.6, alcance: 8 }]),
    // en la cresta: el brasero del sultán, estandartes y tiendas
    ['brasero', { en: [-1.8, yS(-1.8, 4.4), 4.4], fuerza: 2.2, alcance: 7 }],
    ['estandarte', { en: [-3.0, yS(-3.0, -3.4), -3.4], mastil: true, color: '#d42a2a', color2: '#f6eedb', emblema: 'estrella' }],
    ['estandarte', { en: [3.4, yS(3.4, -3.4), -3.4], mastil: true, color: '#d42a2a', color2: '#f6eedb', emblema: 'estrella' }],
    ['tienda', { en: [-1.5, yS(-1.5, -7.5), -7.5], color: '#f3e8cf', color2: '#c0392b' }],
    ['tienda', { en: [3.0, yS(3.0, -8.2), -8.2], radio: 1.4, color: '#f3e8cf', color2: '#2a8f6f' }],
    ['barril', { en: [-3.4, yS(-3.4, -2.4), -2.4] }],
    // la orilla de tierra: el taller de la pista (troncos de repuesto, grasa, carro) y una hoguera
    ['tronco', { en: [-21.8, 0, -3.2], largo: 2.6, radio: 0.3 }],
    ['tronco', { en: [-21.6, 0, -3.85], largo: 2.4, radio: 0.3 }],
    ['tronco', { en: [-21.7, 0.5, -3.52], largo: 2.5, radio: 0.28, gira: 4 }],
    ['carro', { en: [-17.8, 0, -4.4], carga: 'barriles', gira: 8 }],
    ['barril', { en: [-15.8, 0, -3.0], color: '#b07a3e' }],
    ['barril', { en: [-16.6, 0, -3.5], color: '#9a6535' }],
    ['fardo', { en: [-19.7, 0, -3.1], n: 3 }],
    ['hoguera', { en: [-22.6, 0, 8.8], fuerza: 2.6, alcance: 9 }],
    ['cubo', { en: [-21.9, 0, 9.6], agua: '#f2c230' }],
    ...ROCAS.map(([x, z, tam, semilla]) => ['roca', { en: [x, r2(alto(x, z) - 0.08 * tam), z], tam, semilla, color: '#a39cb4' }]),
    ['roca', { dispersa: { n: 9, zona: [-26.5, -10, -24, 11], semilla: 3, escala: [0.8, 1.6], gira: true, y: -0.35 } }],
    ['juncos', { dispersa: { n: 7, zona: [-24.6, -6, -23.8, 12], semilla: 5, escala: [0.9, 1.3], y: -0.05 } }],
    ['juncos', { dispersa: { n: 6, zona: [15.2, -4, 16.2, 10], semilla: 7, escala: [0.9, 1.3], y: -0.3 } }],
    ...FRENTE.map(([x, z], i) => (i % 2
      ? ['roca', { en: [x, r2(alto(x, z) - 0.12), z], tam: 0.6 + (i % 3) * 0.25, semilla: 20 + i, color: '#a39cb4' }]
      : ['arbusto', { en: [x, r2(alto(x, z) - 0.15), z], alto: 0.8, color: '#3f9a4a', semilla: 10 + i, flores: i % 4 ? null : '#ff5d73' }])),
    // el agua: el reflejo de la luna y la flota que espera (Bósforo) o que ya ha llegado (Cuerno de Oro)
    ['colina-reflejo', { en: [-3.2, -0.07, 40], largo: 26, ancho: 6 }],
    ['galera', { en: [-33, -0.1, -5], gira: -15, color2: '#c0392b' }],
    ['galera', { en: [-38, -0.1, 4], gira: 10, color2: '#2456c8' }],
    ['galera', { en: [25, -0.1, -7], gira: 160, color2: '#d4a017' }],
    ['galera', { en: [30, -0.1, 3], gira: 195, color2: '#c0392b' }],
    // la ladera de detrás: cipreses y olivos
    ...ARBOLES.map(([x, z, h, tipo], i) => ['arbol', { en: [x, r2(alto(x, z) - 0.1), z], alto: h, tipo, semilla: i + 1, color: tipo === 'pino' ? '#2f9a55' : '#6aa83e', tronco: '#6e4a2c' }]),
    ['arbusto', { en: [-13.5, yS(-13.5, -4.6) - 0.05, -4.6], color: '#3f9a4a', semilla: 2 }],
    ['arbusto', { en: [10.2, yS(10.2, -4.4) - 0.05, -4.4], color: '#3f9a4a', semilla: 4, flores: '#ffd23f' }],
    // primer término: matas de hierba
    ...MATAS.map(([x, z], i) => ['hierba', { en: [x, r2(alto(x, z) - 0.02), z], semilla: i + 3, alto: 0.6, ancho: 0.9, color: '#6cc24a' }]),
  ],
  banco: {
    centro: [-4, 3, 0],
    amplitud: 30,
    figurantes: [[-1.0, r2(cub1), 0.5], [4.0, yS(4.0, 3.6), 3.6]],
    camaras: [
      // plano 1: contrapicado bajo sobre galera1 en la cresta, con la luna detrás
      { pos: [2.2, 4.4, 8.6], mira: [0.4, 7.4, 0], focal: 24 },
      // plano 2: gran general de perfil
      { pos: [-4.5, 3.6, 44], mira: [-4.5, 5.2, 0], focal: 24 },
      // plano 11: medio en la cubierta de galera1
      { a: 'figurante1', plano: 'medio', lado: 12, altura: 4, focal: 40 },
      // plano 17: detalle bajo de la quilla de galera_tierra contra las rocas
      { pos: [-18.0, 0.32, 7.9], mira: [-19.3, 0.3, 5.7], focal: 32 },
      // plano 9: conjunto en la ladera izquierda
      { a: [-9.5, yS(-9.5) + 0.8, 1], plano: 'conjunto', lado: 20, altura: 6, focal: 35 },
      // plano 16: conjunto en la orilla de tierra
      { a: [-19, 1.6, 5.5], plano: 'general', altura: 8, focal: 32 },
      // plano 21: general de la ladera derecha y el agua del Cuerno de Oro
      { a: [11, 2.6, 0], plano: 'general', altura: 6, lado: -6, focal: 30 },
    ],
  },
};
