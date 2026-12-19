// calle de Nueva York, EE. UU., 1849: calle empedrada con aceras, casas de ladrillo de tres y cuatro pisos con tiendas,
// farolas de gas, carro de caballos, quiosco, puesto de fruta y una iglesia de campanario al fondo.
// La calle corre a lo largo de X; la fila de casas del fondo tiene la fachada en z = -12; la acera de delante (z -2,6 a 8)
// es donde actúan los personajes; la calzada empedrada va de z = -2,6 a -10. Luz: dia (vale también atardecer).
import '../piezas/calle-casaladrillo.js';
import '../piezas/calle-carro.js';
import '../piezas/calle-acera.js';
import '../piezas/calle-iglesia.js';

// Fila del fondo: de izquierda a derecha. Cada casa: [ancho, opciones]. La fachada va siempre en z = -12.
const FILA_A = [
  [6.5, { tienda: false, color: '#b4452f', marco: '#2d5a3a', pisos: 3, semilla: 11, bandera: true }],
  [5.5, { tienda: true, rotulo: 'SASTRE', emblema: 'tijeras', color: '#c98a3c', colorTienda: '#2d5a3a', colorRotulo: '#2d5a3a', toldo: '#e8a31a', marco: '#7a1f2b', pisos: 4, semilla: 12 }],
  [6, { tienda: true, rotulo: 'TELAS Y MERCERÍA', color: '#9a3b2e', colorTienda: '#7a1f2b', colorRotulo: '#7a1f2b', toldo: '#2d5a3a', marco: '#243f7a', pisos: 3, semilla: 13 }],
  [5, { tienda: false, color: '#c4673a', marco: '#243f7a', pisos: 4, semilla: 14, tejado: 'plano' }],
  [7, { tienda: true, rotulo: 'TABACO', emblema: 'pipa', color: '#d19a5a', colorTienda: '#7a1f2b', colorRotulo: '#3a2a1c', colorLetra: '#f6c32c', toldo: '#2d5a3a', marco: '#2d5a3a', pisos: 3, semilla: 15 }],
  [5.5, { tienda: false, color: '#a85a3c', marco: '#243f7a', pisos: 3, semilla: 16 }],
  [6, { tienda: true, rotulo: 'SOMBRERERO', emblema: 'sombrero', color: '#c4673a', colorTienda: '#243f7a', colorRotulo: '#243f7a', toldo: '#c0392b', marco: '#2d5a3a', pisos: 3, semilla: 17 }],
  [5.5, { tienda: true, rotulo: 'PANADERÍA', color: '#b4452f', colorTienda: '#b97a1e', colorRotulo: '#7a1f2b', colorLetra: '#fff0c0', toldo: '#243f7a', marco: '#2d5a3a', pisos: 3, semilla: 18, bandera: true }],
];
const FILA_B = [
  [6, { tienda: true, rotulo: 'BOTAS Y ZAPATOS', color: '#d19a5a', colorTienda: '#2d5a3a', colorRotulo: '#2d5a3a', toldo: '#e8a31a', marco: '#7a1f2b', pisos: 4, semilla: 21 }],
  [5.5, { tienda: false, color: '#9a3b2e', marco: '#2d5a3a', pisos: 3, semilla: 22 }],
  [6.5, { tienda: true, rotulo: 'ABARROTES', color: '#c4673a', colorTienda: '#243f7a', colorRotulo: '#243f7a', toldo: '#c0392b', marco: '#2d5a3a', pisos: 3, semilla: 23 }],
];

const piezas = [];
const casas = (lista, x0, z = -12, extra = {}) => {
  let x = x0;
  lista.forEach(([w, op], i) => {
    const fondo = 8 + (i % 3) * 0.6;
    piezas.push(['calle_casaladrillo', { en: [x + w / 2, 0, z - fondo / 2], ancho: w, fondo, ...op, ...extra }]);
    x += w;
  });
  return x;
};
casas(FILA_A, -38.7);
casas(FILA_B, 14.3);

