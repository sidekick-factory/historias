// paso — el desfiladero de Callicula, la salida del valle (Campania, Italia, 217 a. C.)
// Garganta entre dos riscos de roca; el camino de tierra sube desde la cámara (+Z) hasta el hueco de la salida (z = -6..-14)
// y por él se ve el valle con las hogueras lejanas. A la izquierda alta, sobre la montaña, la fila quebrada de lucecitas
// (id `lucecitas`). Un segundo camino cruza hacia la derecha en z = -4 (por donde corre la guardia en el plano 13).
import '../piezas/paso-ladera.js';
import '../piezas/paso-escudo.js';
import '../piezas/paso-antorcha.js';
import '../piezas/paso-risco.js';
import '../piezas/paso-fuegos.js';

const ROMANO = {
  ropa: { color: '#d8302a', cinturon: '#f2c230' },
  sombrero: 'yelmo',
  variantes: { sombreros: ['yelmo'], colores: ['#d8302a', '#c0392b', '#e04b3a'] },
};

export default {
  luz: 'noche',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'hierba', color: '#3f9d5e' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -10, color: '#6a58c0', bruma: 0.35, semilla: 4 },
    { tipo: 'colinas', distancia: 330, alto: 52, base: -3, color: '#3f8a5a', color2: '#2f6aa0', bruma: 0.3, semilla: 2 },
    { tipo: 'bosque', distancia: 150, alto: 20, base: -1, color: '#2f7a58', bruma: 0.2, semilla: 6 },
  ],
  marcas: {
    salida: [0, 0, -6], guardia1: [-2, 0, 1.5], centinela: [1.2, 0, 2], fuga_ini: [0, 0, -4], fuga_fin: [14, 0, -4],
    buey_final: [0.5, 0, 3.5], escudo: [-1, 0, -1],
    antorcha: [1.8, 0, -2.6], tropa_ini: [0, 0, -9], tropa_fin: [0, 0, 3], botin_ini: [12, 0, -22],
  },
  piezas: [
    // --- caminos (pegados al suelo) ---
    ['camino', { en: [0, 0, -14], largo: 56, ancho: 4.4, color: '#c98a4a' }],
    ['camino', { en: [13, 0, -4], largo: 34, ancho: 3.4, gira: 90, color: '#c98a4a' }],
    // --- paredes de la garganta ---
    ['paso_risco', { en: [-9.5, 0, -8], ancho: 9, alto: 5.5, fondo: 5, n: 5, semilla: 3, color: '#8a62c8', color2: '#5a74d8' }],
    ['paso_risco', { en: [-13.5, 0, -15], ancho: 11, alto: 7, fondo: 6, n: 6, semilla: 7, color: '#7658b8', color2: '#4a66c8' }],
    ['paso_risco', { en: [-7.4, 0, -3.8], ancho: 4.6, alto: 4.2, fondo: 3, n: 4, semilla: 11, color: '#9a6ad0', color2: '#6a7ee0' }],
    ['paso_risco', { en: [9.5, 0, -10.5], ancho: 9, alto: 10, fondo: 5, n: 5, semilla: 5, color: '#8a5ac0', color2: '#4f6fd0' }],
    ['paso_risco', { en: [15.5, 0, -16], ancho: 11, alto: 13, fondo: 6, n: 6, semilla: 9, color: '#7a56b8', color2: '#4660c0' }],
    ['roca', { en: [6.4, 0, -8.2], tam: 4.2, color: '#9a78d8', semilla: 4, musgo: true }],
    ['roca', { en: [-6.1, 0, -6.4], tam: 3.6, color: '#8a78d8', semilla: 8 }],
    ['roca', { en: [-4.8, 0, -10.5], tam: 5, color: '#7a6ad0', semilla: 2 }],
    ['roca', { en: [5.6, 0, -13], tam: 5.5, color: '#8a6ac8', semilla: 6, musgo: true }],
    // --- la ladera de la izquierda (con las lucecitas) y las lomas del valle ---
    ['paso_ladera', { id: 'lucecitas', en: [-20, 0, -26], radio: 12, alto: 26, luces: 18, tam: 0.2 }],
    ['montana', { en: [40, 0, -70], radio: 30, alto: 30, color: '#8a62d0', nieve: '#c8b4f4', semilla: 9 }],
    ['colina', { en: [-6, 0, -42], radio: 17, alto: 4, color: '#3f9d5e', fondo: 1.4 }],
    ['colina', { en: [14, 0, -48], radio: 15, alto: 3.4, color: '#4aa86a' }],
    ['paso_fuegos', { en: [-2, 2.4, -42], n: 7, ancho: 14, fondo: 8, tam: 0.8 }],
    ['paso_fuegos', { en: [14, 2, -48], n: 5, ancho: 12, fondo: 6, tam: 0.8, semilla: 7 }],
    // --- el puesto romano ---
    ['paso_escudo', { id: 'escudo', en: 'escudo', gira: 20 }],
    ['paso_antorchasuelo', { id: 'antorcha', en: 'antorcha', gira: -18, luz: true }],
    ['estandarte', { en: [4.4, 0, -2.0], mastil: true, ancho: 1.0, alto: 1.6, color: '#d8302a', color2: '#f2c230', emblema: 'torre' }],
    ['estandarte', { en: [-4.6, 0, -4.6], mastil: true, ancho: 1.0, alto: 1.6, color: '#d8302a', color2: '#f2c230', emblema: 'estrella', gira: 8 }],
    ['brasero', { en: [-3.9, 0, -2.9], luz: true, fuerza: 1.5, alcance: 8 }],
    ['brasero', { en: [3.9, 0, -3.1], luz: false }],
    ['valla', { en: [-6.6, 0, 0.8], largo: 3.4, tipo: 'estacas', color: '#a56c3a', gira: -12 }],
    ['fardo', { en: [-5.3, 0, 0.1], n: 4, semilla: 3 }],
    ['barril', { en: [-6.2, 0, -0.9], alto: 0.9 }],
    ['caja', { en: [5.5, 0, 0.9], tam: 0.7, gira: 25 }],
    ['caja', { en: [5.9, 0, 0.1], tam: 0.55, gira: -10 }],
    ['armero', { en: [6.4, 0, -0.9], gira: -20 }],
    ['tronco', { en: [-3.2, 0, 4.6], gira: 12 }],
    // --- pinos y arbustos ---
    ['arbol', { dispersa: { n: 9, zona: [-24, -22, -8, -1], semilla: 3, libre: [[-9.5, -8, 6]], separa: 4.5, escala: [0.9, 1.4] }, tipo: 'pino', alto: 7, color: '#2f9a6a' }],
    ['arbol', { dispersa: { n: 9, zona: [8, -26, 26, -1], semilla: 8, libre: [[13, -4, 5], [9.5, -10.5, 6]], separa: 4.5, escala: [0.9, 1.5] }, tipo: 'pino', alto: 7.5, color: '#2a8f78' }],
    ['arbol', { dispersa: { n: 6, zona: [-8, -34, 8, -17], semilla: 12, libre: [[0, -20, 5]], separa: 5, escala: [0.9, 1.4] }, tipo: 'pino', alto: 6.5, color: '#2f9a6a' }],
    ['arbol', { en: [-8.8, 0, 5.4], tipo: 'pino', alto: 6.2, semilla: 2, color: '#2a8f78' }],
    ['arbol', { en: [9.2, 0, 4.4], tipo: 'pino', alto: 7, semilla: 4, color: '#2f9a6a' }],
    ['arbusto', { dispersa: { n: 12, zona: [-12, -14, 12, 8], semilla: 21, libre: [[0, -2, 4.4], [8, -4, 3], [0, 2, 5], [0, -10, 7.5], [0, -24, 5]], separa: 2.4, escala: [0.9, 1.5] }, color: '#3fb070' }],
    ['arbusto', { en: [-3.4, 0, 6.6], flores: '#ff5d73', escala: 1.3 }],
    ['arbusto', { en: [3.8, 0, 6.2], flores: '#ffd23f', escala: 1.2 }],
    ['hierba', { dispersa: { n: 14, zona: [-8, -2, 8, 8], semilla: 14, libre: [[0, 1, 2.6]], separa: 1.6 }, color: '#4fc57a' }],
    ['roca', { en: [-7.5, 0, 4.2], tam: 1.5, color: '#9a7ad8', semilla: 5 }],
    ['roca', { en: [7.8, 0, 2.6], tam: 1.8, color: '#8a78d8', semilla: 10, musgo: true }],
    // --- botín (aparcado detrás del risco derecho; la historia lo mueve con alFotograma en el plano 18) ---
    ['carro', { id: 'botin', en: 'botin_ini', gira: [0, -90, 0], carga: 'oro' }],
  ],
  multitudes: {
    guardia: { tipo: 'formacion', en: 'salida', filas: 3, columnas: 10, separa: [0.78, 1.0], accion: 'quieto', variantes: 6, semilla: 5, altura: 1.7, mira: 'mezcla',
      base: ROMANO, estado: { objeto: 'escudo', pose: 'sostener', expresion: 'serio' } },
    // la misma guardia saliendo a la carrera hacia la derecha (plano 13): en vez de `guardia`
    guardia_corre: { tipo: 'formacion', en: 'salida', filas: 3, columnas: 10, separa: [0.78, 1.0], accion: 'marcha', variantes: 6, semilla: 5, altura: 1.7, mira: 'der', desorden: 0.25,
      mueve: { vel: [4.6, 0, 0], desde: 35.1 },
      base: ROMANO, estado: { objeto: 'escudo', pose: 'sostener', expresion: 'grito' } },
    // el ejército cartaginés cruzando la salida hacia la cámara (plano 18, desde 51.0 s)
    tropa: { tipo: 'formacion', en: 'tropa_ini', filas: 5, columnas: 7, separa: [0.9, 1.1], accion: 'marcha', variantes: 6, semilla: 8, altura: 1.7, mira: 'mezcla',
      mueve: { vel: [0, 0, 1.7], desde: 51.2 },
      base: { ropa: { color: '#2e5fe0', patron: 'banda', color2: '#f2c230', cinturon: '#f2c230' }, sombrero: 'turbante',
        variantes: { sombreros: ['turbante'], colores: ['#2e5fe0', '#2456c8', '#2e86de', '#1f4fb8'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' } },
  },
  banco: {
    centro: [0, 0, -4], amplitud: 16,
    figurantes: [[-2, 0, 1.5], [1.2, 0, 2]],
    camaras: [
      // 1 · americano por detrás de los guardias, mirando a la montaña
      { pos: [0.5, 1.6, 6.4], mira: [-12, 7, -24], focal: 28 },
      // 2 · primer del centinela
      { a: 'figurante2', plano: 'primer', lado: 14, focal: 50 },
      // 3 · general del paso
      { pos: [0, 2.6, 10], mira: [0, 2.8, -6], focal: 26 },
      // 4 · americano bajo (plano 18, al frente de la tropa)
      { pos: [-0.8, 0.9, 1.8], mira: [0, 1.5, -9], focal: 30 },
      // 5 · entero bajo del buey en [0.5,0,3.5] (plano 21)
      { pos: [0.5, 0.55, 8.2], mira: [0.5, 1.0, 3.5], focal: 35 },
    ],
  },
};
