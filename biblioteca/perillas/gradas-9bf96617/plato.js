// Plató «gradas»: el aula de la facultad vista desde la tarima del profesor (la cámara mira a los alumnos).
// Sala de 14 × 10 m y 5 de alto (x −7..7, z −5..5): pared azul #2c5fa8, dado crema, suelo de tablones, ventanales a los
// lados (el sol entra por la izquierda), banderines, pantalla de bolsa y estandartes al fondo. Cuatro filas de gradas con
// pupitre corrido (la fila i está en z = 0.6 − i, a y = 0.35·i) y un descansillo detrás. Delante queda libre la franja
// z 1.7..5 donde actúan Ruben, Tito y Dan (con sus tres sillas detrás).
//
// MULTITUDES (se elige UNA por plano con `multitudes: ['...']`; las cuatro ocupan los mismos sitios y, si no se pone nada,
// salen todas a la vez y se pisan):
//   publico         quieto, cara seria          planos 8 y 14 (la clase sentada y callada)
//   publico_risa    quieto, cara de risa        plano 6
//   publico_vitorea vitorea, brazos arriba      plano 7
//   publico_miedo   quieto, cara de susto       plano 12
import '../piezas/gradas-grada.js';

const Z0 = 0.6;                       // z de la fila 0
const ESC = 0.35;
const FILAS = 4, COLS = 10, SEP = [1.3, 1.0];
const PUP = (i) => ESC * i + 0.77;    // y del tablero del pupitre de la fila i
const zFila = (i) => Z0 - i;

// ventanales de las paredes laterales (en x del hueco = z del mundo)
const VZ = [-3.4, -0.4, 2.6];
const huecos = [], ventanas = [];
for (const z of VZ) for (const [pared, x, g, col] of [['izq', -7.125, 90, '#f2c230'], ['der', 7.125, -90, '#e04b4b']]) {
  huecos.push({ pared, x: z, y: 1.5, ancho: 1.5, alto: 2.7 });
  ventanas.push(['ventana', { en: [x, 1.5, z], gira: g, ancho: 1.5, alto: 2.7, marco: '#f3efe6', cortinas: col, grosor: 0.25 }]);
}

// libros y cosas sobre los pupitres
const sobre = [];
const objetos = [
  [0, -4.6, 'libros', 11, 3], [0, -1.9, 'portatil'], [0, 0.9, 'libros', 12, 2], [0, 3.7, 'libros', 13, 4], [0, 5.3, 'portatil'],
  [1, -5.2, 'libros', 14, 2], [1, -2.2, 'libros', 15, 3], [1, 1.5, 'portatil'], [1, 4.4, 'libros', 16, 3],
  [2, -3.9, 'portatil'], [2, -0.6, 'libros', 17, 4], [2, 2.7, 'libros', 18, 2], [2, 5.6, 'libros', 19, 3],
  [3, -5.4, 'libros', 20, 3], [3, -1.3, 'libros', 21, 2], [3, 3.1, 'portatil'], [3, 5.1, 'libros', 22, 3],
];
for (const [i, x, tipo, sem, n] of objetos) {
  const en = [x, PUP(i) + 0.03, zFila(i) + 0.32];
  if (tipo === 'portatil') sobre.push(['portatil', { en, abierto: 100, pantalla: 'grafica', acento: '#5cf2c2', luz: false, escala: 1, gira: 180 }]);
  else sobre.push(['libros', { en, n, semilla: sem }]);
}

// la clase: mismos sitios, distinta cara y acción
const baseClase = {
  cuerpo: 'tubo',
  ropa: { color: '#e74c3c', corbata: '#1f2a44' },
  pelo: 'corto', colorPelo: '#5a3a22',
  variantes: {
    colores: ['#e74c3c', '#f6c32c', '#17b8a6', '#ff6fa3', '#f4f1e8', '#ff8a5c', '#b5e04a', '#3ec1d3'],
    pelos: ['corto', 'rizado', 'coleta', 'flequillo', 'largo', 'pincho', 'calvo'],
    sombreros: [null, null, null, 'gorra'],
  },
};
const clase = (accion, expresion, extra = {}) => ({
  tipo: 'formacion', en: [0, 0, Z0 - (FILAS - 1) / 2 * SEP[1]], filas: FILAS, columnas: COLS, separa: SEP, escalon: ESC,
  tresbolillo: true, desorden: 0.1, mira: 'mezcla', accion, variantes: 8, semilla: 7, altura: 1.62, tallas: 0.07,
  base: baseClase, estado: { expresion, pose: 'abajo' }, ...extra,
});

