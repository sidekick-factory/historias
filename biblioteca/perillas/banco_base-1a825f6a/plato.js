// Plató «banco»: ventanilla de un banco de Londres, 1822. Madera oscura, latón, lámparas de aceite.
// La línea de cajas va en z = 0 (público delante, +Z; el cajero detrás). Planos 5, 22 y 23: de frente a la ventanilla,
// a la altura de las caras.
import '../piezas/banco-tabique.js';
import '../piezas/banco-friso.js';
import '../piezas/banco-cordon.js';
import '../piezas/banco-campanilla.js';
import '../piezas/banco-escupidera.js';
import '../piezas/banco-reja.js';

const CREMA = '#b8743a', VERDE = '#8a3f1f', LATON = '#e8b23a', ACEITE = '#e8a23a';
const REPISA = 1.065;   // altura de la encimera de la ventanilla

// Cámaras de los planos reales (5, 22, 23), con los nombres del reparto de historia.js.
const CAMARAS = [
  { a: 'cajero', plano: 'medio', apunta: 0.8, lado: -6, altura: 2, focal: 50 },                                   // 5: medio al cajero tras la reja
  { a: ['cajero', 'sheriff'], plano: 'medio', lado: -10, altura: 2, focal: 45 },                       // 22: los dos por la ventanilla
  { a: ['agente1', 'sheriff', 'agente2'], plano: 'americano', altura: 3, focal: 35 },                // 23: americano a los tres
  { a: [1.3, 0, 0.6], plano: 'conjunto', apunta: 0.5, lado: -12, altura: 3, focal: 30 },                          // 23: entrada por la puerta
];

