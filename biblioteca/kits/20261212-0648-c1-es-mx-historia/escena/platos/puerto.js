// el puerto de Boston con la flota inglesa (Boston, EE. UU., 1776)
import '../piezas/marco-heno.js';
import '../piezas/puerto-muelle.js';
import '../piezas/puerto-copos.js';
import '../piezas/puerto-hielo.js';
import '../piezas/puerto-orilla.js';
import '../piezas/puerto-campanario.js';

const NIEVE = '#f3f7ff';
// casa de ladrillo con tejado nevado, sobre la orilla (0,25 m)
const casa = (x, z, o = {}) => ['casa', { en: [x, 0.25, z], color: '#c4573a', madera: '#6b3b2a', tejado: NIEVE, cubierta: 'tejas', luces: true, ...o }];

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 430, alto: 46, base: -4, color: '#8ea2de', color2: '#bcc9f0', bruma: 0.55, semilla: 3 },
  ],
  marcas: {
    centro: [0, 0.4, 0],
    howe: [1.2, 0.4, 2],
    centinela: [-1.8, 0.4, 2.2],
    banco: [3, 0.4, 1.5],
    barcos: [0, 0, -14],
    fuerte_lejano: [-25, 8, -80],
  },
  piezas: [
    // ---- agua, hielo ----
    ['mar', { en: [0, 0, -120], color: '#2a7fcf' }],
    ['puerto_hielo', { en: [-4, 0, 9], n: 7, zona: [18, 5], semilla: 4 }],
    ['puerto_hielo', { en: [6, 0, -9], n: 5, zona: [14, 7], semilla: 9 }],
    ['puerto_hielo', { en: [-4, 0, -24], n: 8, zona: [34, 8], semilla: 12 }],
    // ---- muelle principal con barandilla, y el espigón largo hacia la flota ----
    ['puerto_muelle', { x0: -7, x1: 6, z0: 0, z1: 6, baranda: 0.35, semilla: 1 }],
    ['puerto_muelle', { x0: -9.2, x1: -7.4, z0: -12, z1: 0, semilla: 7, nieve: 0.8 }],
    // ---- tierra firme a la derecha, con casas de ladrillo ----
    ['puerto_orilla', { x0: 6.5, x1: 34, z0: -14, z1: 8, semilla: 1 }],
    casa(15, -9, { pisos: 2, semilla: 2 }),
    casa(22, -10, { semilla: 5, color: '#d9a14a' }),
    casa(29, -8, { pisos: 2, semilla: 8, color: '#b8452f' }),
    ['arbol', { en: [14.5, 0.25, 2.5], tipo: 'pino', alto: 5.5, color: '#2c8a5c', semilla: 3 }],
    ['arbol', { en: [22, 0.25, 3.5], tipo: 'pino', alto: 4.5, color: '#2c8a5c', semilla: 6 }],
    // ---- la otra orilla: la ciudad al fondo ----
    ['puerto_orilla', { x0: -4, x1: 80, z0: -52, z1: -34, semilla: 3 }],
    ...[3, 9, 15, 21, 28, 35, 42, 50].map((x, i) => casa(x, -38 - (i % 2) * 2, { escala: 1.1, pisos: 1 + (i % 3 === 1 ? 1 : 0), semilla: 10 + i, color: ['#c4573a', '#d9a14a', '#b8452f', '#c9674a'][i % 4] })),
    ...[2, 11, 20, 28, 36].map((x, i) => casa(x, -46, { escala: 1.3, pisos: 2, semilla: 30 + i, color: ['#b8452f', '#c4573a'][i % 2] })),
    ['puerto_campanario', { en: [24, 0.25, -43], alto: 12 }],
    // ---- la flota inglesa, anclada de lado a la cámara ----
    ['barco', { en: [-11, 0, -16], escala: 1.25, id: 'barco1', calado: 0.35, color: '#8a5a30', color2: '#c0392b' }],
    ['barco', { en: [0, 0, -20], escala: 1.25, id: 'barco2', calado: 0.35, color: '#9a6535', color2: '#2456c8' }],
    ['barco', { en: [11, 0, -24], escala: 1.25, id: 'barco3', calado: 0.35, color: '#7d4f2b', color2: '#c0392b' }],
    // ---- la loma lejana con el fuerte de heno ----
    ['colina', { en: [-25, 0, -80], radio: 50, alto: 8.2, color: '#e4ecff', fondo: 0.8 }],
    ...[[-12, -64], [-20, -60], [-30, -62], [-38, -66], [-8, -70], [-44, -72], [-16, -68], [-34, -58], [-50, -76], [-3, -77], [-26, -56], [-42, -62]].map(([x, z], i) => ['arbol', { en: [x, 8.2 * Math.sqrt(Math.max(0.02, 1 - (((x + 25) / 50) ** 2 + ((z + 80) / 40) ** 2))) - 0.4, z], tipo: 'pino', alto: 7 + (i % 3), color: '#1f7a55', semilla: i + 1 }]),
    ['colina', { en: [35, 0, -118], radio: 55, alto: 9, color: '#dbe6fb', fondo: 0.7 }],
    ['marco-heno', { en: [-25, 7.9, -80], escala: 4.5, id: 'fuerte_lejano' }],
    ['marco-heno', { en: [-37, 7.4, -80.5], escala: 3.2, id: 'fuerte_lejano2' }],
    ['marco-heno', { en: [-12.5, 7.4, -80.5], escala: 3.2, id: 'fuerte_lejano3' }],
    ['montana', { en: [-110, 0, -230], radio: 70, alto: 55, color: '#7f93d6', nieve: NIEVE, semilla: 2 }],
    ['montana', { en: [90, 0, -250], radio: 80, alto: 45, color: '#8a9bde', nieve: NIEVE, semilla: 5 }],
    // ---- el muelle vivo: farolas, cañón, barriles, cajas, banco ----
    ['farola', { en: [-3.9, 0.4, 0.9], alto: 4.2, fuerza: 4.2, alcance: 14 }],
    ['farola', { en: [5.2, 0.4, 1.0], alto: 4.2, fuerza: 3.4, alcance: 13 }],
    ['canon', { en: [-5.4, 0.4, 2.6], gira: 75, id: 'canon' }],
    ['brasero', { en: [-5.5, 0.4, 4.6], fuerza: 2.6, alcance: 8 }],
    ['banco_madera', { en: [3, 0.4, 1.5], largo: 1.6, color: '#a9703c', id: 'banco' }],
    ['barril', { en: [4.9, 0.4, 3.3], alto: 1 }],
    ['barril', { en: [5.5, 0.4, 2.5], alto: 1 }],
    ['barril', { en: [4.3, 0.4, 4.2], alto: 0.9 }],
    ['caja', { en: [4.7, 0.4, 5.2], tam: 0.8, tipo: 'madera' }],
    ['caja', { en: [5.4, 0.4, 5.0], tam: [0.6, 0.6, 0.6], tipo: 'madera' }],
    ['caja', { en: [4.95, 1.2, 5.1], tam: 0.6, tipo: 'madera', gira: 20 }],
    ['fardo', { en: [-2.4, 0.4, 5.0], n: 3 }],
    ['barril', { en: [-0.3, 0.4, 0.9], alto: 0.9 }],
    ['caja', { en: [-6.2, 0.4, 0.9], tam: 0.7, tipo: 'madera' }],
    ['carro', { en: [10, 0.25, 4.5], carga: 'barriles' }],
    ['barril', { en: [-8.3, 0.4, -9], alto: 0.9 }],
    ['caja', { en: [-8.3, 0.4, -5.5], tam: 0.8, tipo: 'madera', gira: 12 }],
    // ---- nieve en el aire ----
    ['puerto_copos', { en: [0, 0, -2], ancho: 26, alto: 9, fondo: 22, n: 110 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 0.4, 2],
    amplitud: 16,
    figurantes: [[-1.8, 0.4, 2.2], [1.2, 0.4, 2]],
    camaras: [
      { a: [-1, 1.5, -10], alto: 26, apunta: 0.4, altura: 5, focal: 32 },                      // 0 · plano 2 (general)
      { a: 'howe', plano: 'medio', lado: -12, focal: 40 },                                    // 1 · plano 7
      { a: 'centinela', plano: 'medio', altura: -12, focal: 40 },                             // 2 · plano 14
      { a: 'banco', plano: 'medio', focal: 40 },                                              // 3 · plano 16 (howe duerme)
      { a: ['howe', 'centinela'], plano: 'medio', focal: 38 },                                // 4 · plano 20
      { pos: [1, 2.2, 7], mira: [-25, 8, -80], focal: 40 },                                   // 5 · ráfaga del 20 hacia la loma
      { a: 'howe', plano: 'primer', lado: 35, focal: 45 },                                    // 6 · planos 22-23
      { a: [0, 2, -20], alto: 50, apunta: 0.5, lado: 8, altura: 4, focal: 30 },               // 7 · plano 24
    ],
  },
};