export default {
  luz: { base: 'dia', sol: { az: -65, el: 48 } },
  cielo: { nubes: 7 },
  sala: {
    ancho: 14, fondo: 10, alto: 5,
    pared: '#2c5fa8',
    suelo: { tipo: 'tablones', color: '#b57c46' },
    techo: '#ffffff',
    zocalo: '#f0dfb5', zocaloAlto: 0.95,
    huecos,
    sombra: true,
  },
  fondos: [
    { tipo: 'ciudad', distancia: 110, alto: 34, base: -2, color: '#b9a8c0', color2: '#8fa3c8', semilla: 5 },
    { tipo: 'colinas', distancia: 260, alto: 50, base: -3, color: '#6fae57' },
  ],
  marcas: {
    ruben: [-0.9, 0, 2.4],
    tito: [0.9, 0, 2.4],
    dan: [2.3, 0, 2.8],
    clase: [0, 1.3, -0.9],
    fila1: [0, 0, Z0],
    fondo: [0, 3.2, -4.9],
  },
  piezas: [
    // --- fondo: pared de atrás
    ['pantalla_cotizaciones', { en: [0, 3.05, -4.99], pie: false, ancho: 3.2, alto: 1.6, texto: 'MBA', sube: true, fuerza: 1.2, id: 'pantalla' }],
    ['reloj_pared', { en: [-3.0, 4.25, -4.99], radio: 0.36, hora: 9.5, anda: true, color: '#fff6dc', marco: '#f2c230' }],
    ['estandarte', { en: [-4.3, 4.85, -4.97], ancho: 1.1, alto: 2.2, color: '#c0392b', color2: '#f2c230', emblema: 'estrella' }],
    ['estandarte', { en: [4.3, 4.85, -4.97], ancho: 1.1, alto: 2.2, color: '#f2c230', color2: '#c0392b', emblema: 'torre' }],
    ['cuadro', { en: [3.0, 4.0, -4.99], tipo: 'retrato', ancho: 0.9, alto: 1.1, marco: '#f2c230', semilla: 3 }],
    ['cuadro', { en: [-5.6, 3.7, -4.99], tipo: 'mapa', ancho: 1.3, alto: 1.0, marco: '#f2c230', semilla: 5 }],
    ['cuadro', { en: [5.6, 3.7, -4.99], tipo: 'abstracto', ancho: 1.2, alto: 1.0, marco: '#e04b4b', semilla: 2 }],
    ['cartel', { en: [0, 4.65, -4.99], tipo: 'pared', texto: 'BUSINESS SCHOOL', ancho: 4.4, altoCartel: 0.42, fondo: '#f2c230', colorTexto: '#1f2a44' }],
    ['grafica_barras', { en: [-5.9, 1.6, -4.4], alto: 1.4, valores: [0.3, 0.5, 0.45, 0.8, 1], sube: true, escala: 0.9 }],
    ['pizarra', { en: [5.6, 1.5, -4.4], pie: true, ancho: 1.5, alto: 1.0, texto: 'BID?', gira: -20 }],
    // --- las gradas con sus pupitres y el descansillo
    ['gradas_grada', { en: [0, 0, Z0], filas: FILAS, ancho: 13.6, dz: 1, esc: ESC, id: 'gradas' }],
    ...sobre,
    ['maceta', { en: [-6.3, 1.46, -4.2], alto: 1.5, semilla: 2 }],
    ['maceta', { en: [6.3, 1.46, -4.2], alto: 1.5, semilla: 3 }],
    ['banco_madera', { en: [-3.0, 1.46, -4.5], largo: 2.2 }],
    ['banco_madera', { en: [3.4, 1.46, -4.5], largo: 2.2, color: '#c47b3a' }],
    ['estanteria', { en: [-1.0, 1.46, -4.78], ancho: 1.2, alto: 1.8, fondo: 0.3, semilla: 4 }],
    ['estanteria', { en: [1.0, 1.46, -4.78], ancho: 1.2, alto: 1.8, fondo: 0.3, semilla: 6 }],
    // --- primer término: franja libre z 1.7..5 para los personajes; sillas de los tres que se han levantado
    ['silla', { en: [-0.9, 0, 1.85], color: '#e0a82e', cojin: '#c0392b' }],
    ['silla', { en: [0.9, 0, 1.85], color: '#e0a82e', cojin: '#c0392b' }],
    ['silla', { en: [2.3, 0, 2.25], color: '#e0a82e', cojin: '#c0392b' }],
    // laterales
    ['estanteria', { en: [-6.82, 0, 4.0], gira: 90, ancho: 1.1, alto: 2.2, semilla: 8 }],
    ['maceta', { en: [-6.5, 0, 0.9], alto: 1.5, semilla: 5 }],
    ['maceta', { en: [6.5, 0, 0.9], alto: 1.5, semilla: 6 }],
    ['planta', { en: [6.4, 0, 4.2], alto: 1.5, semilla: 4 }],
    ['papelera', { en: [-6.2, 0, 3.4] }],
    ['cartel', { en: [6.99, 3.2, 3.4], gira: -90, tipo: 'pared', texto: 'BIDDING 101', ancho: 2.2, altoCartel: 0.4, fondo: '#e04b4b', colorTexto: '#fff6dc' }],
    // banderines y luces del techo
    ['banderines', { en: [-3.6, 4.7, -4.85], largo: 7, caida: 0.5 }],
    ['banderines', { en: [3.6, 4.7, -4.85], largo: 7, caida: 0.5 }],
    ['banderines', { en: [-6.9, 4.75, -2.6], largo: 13.8, caida: 0.5, colores: ['#f6c32c', '#e04b4b', '#ffffff', '#17b8a6', '#ff7aa8'] }],
    ['lampara', { en: [-3.2, 5, -1.0], tipo: 'techo', alto: 0.9, color: '#f2c230', fuerza: 1.5, alcance: 7 }],
    ['lampara', { en: [3.2, 5, -1.0], tipo: 'techo', alto: 0.9, color: '#f2c230', fuerza: 1.5, alcance: 7 }],
    ['lampara', { en: [0, 5, 2.5], tipo: 'techo', alto: 0.9, color: '#e04b4b', fuerza: 1.4, alcance: 7 }],
    // suelo de tablones más allá de la sala (la cámara se coloca fuera, en z > 5)
    ['camino', { en: [0, 0.0, 15], largo: 20, ancho: 60, textura: 'tablones', color: '#b57c46', gira: 0 }],
    // alfombra de la tarima delante (franja de actuación)
    ['alfombra', { en: [0, 0.015, 3.4], ancho: 4.6, largo: 2.6, color: '#d8402f', borde: '#f2c230', motivo: '#9c2430' }],
  ],
  multitudes: {
    publico: clase('quieto', 'serio'),
    publico_risa: clase('quieto', 'risa'),
    publico_vitorea: clase('vitorea', 'contento'),
    publico_miedo: clase('quieto', 'miedo'),
  },
  banco: {
    centro: [0, 1.3, -0.5],
    amplitud: 14,
    figurantes: [[-0.9, 0, 2.4], [0.9, 0, 2.4]],
    camaras: [
      { pos: [0.4, 2.3, 7.6], mira: [0, 1.5, -1.5], focal: 24 },                          // 6: general de la clase
      { pos: [0, 1.9, 5.8], mira: [0, 1.6, 1.0], focal: 24 },                              // 7: conjunto
      { a: ['figurante1', 'figurante2'], plano: 'entero', lado: 0, focal: 35 },            // 8: dos de pie
      { a: 'figurante1', plano: 'primer', focal: 50 },                                     // 9/10: primer plano Ruben
      { a: ['figurante1', 'figurante2'], plano: 'medio', focal: 40 },                      // 14: medio de los dos
    ],
  },
};
