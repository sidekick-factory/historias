// Plató «bolsa» (plano 14): parqué de futuros de los sesenta. Luz interior_frio.
//
// LA PANTALLA QUE CAMBIA: hay dos `pantalla_cotizaciones` en el mismo sitio del fondo:
//   id 'sube' (verde hacia arriba, visible en reposo) e id 'baja' (roja hacia abajo, oculta en reposo).
//   En el plano, para cambiarla en una palabra (p. ej. p132):
//     alFotograma: (tl, { t, piezas }) => { if (t >= T('p132')) { piezas.sube.visible = false; piezas.baja.visible = true; } }
//   (cada fotograma vuelven solas a su reposo: no hace falta deshacerlo). Cada una trae su luz (verde o roja).
import '../piezas/bolsa-foso.js';
import '../piezas/bolsa-mesa.js';
import '../piezas/bolsa-papeles.js';
import '../piezas/bolsa-tablero.js';
import '../piezas/bolsa-telefono.js';

const ZP = -7.98;               // cara de la pared del fondo (sala de 16 de fondo)
const PANTALLA = { pie: false, escala: 2.0, texto: 'SOY OIL', fuerza: 2.2 };

export default {
  luz: 'interior_frio',
  sala: {
    ancho: 20, fondo: 16, alto: 7.4,
    pared: '#2d6f7c', pared_fondo: '#27606c', suelo: 'tablones', techo: '#3a4a6c',
    zocalo: '#6e4a2c', zocaloAlto: 0.9,
  },
  marcas: {
    prota: [0, 0, -3.6],          // 4,4 m delante de la pantalla
    operadores: [0, 0, -6.1],     // centro de la multitud (3 filas en las gradas del foso)
    pantalla: [0, 4.3, ZP],       // centro de la pantalla grande
  },
  piezas: [
    // --- el fondo: la pantalla enorme, el ticker y los tableros
    ['pantalla_cotizaciones', { ...PANTALLA, sube: true, en: [0, 2.25, ZP], id: 'sube' }],
    ['pantalla_cotizaciones', { ...PANTALLA, sube: false, en: [0, 2.25, ZP + 0.01], id: 'baja' }],
    ['ticker', { largo: 19.6, en: [0, 6.85, ZP + 0.01], texto: 'SOYBEAN OIL  +3/4  ▲   WHEAT  -1/2  ▼   CORN  +1/4  ▲   COTTON  -1  ▼   LARD  +1/8  ▲', color: '#ffb000', id: 'ticker' }],
    ['bolsa-tablero', { en: [-6.6, 3.2, ZP], semilla: 0 }],
    ['bolsa-tablero', { en: [6.6, 3.2, ZP], semilla: 3 }],
    ['cartel', { tipo: 'pared', texto: 'FUTURES', ancho: 2.6, altoCartel: 0.6, en: [-6.6, 5.75, ZP + 0.02], fondo: '#f2c230', colorTexto: '#1d2a44' }],
    ['cartel', { tipo: 'pared', texto: 'TRADING FLOOR', ancho: 3.4, altoCartel: 0.6, en: [6.6, 5.75, ZP + 0.02], fondo: '#f2c230', colorTexto: '#1d2a44' }],
    // --- el foso con sus gradas (los operadores se suben en ellas)
    ['bolsa-foso', { en: [0, 0, -5.65], ancho: 14, escalones: 2, huella: 0.9, contrahuella: 0.2, fondoFinal: 2.3 }],
    // --- columnas y paredes laterales
    ['columna', { alto: 7.4, radio: 0.42, color: '#e6dfcf', fila: { desde: [-9.45, 0, -6.2], hasta: [-9.45, 0, 5.8], n: 4 } }],
    ['columna', { alto: 7.4, radio: 0.42, color: '#e6dfcf', fila: { desde: [9.45, 0, -6.2], hasta: [9.45, 0, 5.8], n: 4 } }],
    ['reloj_pared', { radio: 0.6, hora: 10.5, en: [-9.98, 5.6, -2.2], gira: 90, marco: '#2f3340' }],
    ['pizarra_cotizaciones', { caballete: false, ancho: 3, alto: 1.8, sube: true, texto: 'SOY', en: [-9.98, 2.2, 2.0], gira: 90 }],
    ['pizarra_cotizaciones', { caballete: false, ancho: 3, alto: 1.8, sube: true, texto: 'LARD', en: [9.98, 2.2, -2.2], gira: -90 }],
    ['monitor_pared', { pantalla: 'tabla', ancho: 2.4, alto: 1.35, en: [9.98, 4.4, 2.0], gira: -90, acento: '#ffd23f' }],
    // --- lámparas colgadas (charcos de luz fría-blanca)
    ['lampara', { tipo: 'techo', alto: 1.4, color: '#e8e2cf', colorLuz: '#fff1d0', fuerza: 2.2, alcance: 9, en: [-6, 7.4, -4.5] }],
    ['lampara', { tipo: 'techo', alto: 1.4, color: '#e8e2cf', colorLuz: '#fff1d0', fuerza: 2.2, alcance: 9, en: [6, 7.4, -4.5] }],
    ['lampara', { tipo: 'techo', alto: 1.4, color: '#e8e2cf', colorLuz: '#fff1d0', fuerza: 1.8, alcance: 9, en: [-1.4, 7.4, -1.6] }],
    ['lampara', { tipo: 'techo', alto: 1.4, color: '#e8e2cf', colorLuz: '#fff1d0', fuerza: 1.8, alcance: 9, en: [1.4, 7.4, -1.6] }],
    // --- mesas de operador con teléfonos, a los lados del foso
    ['bolsa-mesa', { en: [-6.4, 0, -3.0], gira: 25, semilla: 1 }],
    ['bolsa-mesa', { en: [-7.4, 0, 0.2], gira: 55, semilla: 2, telefonos: 2 }],
    ['bolsa-mesa', { en: [6.4, 0, -3.0], gira: -25, semilla: 3 }],
    ['bolsa-mesa', { en: [7.4, 0, 0.2], gira: -55, semilla: 4, telefonos: 2 }],
    ['bolsa-mesa', { en: [-3.4, 0, -4.2], gira: 12, semilla: 5 }],
    ['bolsa-mesa', { en: [3.5, 0, -4.1], gira: -14, semilla: 6, telefonos: 2 }],
    ['taburete', { color: '#6e4a2c', en: [-5.8, 0, -1.9] }],
    ['taburete', { color: '#6e4a2c', en: [5.9, 0, -1.8] }],
    ['taburete', { color: '#6e4a2c', en: [-2.7, 0, -3.2] }],
    ['archivador', { color: '#7f8a9e', en: [-8.9, 0, -5.3], gira: 90 }],
    ['archivador', { color: '#7f8a9e', en: [8.9, 0, -5.3], gira: -90 }],
    ['papelera', { en: [-5.0, 0, -2.0], semilla: 2 }],
    ['papelera', { en: [4.4, 0, -3.3], semilla: 4 }],
    // --- papeletas por todo el suelo
    ['bolsa-papeles', { dispersa: { n: 22, zona: [-8.5, -5.2, 8.5, 6], semilla: 7, libre: [[0, -3.6, 1.0]], separa: 1.6 } }],
    ['bolsa-papeles', { en: [-1.4, 0, -3.0], n: 6, radio: 0.45, semilla: 3 }],
    ['bolsa-papeles', { en: [1.5, 0, -4.2], n: 7, radio: 0.5, semilla: 5 }],
  ],
  multitudes: {
    operadores: {
      tipo: 'formacion', en: 'operadores', filas: 3, columnas: 13, separa: [0.95, 0.9], escalon: 0.2, tresbolillo: true,
      accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 11, desorden: 0.15,
      base: { ropa: { color: '#e9e4d6', patron: 'chaleco', color2: '#4a5f86' }, sombrero: 'visera',
              variantes: { sombreros: ['visera', 'visera', null], colores: ['#e9e4d6', '#c9cfd8', '#d8c7a6', '#9fb0c8'] } },
      estado: { expresion: 'contento' },
    },
  },
  montar(plato) { plato.piezas.baja.visible = false; },
  banco: {
    centro: [0, 0, -4],
    figurantes: [[0, 0, -3.6], [2.6, 0, -2.4]],
    camaras: [
      { a: [0, 2.5, -4.6], alto: 8.5, lado: 0, altura: 7, focal: 24 },                       // general del parqué
      { a: 'figurante1', plano: 'americano', lado: 0, altura: -12, apunta: 0.6, focal: 28 },               // americano de prota con la pantalla detrás
      { a: 'figurante1', plano: 'primer', lado: -8, focal: 50 },                              // ráfaga a su cara
      { a: [0, 2.8, -4.5], alto: 8, lado: 35, altura: 6, focal: 28 },                        // tres cuartos
    ],
  },
};
