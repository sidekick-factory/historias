// Plató «base»: base militar de EE. UU. de noche (plano 5). El hacker llega por fuera (z > 2), se cuela por el hueco
// de la valla y va de puntillas a la puerta del barracón mientras el guardia duerme junto a su garita.
// La cámara del plano: conjunto desde +Z, lado 20, siguiendo al hacker.
import '../piezas/base-barracon.js';
import '../piezas/base-garita.js';
import '../piezas/base-alambre.js';
import '../piezas/base-sacos.js';
import '../piezas/base-bidon.js';
import '../piezas/base-jeep.js';
import '../piezas/base-torre.js';
import '../piezas/base-bandera.js';
import '../piezas/base-mastil.js';
import '../piezas/base-hangar.js';
import '../piezas/base-barrera.js';
import '../piezas/base-pilar.js';
import '../piezas/base-cono.js';
import '../piezas/base-bloque.js';

const HUECO = [-2.4, 3.6];           // la entrada abierta de la valla, en X (la valla va en z = 2)
const VALLA = { tipo: 'metal', alto: 2.2, color: '#9aa3b2' };

export default {
  luz: { base: 'noche', letrero: '#e4e7ff' },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'tierra', color: '#8f7b58', piedras: 30 } },
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 90, base: -6, color: '#33406e' },
    { tipo: 'bosque', distancia: 150, alto: 16, base: -1, color: '#24402f' },
  ],
  marcas: {
    hacker: [-3, 0, 3.5],
    hueco: [0.6, 0, 2.0],
    puerta_base: [0.5, 0, -2],
    guardia: [2.6, 0, 1.2],
  },
  piezas: [
    // suelo de dentro: losa de hormigón y el camino de la entrada a la puerta
    ['camino', { en: [0.5, 0.01, -2.6], largo: 9.2, ancho: 30, textura: 'hormigon', color: '#9c9ea8' }],
    ['camino', { en: [0.6, 0.02, 0.6], largo: 5.6, ancho: 3.2, textura: 'hormigon', color: '#b8b6ac' }],
    // el barracón y lo que lleva encima y en la fachada
    ['base_barracon', { en: [0.5, 0, -5.4], altoPiso: 2.8, color: '#b9a26c', id: 'barracon' }],
    ['antena', { en: [-4.2, 5.97, -4.4], radio: 0.7, gira: 15 }],
    ['antena', { en: [5.6, 5.97, -5.0], radio: 0.5, gira: -20 }],
    ['aire_acondicionado', { en: [-5.0, 0.6, -2.39] }],
    ['aire_acondicionado', { en: [6.0, 0.6, -2.39] }],
    ['camara_seguridad', { en: [2.4, 2.9, -2.39], gira: -25, id: 'camara_seg' }],
    ['camara_seguridad', { en: [-7.2, 2.9, -2.39], gira: 30 }],
    // la valla con la entrada abierta, el espino, los pilares y la barrera levantada
    ['valla', { ...VALLA, en: [(-16 + HUECO[0] - 0.3) / 2, 0, 2], largo: HUECO[0] - 0.3 + 16 }],
    ['valla', { ...VALLA, en: [(HUECO[1] + 0.3 + 14) / 2, 0, 2], largo: 14 - HUECO[1] - 0.3 }],
    ['base_alambre', { en: [(-16 + HUECO[0] - 0.3) / 2, 2.45, 2], largo: HUECO[0] - 0.3 + 16 }],
    ['base_alambre', { en: [(HUECO[1] + 0.3 + 14) / 2, 2.45, 2], largo: 14 - HUECO[1] - 0.3 }],
    ['base_pilar', { en: [HUECO[0] - 0.3, 0, 2] }],
    ['base_pilar', { en: [HUECO[1] + 0.3, 0, 2] }],
    ['base_barrera', { en: [HUECO[1] - 0.2, 0, 2.3], largo: 5.4, id: 'barrera' }],
    ['cartel', { tipo: 'pared', texto: 'RESTRICTED\nAREA', en: [-7.5, 1.25, 2.07], ancho: 1.3, altoCartel: 0.75, fondo: '#d8322f', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', texto: 'NO\nTRESPASSING', en: [7.2, 1.25, 2.07], ancho: 1.3, altoCartel: 0.75, fondo: '#f6f3ea', colorTexto: '#c0392b' }],
    // el rótulo de la base, fuera de la valla, junto a la entrada
    ['cartel', { tipo: 'dos_postes', texto: 'U.S. ARMY', en: [-4.1, 0, 2.7], ancho: 2.4, altoCartel: 0.95, alto: 3.3, fondo: '#2f5a2a', colorTexto: '#ffd23f', id: 'rotulo_base' }],
    // luces de la noche
    ['farola', { en: [-5.4, 0, 3.4], fuerza: 3.0, alcance: 10 }],
    ['farola', { en: [6.6, 0, 0.0], gira: 180, fuerza: 3.0, alcance: 10 }],
    // la garita y el guardia
    ['base_garita', { en: [3.9, 0, 0.5], id: 'garita' }],
    ['base_sacos', { en: [5.6, 0, 1.2], largo: 1.8, filas: 3, semilla: 2 }],
    ['base_cono', { en: [1.4, 0, 2.9] }],
    ['base_cono', { en: [2.4, 0, 3.0] }],
    ['base_bloque', { en: [6.1, 0, 2.8], largo: 2.0 }],
    ['base_bloque', { en: [8.3, 0, 2.8], largo: 2.0, franja: '#f6f3ea' }],
    // lo militar del patio
    ['base_jeep', { en: [-6.3, 0, -0.5], gira: 12, id: 'jeep' }],
    ['base_sacos', { en: [-9.0, 0, 0.6], largo: 2.7, filas: 4, semilla: 5 }],
    ['base_bidon', { en: [-4.0, 0, -1.4] }],
    ['base_bidon', { en: [-3.4, 0, -1.8], franja: '#f2c230' }],
    ['base_bidon', { en: [-4.1, 0, -2.0], color: '#b8402f' }],
    ['base_bidon', { en: [7.6, 0, -1.3] }],
    ['caja', { en: [7.4, 0, -2.0], tam: [1.0, 0.7, 0.7], color: '#6d7a45' }],
    ['caja', { en: [8.4, 0, -1.9], tam: [1.0, 0.7, 0.7], color: '#6d7a45' }],
    ['caja', { en: [7.9, 0.7, -1.95], tam: [1.0, 0.7, 0.7], color: '#7d8a52' }],
    ['base_bandera', { en: [-2.3, 0, -1.7], alto: 7 }],
    ['base_torre', { en: [-9.5, 0, -3.5], id: 'torre' }],
    ['base_mastil', { en: [-2.5, 0, -10], alto: 17 }],
    ['base_hangar', { en: [12.5, 0, -7.5] }],
    // fuera: tierra, matojos y piedras; un charco
    ['charco', { en: [-4.0, 0.015, 5.7], ancho: 2.2, fondo: 1.1, color: '#3a5a9a', borde: '#5d4a32' }],
    ['arbusto', { en: [-6.6, 0, 4.4], alto: 0.9, color: '#3f7a3a', semilla: 2 }],
    ['arbusto', { en: [4.4, 0, 4.0], alto: 0.8, color: '#3f7a3a', semilla: 4 }],
    ['roca', { en: [-1.6, 0, 5.6], tam: 0.45, semilla: 3, color: '#8a8898' }],
    ['roca', { en: [-5.6, 0, 5.2], tam: 0.6, semilla: 6, color: '#8a8898', musgo: true }],
    ['hierba', { dispersa: { n: 26, zona: [-10, 2.6, 7, 9], semilla: 7, libre: [[-3, 3.5, 1.1], [-2.2, 2.4, 0.9], [-3.6, 7.2, 1.8]], separa: 0.8, escala: [0.7, 1.2] }, color: '#4f8a3a' }],
  ],
  banco: {
    centro: [-1.2, 0, 2],
    figurantes: [[-3, 0, 3.5], [2.6, 0, 1.2]],
    camaras: [
      { a: 'figurante1', plano: 'conjunto', lado: 20 },
      { a: [-2.0, 0, 2.0], plano: 'conjunto', lado: 20 },
      { a: 'puerta_base', plano: 'conjunto', lado: 20 },
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: 20 },
    ],
  },
};
