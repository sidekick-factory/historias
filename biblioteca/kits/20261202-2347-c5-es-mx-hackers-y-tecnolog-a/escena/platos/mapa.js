// Plató «mapa» · el rastro (plano 14), al atardecer. Una tira de mundo de juguete a lo largo de X, vista desde +Z:
//   x ≈ −42..−32  el laboratorio de Berkeley (California) con palmeras
//   x ≈ −28..−7   postes de teléfono por campos y colinas
//   x ≈ −3,5..20,5  el mar (el cable baja al agua y cruza sobre boyas)
//   x ≈ 20..50    la otra orilla: cartel «ALEMANIA», pueblo de casas de entramado con torre de iglesia
// El cable principal va a z = 0,55 (sobre el aislador de delante de cada poste, a y = 5). `cable` (exportado) es la lista
// de puntos de izquierda a derecha para llevar la chispa con porCamino(plato.cable, k).
import '../piezas/mapa-poste.js';
import '../piezas/mapa-boya.js';
import '../piezas/mapa-chispa.js';
import '../piezas/mapa-cable.js';
import '../piezas/mapa-faro.js';
import '../piezas/mapa-iglesia.js';

const ZC = 0.55;          // z del cable principal
const YP = 5.0;           // altura del cable en los postes
const COMBA = 0.4;        // lo que cuelga entre postes

const POSTES_CA = [-28, -21, -14, -7];  // California
const POSTES_DE = [24, 31, 38];         // Alemania
const BOYAS = [2, 7, 12, 17];

// Puntos del cable, de izquierda a derecha (cada ~2,5-3,5 m, para que la chispa vaya a velocidad pareja).
const p = (x, y) => [x, +y.toFixed(2), ZC];
const cable = [
  p(-33.2, 4.6),                                 // caja de empalme en la fachada del laboratorio
  p(-30.6, 4.45),
  p(-28, YP), p(-24.5, YP - COMBA), p(-21, YP), p(-17.5, YP - COMBA), p(-14, YP), p(-10.5, YP - COMBA), p(-7, YP),
  p(-5, 3.6), p(-3.4, 1.9), p(-2, 0.55),        // baja de la costa al agua
  p(0, 0.32), p(2, 0.5), p(4.5, 0.28), p(7, 0.5), p(9.5, 0.28), p(12, 0.5), p(14.5, 0.28), p(17, 0.5),
  p(19, 0.6), p(20.6, 1.7), p(22.2, 3.5), p(24, YP), // sube en la otra orilla
  p(27.5, YP - COMBA), p(31, YP), p(34.5, YP - COMBA), p(38, YP),
  p(40.3, 4.45), p(42.4, 4.2),                   // caja de empalme en la casa del final
];

// Segundo hilo (decorativo) por el aislador de atrás, solo en tierra.
const hilo2 = (xs, y0 = YP) => {
  const r = [];
  xs.forEach((x, i) => { r.push([x, y0, -0.55]); if (i < xs.length - 1) r.push([(x + xs[i + 1]) / 2, y0 - COMBA - 0.05, -0.55]); });
  return r;
};

