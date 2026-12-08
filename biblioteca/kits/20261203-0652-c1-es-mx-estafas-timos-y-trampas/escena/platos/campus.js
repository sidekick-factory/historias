// Plató «campus»: fachada de la escuela de negocios a pleno día. Ladrillo claro, rótulo «ESCUELA DE NEGOCIOS», escalinata,
// camino de adoquín, árboles, farolas, bancos y césped. Marcas: beto y lupe delante (z = 4), puerta al pie de la escalinata.
import '../piezas/campus-facultad.js';

const ZF = -14.2;   // la fachada: el pie de la escalinata queda en z = -8 (marca «puerta»)
const COLORES = ['#e23b6e', '#2f7fe0', '#f2d21b', '#7b4fd8', '#19b5a5', '#f4f4f4', '#2ea84a', '#d9453a'];

export default {
  luz: { base: 'dia', sol: { az: 42, el: 38 } },
  cielo: { nubes: 22, semilla: 4 },
  suelo: { textura: { tipo: 'hierba', color: '#4fc43a' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#4fa84a', semilla: 2 },
    { tipo: 'ciudad', distancia: 190, alto: 40, base: -2, color: '#8fa3d9', semilla: 5, bruma: 0.3 },
  ],
  marcas: {
    beto: [-0.8, 0, 4],
    lupe: [0.8, 0, 4],
    puerta: [0, 0, -8],
    centro: [0, 0, 0],
    fachada: [0, 6, -14],
  },
  piezas: [
    ['campus_facultad', { en: [0, 0, ZF], id: 'facultad' }],
    // suelos: camino de adoquín hacia la puerta, plaza ante la escalinata, paseo transversal y bordillos
    ['camino', { en: [0, 0.015, 7], largo: 31, ancho: 5, textura: 'adoquin', color: '#e6d3b4' }],
    ['camino', { en: [0, 0.018, -5.4], largo: 5.4, ancho: 16, textura: 'adoquin', color: '#dcc7a6' }],
    ['camino', { en: [0, 0.02, -1.4], largo: 80, ancho: 2.4, textura: 'adoquin', color: '#e6d3b4', gira: 90 }],
    ['camino', { en: [-2.7, 0.03, 7], largo: 31, ancho: 0.25, textura: 'hormigon', color: '#f1ece0' }],
    ['camino', { en: [2.7, 0.03, 7], largo: 31, ancho: 0.25, textura: 'hormigon', color: '#f1ece0' }],
    // setos y flores al pie de la fachada
    ['arbusto', { fila: { desde: [-16, 0, -7.6], hasta: [-6.6, 0, -7.6], n: 6 }, alto: 1.2, flores: '#ff4f7a', semilla: 3 }],
    ['arbusto', { fila: { desde: [6.6, 0, -7.6], hasta: [16, 0, -7.6], n: 6 }, alto: 1.2, flores: '#ffd23f', semilla: 6 }],
    ['flores', { en: [-8.3, 0.02, -5.6], ancho: 2.4, n: 18, semilla: 2 }],
    ['flores', { en: [8.3, 0.02, -5.6], ancho: 2.4, n: 18, semilla: 5 }],
    ['flores', { en: [-4.8, 0.02, 3.0], ancho: 1.6, n: 12, semilla: 8, colores: ['#ffffff', '#ffd23f', '#ff5d73'] }],
    ['flores', { en: [4.8, 0.02, 3.0], ancho: 1.6, n: 12, semilla: 9, colores: ['#b06cff', '#ffffff', '#ff8a3d'] }],
    // estandartes a los lados de la escalinata
    ['estandarte', { en: [-6.9, 0, -5.2], mastil: true, color: '#173f8f', color2: '#ffd23f', emblema: 'estrella' }],
    ['estandarte', { en: [6.9, 0, -5.2], mastil: true, color: '#173f8f', color2: '#ffd23f', emblema: 'estrella' }],
    // árboles: grandes a los lados y al fondo, medianos cerca de cámara
    ['arbol', { en: [-8.5, 0, -1.0], alto: 7.2, semilla: 2, color: '#2f9e44' }],
    ['arbol', { en: [8.8, 0, -0.5], alto: 6.6, semilla: 4, color: '#79c72f' }],
    ['arbol', { en: [-14, 0, -5.0], alto: 8.2, semilla: 7, color: '#2f9e44' }],
    ['arbol', { en: [14.5, 0, -4.0], alto: 7.6, semilla: 9, color: '#58b43a' }],
    ['arbol', { en: [-7.5, 0, 9.5], alto: 6.4, semilla: 11, color: '#79c72f', frutos: '#ff5d73' }],
    ['arbol', { en: [7.8, 0, 11], alto: 6.8, semilla: 12, color: '#2f9e44' }],
    ['arbol', { en: [-18, 0, 4], alto: 7.5, semilla: 13, color: '#58b43a' }],
    ['arbol', { en: [18.5, 0, 5], alto: 7.5, semilla: 14, color: '#79c72f' }],
    ['arbol', { en: [-12, 0, 12], alto: 8, semilla: 15, tipo: 'pino', color: '#2f8a52' }],
    ['arbol', { en: [13, 0, 13], alto: 8, semilla: 16, tipo: 'pino', color: '#2f8a52' }],
    // bancos con libros, farolas y papeleras
    ['banco_calle', { en: [-5.2, 0, 0.8], gira: 15, color: '#e8742a', metal: '#2a3a52' }],
    ['banco_calle', { en: [5.2, 0, 1.2], gira: -15, color: '#19b5a5', metal: '#2a3a52' }],
    ['banco_calle', { en: [-10.5, 0, 3.5], gira: 40, color: '#e23b6e' }],
    ['libros', { en: [-5.2, 0.45, 0.8], n: 4 }],
    ['libros', { en: [5.6, 0.45, 1.2], n: 3, semilla: 4 }],
    ['farola', { en: [-3.4, 0, 8.5], luz: false, color: '#2a3a52' }],
    ['farola', { en: [3.4, 0, 8.5], gira: 180, luz: false, color: '#2a3a52' }],
    ['farola', { en: [-10.5, 0, -4.0], luz: false, color: '#2a3a52' }],
    ['farola', { en: [10.5, 0, -4.0], gira: 180, luz: false, color: '#2a3a52' }],
    ['contenedor', { en: [-11.5, 0, -2.6], gira: 20, color: '#2fa866' }],
    ['papelera', { en: [6.2, 0, 3.0], color: '#e23b3b' }],
    // banderines de farola a farola
    ['banderines', { en: [-10.8, 3.4, -12.6], largo: 5.2, n: 9, caida: 0.4, colores: ['#e23b6e', '#2f7fe0', '#f2d21b', '#19b5a5'] }],
    ['banderines', { en: [5.6, 3.4, -12.6], largo: 5.2, n: 9, caida: 0.4 }],
    // carteles de la escuela
    ['cartel', { en: [-9.5, 0, 6.0], tipo: 'poste', texto: 'MATRÍCULAS', ancho: 1.8, altoCartel: 0.6, fondo: '#e23b6e', gira: 25 }],
    ['cartel', { en: [9.8, 0, 6.5], tipo: 'poste', texto: 'MBA', ancho: 1.3, altoCartel: 0.6, fondo: '#173f8f', colorTexto: '#ffd23f', gira: -25 }],
    // primer término: maceteros y matas
    ['maceta', { en: [-3.4, 0, 5.4], alto: 1.2, tiesto: '#d9453a' }],
    ['maceta', { en: [3.4, 0, 5.6], alto: 1.2, tiesto: '#2f7fe0', semilla: 2 }],
    ['arbusto', { fila: { desde: [-16, 0, 6.8], hasta: [-4.6, 0, 6.8], n: 5 }, alto: 1.0, flores: '#ff8a3d', semilla: 8 }],
    ['arbusto', { fila: { desde: [4.6, 0, 7.2], hasta: [16, 0, 7.2], n: 5 }, alto: 1.0, flores: '#ffffff', semilla: 9 }],
    ['hierba', { dispersa: { n: 14, zona: [-17, -1, 17, 14], semilla: 3, libre: [[0, 4, 4.5]], separa: 2.4 } }],
    ['roca', { en: [-6.3, 0, 5.0], tam: 0.7, semilla: 3, musgo: true }],
  ],
  multitudes: {
    // unos 14 alumnos con libros y mochilas que caminan hacia la puerta (hacia −Z)
    alumnos: {
      tipo: 'grupo', en: [0, 0, -1.5], n: 14, zona: [9, 6.5], accion: 'marcha', espaldas: true, mira: 'mezcla',
      mueve: { vel: [0, 0, -1.2], desde: 0 }, variantes: 8, semilla: 5,
      base: { ropa: { color: '#e23b6e' }, variantes: { colores: COLORES } },
      estado: { objeto: 'libro', expresion: 'contento' },
    },
  },
  banco: {
    centro: [0, 5, -4],
    amplitud: 22,
    figurantes: [[-0.8, 0, 4], [0.8, 0, 4]],
    camaras: [
      { pos: [0, 2.2, 9], mira: [0, 6.2, -14], focal: 30 },                // general de la fachada desde el camino
      { a: ['beto', 'lupe'], plano: 'americano', lado: 0, altura: 4 },       // americano con la fachada detrás
      { pos: [5, 2.4, 11], mira: [0, 4.5, -10], focal: 28 },                 // tres cuartos desde el camino
      { pos: [0, 2.6, 17], mira: [0, 5.2, -14], focal: 22 },                 // general muy abierto (comprobación)
    ],
  },
};