export default {
  luz: { base: 'interior_calido', sol: { az: -38, el: 52, fuerza: 0.85 }, grado: { vineta: 0.28 } },
  sala: {
    ancho: 8.8, fondo: 12, alto: 4.4,
    pared: { tipo: 'tablones', color: '#a8652f', metros: 1.2 },
    zocalo: { tipo: 'tablones', color: '#6b3418', metros: 1.0 }, zocaloAlto: 1.0,
    suelo: 'tablones',
    techo: '#8a5a30',
  },
  marcas: {
    cajero: [0, 0, -0.55],      // detrás de la reja de la ventanilla CASHIER
    cliente: [0.6, 0, 0.6],      // delante de la ventanilla, a la derecha de la reja
    puerta: [2.2, 0, 0.55],     // delante de la puerta del despacho (a la derecha)
    agente1: [-0.6, 0, 0.95],   // a la izquierda del cliente
    agente2: [1.4, 0, 0.95],    // a la derecha del cliente
    repisa: [0, REPISA, 0.15],  // sobre la encimera de la ventanilla
  },
  piezas: [
    // ---- la línea de cajas (z = 0) ----
    ['ventanilla', { en: [0, 0, 0], id: 'ventanilla', texto: 'CASHIER', color: CREMA, reja: false }],
    ['banco_reja', { en: [0, 0, 0], id: 'reja' }],
    ['ventanilla', { en: [-2.2, 0, 0], texto: 'ACCOUNTS', color: CREMA, reja: false }],
    ['banco_reja', { en: [-2.2, 0, 0] }],
    ['banco_tabique', { en: [0, 0, 0.15], ancho: 2.2, alto: 0.95, grosor: 0.03, zocaloAlto: 0, cornisa: false, paneles: 3 }],
    ['banco_tabique', { en: [-2.2, 0, 0.15], ancho: 2.2, alto: 0.95, grosor: 0.03, zocaloAlto: 0, cornisa: false, paneles: 3 }],
    ['banco_tabique', { en: [-3.85, 0, 0], ancho: 1.1 }],
    ['banco_tabique', { en: [2.2, 0, 0], ancho: 2.2, puerta: true }],
    ['banco_tabique', { en: [3.85, 0, 0], ancho: 1.1 }],
    ['puerta_interior', { en: [2.2, 0, 0], id: 'puerta', color: '#5a3018', marco: LATON }],
    ['cartel', { tipo: 'pared', texto: 'PRIVATE', ancho: 0.9, altoCartel: 0.24, en: [2.2, 2.42, 0.12], fondo: '#5a2a12', colorTexto: '#ffd45a' }],
    ['banco_friso', { en: [0, 2.8, 0], ancho: 8.8, alto: 1.6, texto: 'BANK OF LONDON' }],
    ['columna', { fila: { desde: [-3.3, 0, 0.25], hasta: [3.3, 0, 0.25], n: 4 }, alto: 2.68, radio: 0.12, color: '#a0602c' }],
    ['reloj_pared', { en: [0.8, 1.95, 0.125], id: 'reloj', radio: 0.16, hora: 11.25, anda: true, marco: LATON }],
    ['cuadro', { en: [-2.6, 3.6, 0.125], tipo: 'retrato', ancho: 0.62, alto: 0.78, semilla: 4 }],
    ['cuadro', { en: [2.6, 3.6, 0.125], tipo: 'paisaje', ancho: 0.9, alto: 0.62, semilla: 2 }],
    // ---- sobre la repisa: plumas, libros de cuentas, lámpara de aceite ----
    ['lampara', { tipo: 'mesa', en: [-0.5, REPISA, 0.24], color: ACEITE, fuerza: 1.8, alcance: 4 }],
    ['banco_campanilla', { en: [0.42, REPISA, 0.26], escala: 1.4, id: 'campanilla' }],
    ['libros', { en: [0.15, REPISA, 0.2], n: 2, semilla: 7 }],
    ['monedas', { en: [-0.22, REPISA, -0.1], n: 9, tipo: 'pilas', radio: 0.035, semilla: 3 }],
    // ---- detrás de la reja (zona del cajero) ----
    ['cajas_seguridad', { en: [0, 0, -1.6], ancho: 4.8, alto: 2.7, color: '#7a4a2a' }],
    ['lampara', { tipo: 'techo', en: [0, 4.4, -0.9], alto: 1.25, color: ACEITE, fuerza: 2.2, alcance: 5 }],
    ['caja_fuerte', { en: [-2.5, 0, -2.4], abierta: 40 }],
    ['estanteria', { en: [2.8, 0, -1.2], semilla: 3 }],
    ['candelabro', { en: [1.75, 0, -1.0] }],
    ['escritorio', { en: [-1.9, 0, -0.9], color: '#4a2a14' }],
    // ---- sala del público ----
    ['alfombra', { en: [0.3, 0.012, 1.45], ancho: 1.5, largo: 7.4, gira: 90, color: '#7a1f2c', borde: '#e3b33d', motivo: '#4a1018' }],
    ['lampara', { tipo: 'techo', en: [-1.3, 4.4, 1.6], alto: 1.3, color: ACEITE, fuerza: 2.0, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.9, 4.4, 1.6], alto: 1.3, color: ACEITE, fuerza: 2.0, alcance: 6 }],
    ['banco_cordon', { en: [-1.6, 0, 1.55], largo: 1.4, n: 2 }],
    ['banco_cordon', { en: [2.3, 0, 2.2], largo: 1.2, n: 2, gira: -20 }],
    ['banco_escupidera', { en: [-0.9, 0, 0.42] }],
    ['mesa_simple', { en: [-3.2, 0, 2.4], ancho: 1.2, fondo: 0.7, alto: 1.0, color: '#4a2a14' }],
    ['contrato', { en: [-3.35, 1.0, 2.45], tumbado: true }],
    ['libros', { en: [-2.85, 1.0, 2.35], n: 3, semilla: 2 }],
    ['maceta', { en: [-4.0, 0, 0.75], alto: 1.8, semilla: 2 }],
    ['maceta', { en: [3.95, 0, 0.8], alto: 1.7, semilla: 5 }],
    ['banco_madera', { en: [4.0, 0, 2.6], gira: -90, largo: 1.8, color: '#5a3018' }],
    ['cartel', { tipo: 'poste', texto: 'NEXT WINDOW', ancho: 0.8, altoCartel: 0.3, alto: 1.35, en: [-2.5, 0, 1.6], fondo: VERDE, colorTexto: '#ffd45a' }],
  ],
  banco: {
    centro: [0.3, 0, 0.2],
    amplitud: 7,
    figurantes: [[0, 0, -0.55], [0.6, 0, 0.6]],   // cajero y cliente
    camaras: CAMARAS,
    corto: {
      duracion: CAMARAS.length,
      reparto: {
        cajero: { ropa: { color: '#f4f1e6', patron: 'chaleco', color2: '#8a3f1f' }, sombrero: 'visera', gafas: 'redondas', pelo: 'calvo' },
        sheriff: { ropa: { color: '#e0a526', patron: 'chaleco', color2: '#7a4a2a', letra: '*' }, sombrero: 'sombrero', bigote: 'grande' },
        agente1: { ropa: { color: '#262a36', patron: 'traje', corbata: '#1a1c24' }, gafas: 'sol', sombrero: 'sombrero' },
        agente2: { ropa: { color: '#262a36', patron: 'traje', corbata: '#1a1c24' }, gafas: 'sol', sombrero: 'sombrero' },
      },
      planos: CAMARAS.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: {
          cajero: { en: 'cajero', mira: 'der', objeto: 'lupa', pose: 'sostener', expresion: 'pensativo' },
          sheriff: { en: 'cliente', mira: 'izq', objeto: 'billete', pose: 'ofrecer', expresion: 'orgulloso' },
          ...(i >= 2 ? {
            agente1: { en: 'agente1', mira: 'der', expresion: 'serio' },
            agente2: { en: 'agente2', mira: 'izq', expresion: 'serio' },
          } : {}),
        },
      })),
    },
  },
};