export default {
  luz: { base: 'atardecer', sol: { az: 76, el: 11 } },
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -10, semilla: 3 },
  ],
  marcas: {
    lab: [-35, 0, 2.6],        // delante del portal del laboratorio
    costa: [-3, 0, 2],         // la orilla donde el cable entra al agua
    pueblo: [40, 0, 2.6],      // delante de la casa donde acaba el cable
    chispa: cable[0],          // donde reposa la chispa
    fin: cable[cable.length - 1],
  },
  cable,
  piezas: [
    // ── el mar: un brazo entre las dos orillas que se abre al océano por detrás (z < −40) ──
    ['mar', { en: [8.5, 0, -5], ancho: 24, fondo: 70, color: '#2a8fe0' }],
    ['mar', { en: [0, 0, -290], ancho: 700, fondo: 500, color: '#2a8fe0' }],
    ['camino', { en: [-5.5, 0.012, -4], largo: 68, ancho: 4.2, textura: 'tierra', color: '#f2cf86' }],
    ['camino', { en: [22.6, 0.012, -4], largo: 68, ancho: 4.4, textura: 'tierra', color: '#f2cf86' }],
    ['camino', { en: [-103.5, 0.012, -38.5], largo: 200, ancho: 3, textura: 'tierra', color: '#f2cf86', gira: 90 }],
    ['camino', { en: [120.5, 0.012, -38.5], largo: 200, ancho: 3, textura: 'tierra', color: '#f2cf86', gira: 90 }],
    ['mapa_faro', { en: [-6, 0, -7], id: 'faro' }],
    ['roca', { en: [-3.4, 0, 4.2], tam: 1.3, semilla: 2, musgo: true }],
    ['roca', { en: [-4.4, 0, -3.5], tam: 1.0, semilla: 5 }],
    ['roca', { en: [20.4, 0, 3.6], tam: 1.1, semilla: 7 }],
    ['roca', { en: [21, 0, -7], tam: 1.6, semilla: 9, musgo: true }],
    ['roca', { en: [13.5, -0.3, 5.5], tam: 1.2, semilla: 11 }],
    ['roca', { en: [-1.2, -0.35, 7.2], tam: 1.4, semilla: 12, musgo: true }],
    ['roca', { en: [4.8, -0.3, 9.6], tam: 1.0, semilla: 13 }],
    ['juncos', { en: [-7.2, 0, 3.4], semilla: 2 }],
    ['juncos', { en: [23.8, 0, 4.4], semilla: 4 }],
    ['barco', { en: [9.5, 0, -14], largo: 6, escudos: false, vela: '#fff6dc', color2: '#2f6fd8', color: '#c0392b' }],
    ['barco', { en: [15, 0, -48], largo: 6, escudos: false, escala: 0.8, gira: 180 }],
    ['barco', { en: [3.5, 0, -6.5], largo: 3.2, escudos: false, color: '#f2c230', color2: '#e23b3b' }],
    ['mapa_boya', { fila: { desde: [BOYAS[0], 0, ZC], hasta: [BOYAS[3], 0, ZC], n: 4 } }],

    // ── el cable y sus postes ──
    ['mapa_cable', { puntos: cable, id: 'cable' }],
    ['mapa_cable', { puntos: hilo2(POSTES_CA), radio: 0.025 }],
    ['mapa_cable', { puntos: hilo2(POSTES_DE), radio: 0.025 }],
    ...POSTES_CA.map((x) => ['mapa_poste', { en: [x, 0, 0] }]),
    ...POSTES_DE.map((x) => ['mapa_poste', { en: [x, 0, 0] }]),
    ['mapa_chispa', { en: cable[0], id: 'chispa' }],

    // ── California: el laboratorio ──
    ['edificio', { en: [-37, 0, -3.7], ancho: 8, fondo: 7.5, pisos: 2, color: '#f6e7c4', ventana: '#79c4f0', encendidas: 0.35, colorLuz: '#ffe08a', semilla: 3, id: 'laboratorio' }],
    ['cartel', { tipo: 'pared', en: [-37, 8.6, 0.32], texto: 'BERKELEY LAB', ancho: 5.6, altoCartel: 1.0, fondo: '#1d4f8f', colorTexto: '#fff6dc' }],
    ['caja', { en: [-33.2, 4.25, 0.31], tam: [0.5, 0.6, 0.22], tipo: 'carton', color: '#7d8597' }],
    ['antena', { en: [-38.5, 10.5, -4] }],
    ['arbol', { en: [-43, 0, -1], tipo: 'palmera', alto: 9, semilla: 1 }],
    ['arbol', { en: [-28.6, 0, 3.6], tipo: 'palmera', alto: 8, semilla: 2 }],
    ['arbol', { en: [-40, 0, 4.6], tipo: 'palmera', alto: 6.5, semilla: 3 }],
    ['arbol', { en: [-29.5, 0, -7], tipo: 'palmera', alto: 10, semilla: 4 }],
    ['arbol', { en: [-45, 0, -9], tipo: 'palmera', alto: 8, semilla: 5 }],
    ['arbusto', { en: [-35.5, 0, 1.3], flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [-39.5, 0, 1.2], flores: '#ffd23f', semilla: 3 }],
    ['cartel', { en: [-30.6, 0, -3], tipo: 'poste', texto: 'CALIFORNIA', ancho: 2.8, altoCartel: 0.75, alto: 3.1, fondo: '#1f6fd0', colorTexto: '#ffd23f' }],
    ['coche', { en: [-36.5, 0, 6.6], color: '#e23b3b' }],

    // ── campos de naranjos entre el laboratorio y la costa ──
    ['carretera', { en: [-27, 0.01, 6.6], largo: 38, ancho: 4.6, aceras: false }],
    ['arbol', { rejilla: { origen: [-24.5, 0, -4.5], nx: 5, nz: 2, dx: 3.4, dz: 4 }, tipo: 'redondo', alto: 3.6, color: '#3f9a3a', frutos: '#ff8a1c', semilla: 6 }],
    ['arbol', { rejilla: { origen: [-22.5, 0, -14], nx: 4, nz: 2, dx: 3.4, dz: 4 }, tipo: 'redondo', alto: 3.4, color: '#46a63c', frutos: '#ff8a1c', semilla: 7 }],
    ['colina', { en: [-19, 0, -27], radio: 12, alto: 4.5 }],
    ['colina', { en: [-34, 0, -30], radio: 10, alto: 6, color: '#7cb84a' }],
    ['cabina', { en: [-12.5, 0, -2.2], texto: 'TELEFONO' }],
    ['valla', { en: [-17.5, 0, 2.6], largo: 18, tipo: 'madera' }],
    ['hierba', { dispersa: { n: 12, zona: [-30, 2, -8, 4.2], semilla: 6, escala: [0.8, 1.3] } }],
    ['flores', { en: [-10, 0, 3.6], semilla: 3 }],
    ['caja', { fila: { desde: [-20.5, 0, -1.6], hasta: [-18.6, 0, -1.6], n: 2 }, tam: 0.7, color: '#d9a066' }],

    // ── Alemania: el pueblo ──
    ['cartel', { en: [33.6, 0, -3.2], tipo: 'poste', texto: 'ALEMANIA', ancho: 2.6, altoCartel: 0.75, alto: 3.1, fondo: '#1a1a1a', colorTexto: '#ffd23f' }],
    ['casa', { en: [44.6, 0, -1.9], pisos: 2, semilla: 1, luces: true, id: 'casa_fin' }],
    ['casa', { en: [29.5, 0, -7.5], pisos: 2, semilla: 2, luces: true, tejado: '#a83a2e' }],
    ['casa', { en: [41.5, 0, -8.5], pisos: 2, semilla: 4, luces: true, tejado: '#8f3b30', color: '#f6d9c4' }],
    ['casa', { en: [26, 0, -16], semilla: 5, luces: true }],
    ['casa', { en: [49.5, 0, -9], pisos: 2, semilla: 6, luces: true, color: '#fbe3b0' }],
    ['casa', { en: [46, 0, -18], semilla: 8, luces: true }],
    // iglesia: nave y campanario
    ['casa', { en: [35.5, 0, -17.5], ancho: 6, fondo: 9, alto: 5.2, color: '#fff3df', chimenea: false, semilla: 7, tejado: '#7c3a2c' }],
    ['mapa_iglesia', { en: [35.5, 0, -11], id: 'iglesia' }],
    ['arbol', { dispersa: { n: 9, zona: [24, -32, 56, -22], semilla: 8, escala: [0.9, 1.4], separa: 4 }, tipo: 'pino', alto: 7, color: '#2f8a52' }],
    ['arbol', { en: [48.5, 0, 3.4], tipo: 'redondo', alto: 5, semilla: 3 }],
    ['camino', { en: [36, 0.015, 5.8], largo: 26, ancho: 3, textura: 'adoquin', gira: 90, color: '#c8b8a6' }],
    ['valla', { en: [30.5, 0, 2.6], largo: 8, tipo: 'estacas' }],
    ['farola', { en: [34.5, 0, 3.6], alto: 4, brazo: 0.9, fuerza: 2.2, alcance: 9 }],
    ['farola', { en: [41.5, 0, 3.6], alto: 4, brazo: 0.9, fuerza: 2.2, alcance: 9 }],
    ['flores', { en: [38, 0, 1.4], semilla: 5 }],
    ['pozo', { en: [28.4, 0, -2.6] }],
    ['caja', { en: [42.4, 3.95, 0.42], tam: [0.45, 0.5, 0.15], tipo: 'carton', color: '#7d8597' }],
    ['carro', { en: [27.5, 0, 1.6], carga: 'heno' }],
  ],
  banco: {
    centro: [5, 0, 0],
    amplitud: 20,
    figurantes: [[-35, 0, 2.6], [40, 0, 2.6]],
    camaras: [
      { a: [-34, 4.4, 0.5], alto: 22, lado: 0, altura: 12, focal: 28 },   // sobre el laboratorio (salida de la chispa)
      { a: [-0.5, 1.4, 0.5], alto: 22, lado: 0, altura: 12, focal: 28 },  // la costa y el mar
      { a: [37, 4.4, 0.5], alto: 22, lado: 0, altura: 12, focal: 28 },  // el pueblo (llegada)
    ],
  },
};
