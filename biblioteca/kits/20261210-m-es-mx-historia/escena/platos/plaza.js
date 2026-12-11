// plaza — la plaza frente al tribunal de Ámsterdam al amanecer (1947): adoquín, farolas aún encendidas, banderines, canal con puente
// y casas estrechas de frontón escalonado a los lados; al fondo la fachada del tribunal con escalinata. Planos 23 (medio de dos) y 24 (general con multitud).
// Marcas: pintor [0,0,0.4] · poli [-1.1,0,0.3] · multitud [0,0,3.5] · tribunal [0,0,-9] · escalinata [0,1.4,-7.8]
import '../piezas/plaza-tribunal.js';
import '../piezas/plaza-casa.js';
import '../piezas/plaza-canal.js';
import '../piezas/plaza-puente.js';
import '../piezas/plaza-bandera.js';
import '../piezas/plaza-bici.js';
import '../piezas/plaza-barca.js';

const LADRILLOS = ['#b04a32', '#c9663a', '#8f3b34', '#d08a52', '#a8452e', '#7a5a78'];
// casas: [x, z, ancho, pisos, remate, color, semilla]
const CASAS_IZQ = [[-5.2, 3.2, 3, 'escalonado', 0, 1], [-8.5, 3.4, 4, 'campana', 1, 2], [-11.9, 3.0, 3, 'cuello', 3, 3], [-15.1, 3.3, 3, 'punta', 4, 4], [-18.5, 3.4, 4, 'escalonado', 5, 5]];
const CASAS_DER = [[5.4, 3.3, 4, 'cuello', 2, 6], [8.7, 3.1, 3, 'escalonado', 1, 7], [12.0, 3.4, 3, 'campana', 0, 8], [15.4, 3.2, 4, 'punta', 3, 9], [18.7, 3.4, 3, 'escalonado', 5, 10]];
const casas = [...CASAS_IZQ, ...CASAS_DER].map(([x, w, pisos, remate, c, s]) => ['plaza_casa', { en: [x, 0, -11.2], ancho: w, pisos, remate, color: LADRILLOS[c], luces: s % 2 === 0, fondo: 6, semilla: s, id: 'casa' + s }]);

const ACT = { figurante1: { en: [-1.1, 0, 0.3], mira: 'der', pose: 'ofrecer', expresion: 'contento' }, figurante2: { en: [0, 0, 0.4], mira: 'izq', pose: 'celebrar', expresion: 'orgulloso' } };

