// Pueblo de Texas, años veinte: la estación (andén de tablas, vía y tren) y, a la izquierda, la plaza con la tarima.
//   Estación: vía a lo largo de X en z = -5; andén delante (z -3,3 .. -0,5; a 0,35 m); al otro lado de la vía, STATION.
//   Plaza (x ≈ -32): tarima con la caja delante del SALOON; los vecinos delante, de espaldas a la cámara.
// Planos: 10 (atardecer, general del tren), 15 (dia, el sheriff en el andén, contrapicado), 17 (atardecer, la tarima).
import '../piezas/caja-dinero.js';
import '../piezas/pueblo-tren.js';
import '../piezas/pueblo-via.js';
import '../piezas/pueblo-fachada.js';
import '../piezas/pueblo-deposito.js';
import '../piezas/pueblo-poste.js';

const PX = -32;   // centro de la plaza

export default {
  luz: 'atardecer',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tierra', color: '#dca36a' } },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 120, base: -6, color: '#c8744e', color2: '#f0c9a0', semilla: 4, bruma: 0.35 },
    { tipo: 'dunas', distancia: 260, alto: 40, base: -3, color: '#e9b56c', semilla: 2 },
    { tipo: 'dunas', distancia: 150, alto: 18, base: -2, color: '#d9a05c', semilla: 7 },
  ],
  marcas: {
    ventanilla: [-5.35, 1.3, -4.25],   // pies de quien se asoma a la ventanilla del medio del vagón (con el tren en reposo)
    anden: [-1.9, 0.35, -2.0],          // sobre el andén, delante de la puerta del vagón
    tarima: [PX - 0.5, 1.0, -1.4],      // encima de la tarima, a la izquierda de la caja
    publico: [PX, 0, 3.6],              // centro de los vecinos
    chimenea: [7.35, 4.25, -5],         // boca de la chimenea (humo), con el tren en reposo
    puerta_vagon: [-1.75, 1.3, -4.0],   // umbral de la puerta del vagón
    plaza: [PX, 0, 0.5],
    centro: [-2, 0, -3],
  },
  piezas: [
    // ---------- estación ----------
    ['pueblo-via', { en: [20, 0, -5], largo: 80 }],
    ['pueblo-tren', { en: [0, 0, -5], id: 'tren' }],
    ['tarima', { en: [-2, 0, -1.9], ancho: 22, fondo: 2.8, alto: 0.35, faldon: null, color: '#b07a45', id: 'anden_tablas' }],
    ['pueblo-fachada', { en: [-4.5, 0, -9.6], ancho: 9, alto: 7.2, pisos: 1, fondo: 5, color: '#e3ad46', texto: 'STATION', rotulo: '#2d5d8a', colorTexto: '#fff2c4', id: 'estacion' }],
    ['pueblo-fachada', { en: [-15.5, 0, -10], ancho: 7, alto: 6.4, pisos: 2, color: '#5f9ab8', texto: 'HOTEL', rotulo: '#b8322b', semilla: 3 }],
    ['pueblo-deposito', { en: [10.5, 0, -9.5] }],
    ['pueblo-poste', { fila: { desde: [-12, 0, -7.6], hasta: [44, 0, -7.6], n: 9 } }],
    ['farola', { en: [-9.5, 0.35, -1.0], alto: 3.6, color: '#2f3340', fuerza: 2.2, alcance: 9 }],
    ['farola', { en: [3.8, 0.35, -1.0], alto: 3.6, color: '#2f3340', fuerza: 2.2, alcance: 9 }],
    ['banco_madera', { en: [-6.8, 0.35, -1.1], largo: 1.8 }],
    ['barril', { en: [-11.2, 0.35, -1.4], alto: 0.9, color: '#a9703c' }],
    ['barril', { en: [-11.9, 0.35, -2.2], alto: 0.9, color: '#b5793f' }],
    ['caja', { en: [-12.3, 0.35, -1.2], tam: 0.7 }],
    ['caja', { en: [2.2, 0.35, -1.1], tam: [0.9, 0.6, 0.6], tipo: 'madera' }],
    ['caja', { en: [2.25, 0.95, -1.15], tam: 0.5, tipo: 'madera', gira: 14 }],
    ['saco', { en: [1.3, 0.35, -0.95], alto: 0.7, color: '#d8b77d' }],
    ['fardo', { en: [6.3, 0.35, -1.3], n: 3 }],
    ['carro', { en: [-14.5, 0, 1.2], carga: 'barriles', color: '#a5683a', gira: 18 }],
    ['cartel', { en: [-12.8, 0.35, -0.9], texto: 'TEXAS & PACIFIC', ancho: 2.4, altoCartel: 0.5, alto: 2.6, fondo: '#2d5d8a', colorTexto: '#fff2c4' }],
    ['tablon', { en: [-12.6, 0, -6.7], texto: 'WANTED' }],
    ['valla', { en: [16, 0, -1.5], largo: 6, tipo: 'madera' }],
    ['maletin', { en: [-0.9, 0.35, -2.3], color: '#7a3b22', gira: -12 }],
    ['maletin', { en: [-0.55, 0.35, -2.55], color: '#2e6b8a', gira: 20 }],
    ['saco', { en: [-3.4, 0.35, -1.0], alto: 0.75, color: '#cfae74' }],
    ['saco', { en: [-3.0, 0.35, -1.05], alto: 0.6, color: '#d8b77d', gira: 30 }],
    ['maletin', { en: [-0.6, 0.35, -1.2], color: '#3f7a4a', gira: -30 }],
    ['barril', { en: [0.4, 0, 0.4], alto: 0.9, color: '#a9703c' }],
    ['hierba', { en: [-3.6, 0, 0.3], ancho: 1.0, color: '#a8a44a' }],
    // ---------- plaza ----------
    ['tarima', { en: [PX, 0, -1.6], ancho: 4.6, fondo: 2.6, alto: 1.0, color: '#b98a55', faldon: '#c0392b', id: 'tarima' }],
    ['mesa_simple', { en: [PX + 0.9, 1.0, -1.6], ancho: 0.9, fondo: 0.6, alto: 0.72, mantel: '#2e6fd0' }],
    ['caja-dinero', { en: [PX + 0.9, 1.72, -1.6], id: 'caja' }],
    ['pueblo-fachada', { en: [PX, 0, -7.2], ancho: 7.4, alto: 7.0, pisos: 2, color: '#c8683a', texto: 'SALOON', rotulo: '#7a2a1e', puerta: 'batiente', semilla: 2, id: 'saloon' }],
    ['pueblo-fachada', { en: [PX - 7.8, 0, -7.8], ancho: 6.6, alto: 6.0, pisos: 1, color: '#4f9a78', texto: 'BARBER', rotulo: '#f3e3c0', colorTexto: '#b8322b', semilla: 4 }],
    ['pueblo-fachada', { en: [PX + 7.6, 0, -7.6], ancho: 6.8, alto: 6.6, pisos: 2, color: '#d9a441', texto: 'GENERAL STORE', rotulo: '#2d5d8a', colorTexto: '#fff2c4', semilla: 5 }],
    ['lampara', { en: [PX - 2.2, 3.0, -4.6], tipo: 'techo', alto: 0.5, color: '#2f3340', fuerza: 1.4, alcance: 6 }],
    ['lampara', { en: [PX + 2.2, 3.0, -4.6], tipo: 'techo', alto: 0.5, color: '#2f3340', fuerza: 1.4, alcance: 6 }],
    ['pueblo-poste', { en: [PX - 3.4, 0, -2.4], alto: 5.2 }],
    ['pueblo-poste', { en: [PX + 3.4, 0, -2.4], alto: 5.2 }],
    ['banderines', { en: [PX, 4.75, -2.3], largo: 6.8, n: 13, caida: 0.7, colores: ['#e23b3b', '#f2c230', '#2e6fd0'] }],
    ['barril', { en: [PX - 3.0, 0.3, -5.6], alto: 0.9 }],
    ['barril', { en: [PX + 3.1, 0.3, -5.7], alto: 0.9, color: '#b5793f' }],
    ['valla', { en: [PX - 6.5, 0, -2.6], largo: 3, tipo: 'madera' }],
    ['carro', { en: [PX + 5.6, 0, -1.4], carga: 'heno', gira: -25 }],
    ['barril', { en: [PX - 3.6, 0, 0.2], alto: 0.9, color: '#9c6436' }],
    ['caja', { en: [PX + 3.7, 0, 0.4], tam: 0.7 }],
    // ---------- desierto ----------
    ['cactus', { dispersa: { n: 26, zona: [-60, -60, 60, -12], semilla: 3, escala: [0.9, 1.7], separa: 5, libre: [[-4, -10, 9], [PX, -8, 12], [10, -10, 4]] } }],
    ['cactus', { dispersa: { n: 10, zona: [16, -10, 60, 20], semilla: 8, escala: [0.8, 1.5], separa: 5 } }],
    ['cactus', { en: [-17.5, 0, 3.5], alto: 2.6 }],
    ['cactus', { en: [8.5, 0, 2.6], alto: 2.0, flor: false }],
    ['roca', { dispersa: { n: 18, zona: [-60, -50, 60, 25], semilla: 5, escala: [0.5, 1.8], separa: 3, libre: [[-2, -3, 13], [PX, 2, 9]] }, color: '#c08a64' }],
    ['hierba', { dispersa: { n: 30, zona: [-50, -30, 40, 22], semilla: 9, escala: [0.8, 1.4], separa: 2, libre: [[-2, -3, 11], [PX, 2, 8]] }, color: '#a8a44a' }],
  ],
  multitudes: {
    vecinos: {
      tipo: 'grupo', en: [PX, 0, 3.6], n: 25, zona: [8, 4.4], separa: 0.72, espaldas: true, mira: 'mezcla', accion: 'quieto',
      variantes: 8, semilla: 6,
      base: {
        ropa: { color: '#c0392b', patron: 'liso', cinturon: '#5b3a29' }, sombrero: 'sombrero', colorSombrero: '#3a3d4a',
        variantes: { sombreros: ['sombrero', 'boina', 'boina', 'sombrero'], colores: ['#c0392b', '#2e86ab', '#3f9a4a', '#f2efe4', '#8a5a34', '#1f8f8a', '#e0662e', '#4a5a8a'] },
      },
      estado: { expresion: 'sorpresa' },
    },
  },
  banco: {
    centro: [-2, 0, -3],
    figurantes: ['anden', 'ventanilla'],
    camaras: [
      // plano 10: general del tren, el Conde en la ventanilla
      { a: 'ventanilla', alto: 12, apunta: 0.5, lado: -52, altura: 7, focal: 26, desplaza: [-0.18, -0.06] },
      // plano 15: entero del sheriff en el andén con el tren detrás, contrapicado
      { a: 'figurante1', plano: 'entero', apunta: 0.5, lado: -30, altura: -7, focal: 26, desplaza: [0, -0.05] },
      // plano 17: conjunto desde detrás del público hacia la tarima
      { pos: [PX, 3.4, 12], mira: [PX, 2.0, -1.5], focal: 48 },
    ],
  },
};
