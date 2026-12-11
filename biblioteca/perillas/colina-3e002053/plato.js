// La meseta de Pratzen (Austerlitz, Moravia, 1805): una colina enorme de hierba seca con un lazo de regalo en la cima.
// Sirve con `dia`, `atardecer` y `amanecer` (la luz se cambia por plano con `luz:`). Nada verde saturado: Napoleón es el verde.
import '../piezas/colina-monte.js';
import '../piezas/colina-lazo.js';
import '../piezas/colina-anzuelo.js';
import '../piezas/colina-bandera.js';
import { perfilColina } from '../piezas/colina-monte.js';

// altura real de la colina en (x, z): la misma fórmula que el terreno (centro [0,0,-12], radio 16 × 12, alto 5)
const hh = (x, z) => { const u = Math.hypot(x / 16, (z + 12) / 12); return u >= 1 ? 0 : perfilColina(u, 5); };
const sobre = (x, z, dy = 0) => [x, +(hh(x, z) + dy).toFixed(2), z];

const PINO = '#4d6a5c', PINO2 = '#5e7566';
const DORADO = '#cf8a2e', OCRE = '#d9a23a';

// matas, flores y piedrecillas repartidas por la ladera (azar con semilla fija, sin Math.random)
const matas = [];
{
  let a = 7;
  const r = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  for (let i = 0, n = 0; i < 400 && n < 34; i++) {
    const x = (r() * 2 - 1) * 15, z = -12 + (r() * 2 - 1) * 11.5, u = Math.hypot(x / 16, (z + 12) / 12);
    if (u > 0.93 || Math.hypot(x, z + 12) < 2.2) continue;
    n++;
    const k = r();
    if (k < 0.62) matas.push(['hierba', { en: sobre(x, z, 0.01), color: k < 0.3 ? '#a68d3c' : '#cdb85a', alto: 0.5 + r() * 0.5, ancho: 0.8, semilla: n }]);
    else if (k < 0.82) matas.push(['roca', { en: sobre(x, z, 0), tam: 0.4 + r() * 0.5, semilla: n, color: '#a39a9c' }]);
    else matas.push(['flores', { en: sobre(x, z, 0.01), colores: ['#f6f1dc', '#e9b44c'], color: '#a79b4a', semilla: n }]);
  }
}

