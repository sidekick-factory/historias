// fiesta — la sala del festejo (Ciudad de México, México, 2026)
// Sala de fiesta de 9 × 7 m: paredes naranja y turquesa, techo morado, banderines, papel picado, globos y piñatas; el pastel con una vela
// sobre la mesa y el calendario gigante («DICIEMBRE 25») en la pared del fondo. Dos ventanas al fondo por donde entra el sol (amanecer).
// Luz base interior_calido; los planos 22-23 la usan con `luz: 'amanecer'`.
// Marcas: pastel, calendario (centro del calendario), obispo, gente, mesa, ventana_izq, ventana_der.
// Piezas con id: pastel (partes base, arriba), calendario (partes normal, preguntas).
import '../piezas/calendario.js';
import '../piezas/fiesta-calendario.js';
import '../piezas/fiesta-pastel.js';
import '../piezas/fiesta-globos.js';
import '../piezas/fiesta-papelpicado.js';
import '../piezas/fiesta-pinata.js';
import '../piezas/fiesta-confeti.js';
import '../piezas/fiesta-regalos.js';
import '../piezas/fiesta-prolongacion.js';
import '../piezas/fiesta-sol.js';

const PARED = '#f08a2c', FONDO = '#14a89f', SUELO = '#e2b98b', TECHO = '#6a2a7a', ZOCALO = '#d6336c';
const GORROS = { sombreros: ['gorro', 'cinta', 'gorro', 'sombrero', 'gorra'], colores: ['#ff4d6d', '#ffd23f', '#7b2cbf', '#4cc9f0', '#ff7b00', '#2ec4b6', '#f72585'] };
const gente = (en, zona, n, semilla, extra = {}) => ({
  tipo: 'grupo', en, zona, n, separa: 0.62, accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla,
  base: { ropa: { color: '#ff4d6d', patron: 'liso' }, sombrero: 'gorro', pelo: 'corto', variantes: { ...GORROS, pelos: ['corto', 'largo', 'rizado', 'coleta', 'flequillo', 'tupe'] } },
  estado: { expresion: 'risa', pose: 'celebrar' }, ...extra,
});

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.4,
    pared: { tipo: 'enlucido', color: PARED }, pared_fondo: { tipo: 'enlucido', color: FONDO },
    suelo: { tipo: 'baldosa', color: SUELO }, techo: TECHO,
    zocalo: ZOCALO, zocaloAlto: 0.5,
    huecos: [{ pared: 'fondo', x: -3.0, y: 0.9, ancho: 1.5, alto: 1.7 }, { pared: 'fondo', x: 3.0, y: 0.9, ancho: 1.5, alto: 1.7 }],
  },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -6, color: '#8c7ad0', bruma: 0.5 },
    { tipo: 'ciudad', distancia: 120, alto: 26, base: -1, bruma: 0.35, luces: false },
  ],
  marcas: {
    pastel: [0, 0.78, -1.6], calendario: [0, 2.0, -3.45], obispo: [-2.2, 0, 0.4], gente: [0, 0, 1.2],
    mesa: [0, 0, -1.6], ventana_izq: [-3.0, 1.75, -3.5], ventana_der: [3.0, 1.75, -3.5],
  },
  piezas: [
    // lo grande y el fondo
    ['fiesta_prolongacion', { pared: PARED, suelo: SUELO, techo: TECHO, zocalo: ZOCALO, zocaloAlto: 0.5, largo: 7 }],
    ['fiesta_calendario', { en: [0, 0.95, -3.45], ancho: 1.7, alto: 2.1, id: 'calendario' }],
    ['ventana', { en: [-3.0, 0.9, -3.625], ancho: 1.5, alto: 1.7, marco: '#fff0c8', cortinas: '#ffd23f' }],
    ['ventana', { en: [3.0, 0.9, -3.625], ancho: 1.5, alto: 1.7, marco: '#fff0c8', cortinas: '#ffd23f' }],
    // sol que entra por las ventanas (charcos de luz sobre el suelo)
    ['fiesta_sol', { en: [0, 0, 0] }],
    // mesa del pastel
    ['alfombra', { en: [0, 0.015, -0.9], ancho: 3.6, largo: 3.0, color: '#d62f4a', borde: '#ffd23f', motivo: '#7b1a5c' }],
    ['mesa_simple', { en: [0, 0, -1.6], ancho: 2.6, fondo: 0.95, alto: 0.78, mantel: '#ffcf2e', color: '#8a4a2a' }],
    ['fiesta_pastel', { en: [0, 0.78, -1.6], ancho: 1.1, id: 'pastel' }],
    ['jarra', { tipo: 'copa', en: [-0.85, 0.78, -1.45] }], ['jarra', { tipo: 'copa', en: [-0.65, 0.78, -1.75] }],
    ['jarra', { tipo: 'copa', en: [0.85, 0.78, -1.45] }], ['jarra', { tipo: 'copa', en: [0.65, 0.78, -1.75] }],
    ['jarron', { en: [-1.1, 0.78, -1.62], alto: 0.5, color: '#e0314b', flores: true }],
    ['jarron', { en: [1.1, 0.78, -1.62], alto: 0.5, color: '#4d7cff', flores: true }],
    // mesas laterales
    ['mesa_simple', { en: [-3.3, 0, -2.3], ancho: 1.1, redonda: true, mantel: '#4d7cff', color: '#8a4a2a' }],
    ['mesa_simple', { en: [3.3, 0, -2.3], ancho: 1.1, redonda: true, mantel: '#ff3b5c', color: '#8a4a2a' }],
    ['jarron', { en: [-3.3, 0.75, -2.3], alto: 0.5, color: '#ffd23f', flores: true }],
    ['jarron', { en: [3.3, 0.75, -2.3], alto: 0.5, color: '#2ec4b6', flores: true }],
    ['silla', { en: [-2.5, 0, -2.0], gira: 25, color: '#ffd23f' }], ['silla', { en: [2.5, 0, -2.0], gira: -25, color: '#4cc9f0' }],
    ['silla', { en: [-4.0, 0, -1.7], gira: 12, color: '#ff3b5c' }],
    // techo: banderines, papel picado, lámparas, piñatas
    ['banderines', { en: [0, 3.3, -2.7], largo: 9, n: 20, caida: 0.5 }],
    ['banderines', { en: [0, 3.3, -0.2], largo: 9, n: 20, caida: 0.55 }],
    ['banderines', { en: [0, 3.3, 2.3], largo: 9, n: 20, caida: 0.5 }],
    ['fiesta_papelpicado', { en: [-2.95, 3.38, -3.3], largo: 2.9, n: 7, caida: 0.2 }],
    ['fiesta_papelpicado', { en: [2.95, 3.38, -3.3], largo: 2.9, n: 7, caida: 0.2 }],
    ['fiesta_papelpicado', { en: [0, 3.38, 1.0], largo: 8.6, n: 22, caida: 0.3 }],
    ['lampara', { tipo: 'techo', en: [-1.9, 3.4, -1.0], color: '#ff9f1c', fuerza: 1.6, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.9, 3.4, -1.0], color: '#ff4d6d', fuerza: 1.6, alcance: 6 }],
    ['fiesta_pinata', { en: [-1.9, 3.4, 0.6], cuelga: 1.0 }],
    ['fiesta_pinata', { en: [2.5, 3.4, -0.2], cuelga: 1.15, tam: 1.1, colores: ['#4d7cff', '#ffd23f', '#ff2e7e', '#00b8a9', '#ff7a1a', '#7b2ff7', '#7ed957'] }],
    // globos en las esquinas
    ['fiesta_globos', { en: [-4.1, 0, -3.0], n: 8, semilla: 2 }],
    ['fiesta_globos', { en: [4.1, 0, -3.0], n: 8, semilla: 5 }],
    ['fiesta_globos', { en: [-4.1, 0, 1.6], n: 7, semilla: 7 }],
    ['fiesta_globos', { en: [4.1, 0, 2.0], n: 7, semilla: 9, alto: 2.0 }],
    ['fiesta_globos', { en: [-1.5, 0, -3.1], n: 5, semilla: 11, alto: 1.5 }],
    // plantas y regalos
    ['maceta', { en: [-4.1, 0, -0.8], alto: 1.5, tipo: 'cactus' }],
    ['maceta', { en: [4.1, 0, 0.4], alto: 1.4, tipo: 'hojas' }],
    ['fiesta_regalos', { en: [-3.4, 0, 2.4], escala: 1.0 }],
    ['fiesta_regalos', { en: [3.2, 0, 2.6], escala: 0.9, gira: -20, colores: ['#4d7cff', '#ff3b5c', '#7b2ff7'], cintas: ['#ffffff', '#ffd23f', '#ffd23f'] }],
    ['fiesta_regalos', { en: [0.9, 0, -0.1], escala: 0.7, gira: 15, colores: ['#7ed957', '#ff8a1f', '#ff2e7e'] }],
    // confeti por el suelo
    ['fiesta_confeti', { en: [0, 0, 0.2], zona: [7.5, 6], n: 90, semilla: 3 }],
  ],
  multitudes: {
    gente: gente('gente', [3.4, 2.4], 9, 4, { en: [2.4, 0, 1.2] }),
    gente_izq: gente([-3.6, 0, 1.6], [1.4, 2.4], 3, 8),
    gente_fondo_izq: gente([-3.0, 0, -1.0], [1.5, 1.2], 3, 12),
    gente_fondo_der: gente([3.0, 0, -0.9], [1.5, 1.2], 3, 15),
  },
  banco: {
    centro: [0, 1.4, -1.6], amplitud: 9,
    figurantes: [[-2.2, 0, 0.4], [1.2, 0, 1.2]],
    camaras: [
      { pos: [0, 1.6, 6.8], mira: [0, 1.5, -1.6], focal: 22 },                           // planos 1 y 22: general desde +Z
      { a: 'calendario', alto: 3.2, apunta: 0.5, focal: 40 },                            // planos 2 y 23: calendario de frente
      { pos: [-1.5, 1.5, 2.4], mira: [-0.5, 2.0, -3.0], focal: 20 },                     // calendario con el obispo debajo
    ],
  },
};