// segunda fila, más alta, por detrás de los tejados y por el hueco de la bocacalle
const ALTAS = [
  [-30, 8, '#9a3b2e', 5, 31], [-21, 8, '#c98a3c', 4, 32], [-12, 9, '#b4452f', 5, 33], [-2, 9, '#a85a3c', 4, 34],
  [7, 8, '#c4673a', 5, 35], [17, 9, '#d19a5a', 4, 36], [28, 8, '#9a3b2e', 5, 37],
];
for (const [x, w, c, pisos, s] of ALTAS) piezas.push(['calle_casaladrillo', { en: [x, 0, -34], ancho: w, fondo: 9, color: c, pisos, tienda: false, semilla: s, marco: '#2d5a3a', chimeneas: 2, luces: 0.25 }]);
// la bocacalle: casas del fondo de la calle lateral y la iglesia
piezas.push(['calle_iglesia', { en: [11.3, 0, -62], escala: 1 }]);
piezas.push(['calle_casaladrillo', { en: [11.3, 0, -30], ancho: 6, fondo: 8, color: '#c4673a', pisos: 3, tienda: true, rotulo: 'POSADA', colorTienda: '#2d5a3a', colorRotulo: '#7a1f2b', marco: '#243f7a', semilla: 41 }]);

// suelos: aceras y roderas
piezas.push(
  ['calle_acera', { en: [0, 0, 2.7], largo: 110, ancho: 10.6, bordillo: 'detras', id: 'acera' }],
  ['calle_acera', { en: [0, 0, -11], largo: 110, ancho: 2, bordillo: 'delante' }],
  ['camino', { en: [0, 0, -6.1], gira: 90, largo: 110, ancho: 5.6, textura: 'adoquin', color: '#b79e7c' }],
  ['camino', { en: [0, 0.004, -5.3], gira: 90, largo: 110, ancho: 0.34, textura: 'tierra', color: '#947452' }],
  ['camino', { en: [0, 0.004, -6.9], gira: 90, largo: 110, ancho: 0.34, textura: 'tierra', color: '#947452' }],
  ['charco', { en: [-7.5, 0.03, -4.0], ancho: 2.6, fondo: 1.2, color: '#7fb0d8', borde: '#7a5a3c' }],
  ['charco', { en: [9, 0.03, -8.2], ancho: 2.0, fondo: 1.0, color: '#7fb0d8', borde: '#7a5a3c' }],
);

// farolas de gas (la del plano lleva id)
piezas.push(
  ['farola', { en: [3.5, 0, -2], id: 'farola' }],
  ['farola', { en: [-9.5, 0, -2] }],
  ['farola', { en: [15.5, 0, -2], luz: false }],
  ['farola', { en: [-17, 0, -10.8], luz: false }],
  ['farola', { en: [-7.2, 0, -10.8], luz: true, fuerza: 1.8 }],
  ['farola', { en: [7.4, 0, -10.8], luz: false }],
);

// el carro de caballos (aparcado al fondo a la derecha: carro_ini) y otro de reparto parado a la izquierda
piezas.push(
  ['calle_carro', { en: [5, 0, -6], id: 'carro' }],
  ['calle_carro', { en: [-17, 0, -7.2], gira: 180, color: '#243f7a', ruedas: '#e8a31a', caballo: '#3a2a1c', carga: 'sacos' }],
);