export default {
  luz: { base: 'amanecer', puntuales: 0.9, cielo: { arriba: '#e8708c', medio: '#ff9468', horizonte: '#ffd48a' }, niebla: { color: '#ffb496', cerca: 24, lejos: 260 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#a89387' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 38, base: -2, color: '#8a5a78', color2: '#b86a70', luces: true, encendidas: 0.25, bruma: 0.5, semilla: 4 },
  ],
  marcas: {
    centro: [0, 0, -3],
    pintor: [0, 0, 0.4], poli: [-1.1, 0, 0.3], multitud: [0, 0, 3.5],
    tribunal: [0, 0, -9], escalinata: [0, 1.4, -7.8], puerta: [0, 1.4, -11.4],
  },
  piezas: [
    // --- el tribunal al fondo
    ['plaza_tribunal', { en: [0, 0, -14], id: 'fachada' }],
    // --- calle de casas a los lados, detrás del canal
    ...casas,
    // --- canal delante de las casas, con puentes
    ['plaza_canal', { en: [-14.8, 0, -4.6], largo: 22, ancho: 3.2, cierre: 1, id: 'canal_izq' }],
    ['plaza_canal', { en: [14.8, 0, -4.6], largo: 22, ancho: 3.2, cierre: -1, id: 'canal_der' }],
    ['plaza_puente', { en: [-6.4, 0, -4.6], gira: 90, largo: 7.2, id: 'puente_izq' }],
    ['plaza_puente', { en: [10.5, 0, -4.6], gira: 90, largo: 7.2, id: 'puente_der' }],
    ['plaza_barca', { en: [-11, 0.02, -4.6], color: '#2f7fb8', id: 'barca' }],
    ['plaza_barca', { en: [13.5, 0.02, -4.5], gira: 6, color: '#e2503f' }],
    // --- camino claro hacia la escalinata y charcos con el cielo
    ['camino', { en: [0, 0.02, -4], largo: 9, ancho: 7, textura: 'adoquin', color: '#c4b2a2' }],
    ['charco', { en: [-2.6, 0.02, -1.8], ancho: 1.7, fondo: 0.8, color: '#ffb8a0', borde: '#7a6070' }],
    ['charco', { en: [3.0, 0.02, 1.8], ancho: 1.4, fondo: 0.7, color: '#ffc0a0', borde: '#7a6070' }],
    // --- banderas y farolas: frente del tribunal y a pie de plaza
    ['plaza_bandera', { en: [-3.2, 0, -7.2], alto: 6, id: 'bandera_izq' }],
    ['plaza_bandera', { en: [3.2, 0, -7.2], alto: 6, id: 'bandera_der' }],
    ['farola', { en: [-4.2, 0, -2], alto: 4.4, fuerza: 3.2, alcance: 14 }],
    ['farola', { en: [4.2, 0, -2], gira: 180, alto: 4.4, fuerza: 3.2, alcance: 14 }],
    ['farola', { en: [-3.6, 0, 5.5], alto: 4.4, fuerza: 2.6, alcance: 12 }],
    ['farola', { en: [3.6, 0, 5.5], gira: 180, alto: 4.4, fuerza: 2.6, alcance: 12 }],
    ['farola', { en: [-7.2, 0, -7.6], alto: 4.2, fuerza: 2.6, alcance: 12 }],
    ['farola', { en: [7.2, 0, -7.6], gira: 180, alto: 4.2, fuerza: 2.6, alcance: 12 }],
    // --- banderines cruzando la plaza
    ['banderines', { en: [0, 5.1, -2], largo: 8.4, n: 17, caida: 0.7 }],
    ['banderines', { en: [0, 5.4, -8], largo: 9, n: 18, caida: 0.6 }],
    ['banderines', { en: [-10, 6.2, -7.4], largo: 9, n: 18, caida: 0.5 }],
    ['banderines', { en: [10, 6.2, -7.4], largo: 9, n: 18, caida: 0.5 }],
    // --- árboles de la plaza
    ['arbol', { en: [-8.2, 0, -7.2], alto: 7.5, color: '#4c9a5a', semilla: 3, id: 'arbol_izq' }],
    ['arbol', { en: [8.4, 0, -7.0], alto: 7, color: '#c9783a', semilla: 5 }],
    ['arbol', { en: [-8.8, 0, 2.0], alto: 6.2, color: '#d08a3a', semilla: 7 }],
    ['arbol', { en: [8.8, 0, 3.0], alto: 6.6, color: '#4c9a5a', semilla: 9 }],
    ['arbol', { en: [-12.5, 0, -7.2], alto: 6.8, color: '#e0883a', semilla: 11 }],
    ['arbol', { en: [14.0, 0, -7.2], alto: 7.2, color: '#4c9a5a', semilla: 13 }],
    // --- atrezo de ciudad: bicis, bancos, flores, buzón, kiosco
    ['plaza_bici', { en: [-4.9, 0, 0.6], color: '#c9202e' }],
    ['plaza_bici', { en: [-4.7, 0, 1.4], gira: 8, color: '#2f6fd9' }],
    ['plaza_bici', { en: [5.2, 0, -0.8], gira: 180, color: '#2fa05a' }],
    ['banco_calle', { en: [-5.4, 0, -1.4], gira: 90, color: '#2f7a8a' }],
    ['banco_calle', { en: [5.5, 0, 1.6], gira: -90, color: '#b8854f' }],
    ['flores', { en: [-2.6, 0, 3.0], ancho: 1.6, n: 16, colores: ['#e83f5a', '#ff7a3a', '#ffffff', '#b06cff'] }],
    ['flores', { en: [2.8, 0, 3.2], ancho: 1.6, n: 16, colores: ['#ff5d9a', '#ffd23f', '#ffffff', '#e83f5a'] }],
    ['flores', { en: [-1.4, 0, -7.0], ancho: 1.8, n: 18, colores: ['#e83f5a', '#ffffff', '#ff7a3a'] }],
    ['flores', { en: [1.4, 0, -7.0], ancho: 1.8, n: 18, colores: ['#b06cff', '#ffffff', '#ff5d9a'] }],
    ['arbusto', { en: [-5.8, 0, -6.6], flores: '#ff6a8a', semilla: 2 }],
    ['arbusto', { en: [5.8, 0, -6.6], flores: '#ffb02e', semilla: 4 }],
    ['buzon', { en: [4.5, 0, -1.3], gira: -20, color: '#ee7a1c', texto: 'POST' }],
    ['kiosco', { en: [-6.4, 0, 6], gira: 25, color: '#2f9a8a', toldo: '#e84a6a', texto: 'KRANTEN' }],
    ['puesto', { en: [6.8, 0, 6.2], gira: -20, color: '#3d7fd9', color2: '#fff6dc', genero: 'fruta', semilla: 3 }],
    ['cubo', { en: [-0.9, 0, -3.2], agua: null, color: '#9aa4b2' }],
    ['caja', { en: [5.0, 0, -6.2], tam: [0.8, 0.6, 0.8], tipo: 'madera', gira: 15 }],
    ['barril', { en: [-5.3, 0, -6.4], alto: 0.9 }],
  ],
  multitudes: {
    multitud: {
      tipo: 'formacion', en: 'multitud', filas: 2, columnas: 8, separa: [0.8, 0.85], accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 11, desorden: 0.2, tallas: 0.1,
      base: { ropa: { color: '#d62f4a', color2: '#ffffff' }, sombrero: 'gorra', variantes: { sombreros: ['gorra', 'gorro', 'visera', 'chistera', 'cinta', null], colores: ['#d62f4a', '#2f7fd6', '#3fae5a', '#8a3fc0', '#ee6a2a', '#2fb5b5', '#e85aa0', '#e8e4d8'] } },
      estado: { expresion: 'contento' },
    },
  },
  banco: {
    centro: [0, 0, -3], amplitud: 16,
    figurantes: [[-1.1, 0, 0.3], [0, 0, 0.4]],
    corto: { duracion: 3, planos: [
      { plato: 'banco', de: 0, camara: { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 14, altura: 4, focal: 40, empuje: 0 }, multitudes: [], actores: ACT }, // plano 23
      { plato: 'banco', de: 1, camara: { a: [0, 1.4, 1.8], alto: 7.5, apunta: 0.5, lado: 0, altura: 14, focal: 30, empuje: 0 }, actores: ACT },            // plano 24
      { plato: 'banco', de: 2, camara: { a: [0, 5, -3], alto: 17, apunta: 0.5, lado: 30, altura: 8, focal: 28, empuje: 0 }, actores: ACT },                // vista de conjunto
    ] },
  },
};