export default {
  luz: 'dia',
  cielo: { nubes: 14 },
  suelo: { textura: { tipo: 'hierba', color: '#ad9a46' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -10, color: '#8b8fc4', color2: '#a9aedb', bruma: 0.25, semilla: 3, repite: 6 },
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#a58f4c', color2: '#b9a257', bruma: 0.2, semilla: 5, repite: 4 },
    { tipo: 'colinas', distancia: 210, alto: 34, base: -2, color: '#c3a550', color2: '#b79446', bruma: 0.1, semilla: 9 },
  ],
  marcas: {
    napoleon_regalo: [-1.3, 0, 4],
    general_ruso: [1.3, 0, 4],
    pie: sobre(0, 0),
    cima: [0, 5, -12],
    ladera_izq: sobre(-9, -6),
    ladera_der: sobre(9, -6),
    flanco_der: [24, 0, -8],
    columna_ini: sobre(-3, -12),
    columna_fin: [11, 0, 2],
    fondo_derrota: [0, 0, -30],
    anzuelo_fin: [1.15, 7.3, -12],
    anzuelo_alto: [1.15, 48, -12],
    bandera_cima: [0, 5, -12],
  },
  piezas: [
    // --- la colina ---
    ['colina_monte', { en: [0, 0, -12], id: 'colina', radio: 16, alto: 5, color: '#bfa84c', fondo: 0.75 }],
    ['colina_lazo', { en: [0, 5.02, -12], id: 'lazo' }],
    ['colina_anzuelo', { en: [1.15, 48, -12], id: 'anzuelo' }],
    ['colina_bandera', { en: [0, 5, -12], id: 'bandera_fr' }],

    // --- el campo de batalla en la ladera: cañón, estandartes caídos, rocas, carro ---
    ['canon', { en: sobre(-10.5, -5, 0.04), gira: 25, escala: 1.15 }],
    ['estandarte', { en: sobre(5.2, -3.2, 0.5), gira: [0, 20, 86], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'corona', id: 'estandarte_caido1' }],
    ['estandarte', { en: sobre(-5.5, -2.8, 0.4), gira: [0, -30, 78], mastil: true, color: '#c0392b', color2: '#f6eedb', emblema: 'estrella' }],
    ['carro', { en: sobre(12.5, -5, 0.02), gira: -15, carga: 'barriles' }],
    ['barril', { en: sobre(-7.6, -3.4, 0.02), escala: 0.9 }],
    ['fardo', { en: sobre(8, -2, 0.02), n: 3 }],
    ['roca', { en: sobre(-3.6, -4.2), tam: 1.5, semilla: 3, color: '#a39a9c' }],
    ['roca', { en: sobre(3.8, -6.5), tam: 1.9, semilla: 5, color: '#9d9aa8' }],
    ['roca', { en: sobre(-8.4, -8.4), tam: 1.3, semilla: 8, color: '#a79d94' }],
    ['roca', { en: sobre(9.6, -9), tam: 1.6, semilla: 2, color: '#a39a9c' }],
    ['roca', { en: sobre(-1.6, -9.5), tam: 1.0, semilla: 11, color: '#9d9aa8' }],
    ['roca', { en: sobre(6.5, -12.8), tam: 1.2, semilla: 12, color: '#a79d94' }],
    ['roca', { en: [-13.5, 0, -1], tam: 2.2, semilla: 14, color: '#9d9aa8' }],
    ['roca', { en: [14.8, 0, -2], tam: 1.8, semilla: 21, color: '#a39a9c' }],

    // --- pinos y árboles de otoño (verde apagado + dorados para que haya calor) ---
    ['arbol', { tipo: 'pino', alto: 7, color: PINO, en: [-15.5, 0, -6], escala: 1.2 }],
    ['arbol', { tipo: 'pino', alto: 6, color: PINO2, en: [-17, 0, -12], semilla: 3 }],
    ['arbol', { tipo: 'pino', alto: 8, color: PINO, en: [-13.5, 0, -17], semilla: 4 }],
    ['arbol', { tipo: 'pino', alto: 6.5, color: PINO2, en: [16.5, 0, -14], semilla: 5 }],
    ['arbol', { tipo: 'pino', alto: 7.5, color: PINO, en: [17.5, 0, -7], semilla: 6 }],
    ['arbol', { tipo: 'pino', alto: 5.5, color: PINO2, en: [19.5, 0, -11], semilla: 7 }],
    ['arbol', { tipo: 'pino', alto: 3.2, color: PINO, en: sobre(-12.5, -7), semilla: 8 }],
    ['arbol', { tipo: 'pino', alto: 2.8, color: PINO2, en: sobre(-12, -9.5), semilla: 9 }],
    ['arbol', { tipo: 'pino', alto: 3.4, color: PINO, en: sobre(12.8, -7.5), semilla: 10 }],
    ['arbol', { tipo: 'pino', alto: 3, color: PINO2, en: sobre(13, -10), semilla: 11 }],
    ['arbol', { tipo: 'redondo', alto: 5.5, color: DORADO, en: [-19, 0, 1], semilla: 2 }],
    ['arbol', { tipo: 'redondo', alto: 6.5, color: OCRE, en: [21, 0, 4], semilla: 4 }],
    ['arbol', { tipo: 'redondo', alto: 4.8, color: '#c9622c', en: [-9.5, 0, 14], semilla: 6 }],
    ['arbol', { tipo: 'redondo', alto: 5.2, color: DORADO, en: [11.5, 0, 12], semilla: 8 }],
    ['arbol', { tipo: 'pino', alto: 6, color: PINO, dispersa: { n: 14, zona: [-60, -42, 60, -20], semilla: 4, libre: [[0, -12, 20]], separa: 6, escala: [0.9, 1.5] } }],
    ['arbol', { tipo: 'redondo', alto: 5, color: OCRE, dispersa: { n: 6, zona: [-45, 6, 45, 28], semilla: 9, libre: [[0, 12, 13]], separa: 7, escala: [0.9, 1.4] } }],

    // --- el suelo del primer término ---
    ['camino', { en: [0, 0.02, 11], largo: 24, ancho: 4, textura: 'tierra', color: '#b08c58' }],
    ...matas,
    ['arbusto', { en: sobre(-4.8, -7.2, 0.02), alto: 0.9, color: '#c46a2b', semilla: 2 }],
    ['arbusto', { en: sobre(4.2, -4.4, 0.02), alto: 1.0, color: '#d9902f', semilla: 5 }],
    ['arbusto', { en: sobre(7.5, -8.3, 0.02), alto: 0.8, color: '#b9552a', semilla: 3 }],
    ['arbusto', { en: sobre(-7.4, -10.2, 0.02), alto: 1.1, color: '#d9902f', semilla: 6 }],
    ['arbusto', { en: sobre(1.6, -2.4, 0.02), alto: 0.7, color: '#c46a2b', semilla: 8 }],
    ['arbusto', { en: sobre(-2.2, -14.8, 0.02), alto: 1.0, color: '#b9552a', semilla: 9 }],
    ['arbusto', { en: [-6.5, 0.02, 9.5], alto: 0.9, color: '#d9902f', semilla: 4 }],
    ['arbusto', { en: [6.6, 0.02, 10.2], alto: 1.0, color: '#c46a2b', semilla: 7 }],
    ['hierba', { color: '#c0b052', alto: 0.6, ancho: 0.9, dispersa: { n: 18, zona: [-4, 5.5, 4, 12], semilla: 12, libre: [[-1.3, 4, 1], [1.3, 4, 1]], separa: 0.9, escala: [0.8, 1.3] } }],
    ['roca', { en: [-2.6, 0, 7], tam: 0.35, semilla: 31, color: '#a39a9c' }],
    ['roca', { en: [2.9, 0, 6.2], tam: 0.45, semilla: 32, color: '#9d9aa8' }],
    ['roca', { en: [0.6, 0, 8.6], tam: 0.3, semilla: 33, color: '#a79d94' }],
    ['barril', { en: [3.6, 0, 8.4], gira: 40 }],
    ['caja', { en: [-3.4, 0, 8], tam: 0.7, gira: 20 }],
    ['hierba', { color: '#c0b052', alto: 0.7, ancho: 1.1, dispersa: { n: 30, zona: [-22, -2, 22, 20], semilla: 2, libre: [[0, 4, 3.2]], separa: 1.5, escala: [0.8, 1.4] } }],
    ['hierba', { color: '#b69a44', alto: 0.55, ancho: 0.9, dispersa: { n: 14, zona: [-13, -9, 13, -1], semilla: 7, separa: 2, escala: [0.8, 1.3], y: 0 } }],
    ['tronco', { en: [-6.2, 0.02, 8.2], gira: 18 }],
    ['flores', { en: [4.8, 0, 7.5], colores: ['#f6f1dc', '#e9b44c', '#d45a3a'], color: '#a79b4a' }],
    ['flores', { en: [-5, 0, 11], colores: ['#f6f1dc', '#e9b44c'], color: '#a79b4a', semilla: 3 }],
    ['tocon', { en: [7.6, 0, 9.2] }],
    ['valla', { en: [-12, 0, 6], largo: 5, gira: 12, tipo: 'madera' }],
  ],
  montar(plato) { plato.piezas.bandera_fr.visible = false; },   // la saca el plano que la usa (P22)
  multitudes: {
    // columnas de marcha: 14 filas de fondo (eje Z), pie delantero en `en`; sube con `escalon` por fila (la ladera sube ~0,45 m por metro)
    rusos: { tipo: 'formacion', en: [-7, 0, -7.5], filas: 14, columnas: 5, separa: [0.95, 1.0], escalon: 0.42, accion: 'marcha', variantes: 6, semilla: 11,
      base: { ropa: { color: '#8c3b2e', color2: '#f2c230', patron: 'botones', cinturon: '#5b3a29' }, sombrero: 'casco', colorSombrero: '#2e2836',
        variantes: { colores: ['#8c3b2e', '#9a4333', '#7e3427'], sombreros: ['casco', 'casco'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' } },
    franceses: { tipo: 'formacion', en: [7.5, 0, 6.5], filas: 16, columnas: 4, separa: [0.95, 1.0], escalon: 0, accion: 'marcha', variantes: 6, semilla: 5,
      base: { ropa: { color: '#233a8f', color2: '#f6f3ea', patron: 'botones', cinturon: '#f6f3ea' }, sombrero: 'casco', colorSombrero: '#1d1a24',
        variantes: { colores: ['#233a8f', '#2a45a3', '#1d3180'], sombreros: ['casco', 'casco'] } },
      estado: { objeto: 'espada', pose: 'sostener', expresion: 'grito' } },
    aliados_caidos: { tipo: 'grupo', en: [-10, 0, 3], n: 18, zona: [12, 6], separa: 1.1, accion: 'quieto', variantes: 6, semilla: 4, altura: 1.55, tallas: 0.1,
      base: { ropa: { color: '#e8e4d8', color2: '#8c3b2e', patron: 'liso', cinturon: '#8c7a62' }, sombrero: 'casco', colorSombrero: '#6b6a72',
        variantes: { colores: ['#e8e4d8', '#ddd8c8', '#efe9dc'], sombreros: ['casco', 'gorro'] } },
      estado: { pose: 'taparse', expresion: 'dolor', agachado: 1, inclinacion: -22 } },
  },
  banco: {
    centro: [0, 2, -6], amplitud: 22,
    figurantes: [[-1.3, 0, 4], [1.3, 0, 4]],
    camaras: [
      // P01: conjunto de los dos al pie, la colina y el lazo detrás
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', focal: 30, altura: 4, apunta: 0.5 },
      // P09: gran general lateral de la ladera
      { a: [0, 3, -8], alto: 15, lado: 62, altura: 6, focal: 32 },
      // P10: contrapicado a la colina
      { a: [0, 3, -9], alto: 16, altura: -6, focal: 30 },
      // P20: general contrapicado a la cima
      { a: 'cima', plano: 'general', altura: -8, focal: 30 },
      // P22: la bandera en la cima
      { a: 'bandera_fr', plano: 'medio', focal: 35 },
      // P23: gran general lateral, altura 8, al pie
      { a: [0, 0, 6], plano: 'gran_general', lado: -20, altura: 8, focal: 30 },
    ],
  },
};