// mobiliario de la acera
piezas.push(
  ['kiosco', { en: [9.4, 0, -0.8], color: '#7a1f2b', toldo: '#e8a31a', texto: 'NOTICIAS' }],
  ['puesto', { en: [-12.2, 0, -0.2], genero: 'fruta', color: '#d98a1e', color2: '#f6eedb', semilla: 3 }],
  ['puesto', { en: [-15.8, 0, -0.4], genero: 'pan', color: '#2d5a3a', color2: '#f6eedb', semilla: 5 }],
  ['banco_calle', { en: [-7.6, 0, 1.4], color: '#b8854f' }],
  ['valla', { en: [-5.5, 0, -2.0], largo: 3.4, alto: 1.0, tipo: 'madera' }],
  ['valla', { en: [7.5, 0, -2.05], largo: 2.4, alto: 1.0, tipo: 'madera' }],
  ['tablon', { en: [-5.4, 0, -0.8], texto: 'AVISO' }],
  ['arbol', { en: [-13.7, 0, -2.0], alto: 5.2, tipo: 'redondo', color: '#4faa3c', semilla: 3 }],
  ['arbol', { en: [12.8, 0, -2.0], alto: 4.6, tipo: 'redondo', color: '#5db33c', semilla: 7 }],
  ['barril', { en: [11.7, 0, 1.6] }], ['barril', { en: [12.35, 0, 1.2], alto: 0.9 }], ['barril', { en: [11.9, 0, 0.8] }],
  ['caja', { en: [-8.9, 0, 0.6], tipo: 'madera', tam: 0.7 }], ['caja', { en: [-8.9, 0.7, 0.62], tipo: 'madera', tam: 0.5, gira: 20 }],
  ['saco', { en: [-3.9, 0, -1.0], alto: 0.7 }],
  ['cubo', { en: [4.9, 0, -1.2] }],
  ['calle_tapa', { en: [-0.4, 0, 2.6] }],
  ['calle_frutas', { en: [-2.6, 0, 2.2], n: 4, ancho: 1.2, fondo: 0.6, semilla: 8 }],
  ['calle_tapa', { en: [6.1, 0, 3.0], radio: 0.36 }],
  ['calle_frutas', { en: [-10.3, 0, 1.4], n: 8, ancho: 2.4, fondo: 1.4, semilla: 2 }],
  ['calle_frutas', { en: [-6.2, 0, 0.9], n: 3, ancho: 1.2, fondo: 0.6, semilla: 5 }],
  ['charco', { en: [5.0, 0.03, 3.4], ancho: 1.4, fondo: 0.7, color: '#7fb0d8', borde: '#a8774f' }],
  ['barril', { en: [-9.8, 0, -10.3] }], ['barril', { en: [-9.2, 0, -10.5], alto: 0.9 }], ['caja', { en: [-10.5, 0, -10.2], tipo: 'madera', tam: 0.7 }],
  ['banco_calle', { en: [5.6, 0, -10.5], color: '#7a1f2b' }],
  ['saco', { en: [-14.4, 0, -10.4], alto: 0.75 }], ['saco', { en: [-14.9, 0, -10.2], alto: 0.7, tumbado: true }],
  ['hierba', { en: [-6.4, 0, -2.6], n: 18, ancho: 0.5 }],
);

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#a8906f' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 70, base: -1, color: '#9a6a52', semilla: 3, repite: 2, bruma: 0.35 },
    { tipo: 'ciudad', distancia: 110, alto: 44, base: -1, color: '#8a5a4a', semilla: 8, repite: 3, bruma: 0.2 },
  ],
  marcas: {
    timador: [-1.6, 0, 0],
    senor: [1.2, 0, 0.4],
    paso: [-5, 0, 0.5],
    farola: [3.5, 0, -2],
    calleFondo: [0, 0, -12],
    carro_ini: [5, 0, -6],
  },
  piezas,
  multitudes: {
    peatonesFondo: {
      tipo: 'grupo', en: [-14, 0, -11.2], n: 6, zona: [14, 1.4], mira: 'mezcla', accion: 'quieto', semilla: 4,
      base: { ropa: { color: '#6b4a2b', patron: 'chaleco', color2: '#c9a45c' }, sombrero: 'chistera', variantes: { sombreros: ['chistera', 'sombrero', 'gorra'], colores: ['#6b4a2b', '#4a5568', '#7a1f2b', '#2d5a3a', '#b07a2a'] } },
    },
    peatonesFondoDer: {
      tipo: 'grupo', en: [11, 0, -11.2], n: 4, zona: [9, 1.4], mira: 'mezcla', accion: 'quieto', semilla: 6,
      base: { ropa: { color: '#4a5568', patron: 'chaleco', color2: '#c9a45c' }, sombrero: 'sombrero', variantes: { sombreros: ['chistera', 'sombrero', 'gorra'], colores: ['#6b4a2b', '#3a3a46', '#7a1f2b', '#b07a2a'] } },
    },
    gentePuestos: {
      tipo: 'grupo', en: [-13.2, 0, 1.6], n: 3, zona: [4, 1.6], mira: 'mezcla', accion: 'quieto', semilla: 9,
      base: { ropa: { color: '#7a1f2b', patron: 'liso' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'cinta', 'gorra'], colores: ['#b07a2a', '#4a5568', '#7a1f2b'] } },
    },
    genteQuiosco: {
      tipo: 'grupo', en: [11.6, 0, 3.2], n: 3, zona: [4, 1.4], mira: 'mezcla', accion: 'quieto', semilla: 14,
      base: { ropa: { color: '#4a5568', patron: 'chaleco', color2: '#c9a45c' }, sombrero: 'chistera', variantes: { sombreros: ['chistera', 'gorra'], colores: ['#3a3a46', '#2d5a3a', '#6b4a2b'] } },
    },
  },
  banco: {
    centro: [0, 0, -4], amplitud: 18,
    figurantes: [[-1.6, 0, 0], [1.2, 0, 0.4]],
    camaras: [
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: 0, altura: 2, focal: 35 },
      { a: [0, 2, -6], alto: 20, lado: 0, altura: 22, focal: 28, apunta: 0.5 },
      { a: 'figurante1', plano: 'entero', altura: -8, lado: 10, focal: 40 },
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 0, altura: 0, focal: 40 },
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: -10, altura: -6, focal: 38, balanceo: 4 },
    ],
  },
};
