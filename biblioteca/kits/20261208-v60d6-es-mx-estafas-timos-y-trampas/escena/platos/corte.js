// Plató «corte» (planos 1, 17, 19): el tanque cortado por la mitad, lleno de agua con una raya de aceite arriba.
// Luz `dia` (plano 1) y `noche` (17, 19). La sección mira a +Z; el corte está en z = 0.
import '../piezas/tanque.js';
import '../piezas/corte-cinta.js';
import '../piezas/corte-monton.js';
import '../piezas/corte-foco.js';
import '../piezas/corte-tuberia.js';
import reparto from '../reparto.js';

const TECHO = 7.32;   // cara de arriba del medio techo del tanque cortado (zapata 0,18 + 7 + chapa 0,14)

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'hormigon', color: '#c4bfb6' } },
  fondos: [
    { tipo: 'ciudad', distancia: 420, alto: 60, base: -2, color: '#7f93c4', luces: true, encendidas: 0.35, semilla: 4 },
  ],
  marcas: {
    prota: [1.4, 0.6, 2.3],          // en la cima del montón de dinero (cima plana a 0,6 m)
    sacos: [1.4, 0, 2.3],            // el montón (pieza `sacos`)
    cinta: [0, 4.5, 0.05],           // mitad de la cinta, que cuelga por delante de la sección
    cinta_arriba: [0, 7.9, 0.05],    // el carrete
    cinta_abajo: [0, 0.6, 0.05],     // la plomada, en el fondo del agua
    aceite: [0, 6.15, 0.05],         // la raya de aceite (en reposo)
    lado: [4.6, 0, 3.6],             // un sitio a un lado, fuera del montón (plano 19)
  },
  piezas: [
    // el tanque cortado y lo que cuelga de él
    ['tanque', { id: 'corte', en: [0, 0, 0], radio: 3.2, alto: 7, corte: true, nivel: 0.9, capa: 0.28 }],
    ['corte_cinta', { id: 'cinta', en: [0, TECHO, 0], largo: 6.85 }],
    // el montón de dinero donde se sube el protagonista
    ['corte_monton', { id: 'sacos', en: [1.4, 0, 2.3] }],
    ['maletin', { en: [3.0, 0, 3.7], gira: -25, abierto: true, lleno: true }],
    ['fajos', { en: [-0.6, 0.18, 2.6], n: 4, semilla: 9, gira: 15 }],
    ['billete', { en: [-1.4, 0.19, 2.9], tumbado: true, gira: 30 }],
    ['billete', { en: [2.9, 0.01, 4.5], tumbado: true, gira: -50, color: '#8fdc7e' }],
    ['billete', { en: [0.2, 0.19, 3.3], tumbado: true, gira: 75 }],
    // primer término y lados: barreras de obra, barriles, charcos, cubos
    ['valla', { en: [-3.6, 0, 4.0], largo: 2.2, tipo: 'obra', gira: 22 }],
    ['valla', { en: [5.2, 0, 3.2], largo: 2.2, tipo: 'obra', gira: -28 }],
    ['barril', { en: [-4.3, 0, 0.9], color: '#2f7fd0', aros: '#3a3d4a' }],
    ['barril', { en: [-5.1, 0, 1.6], color: '#d64a3a', aros: '#3a3d4a' }],
    ['barril', { en: [-4.2, 0, 1.9], color: '#f2b632', aros: '#3a3d4a', alto: 0.95 }],
    ['barril', { en: [-4.75, 0, 1.25], color: '#2f7fd0', aros: '#3a3d4a', gira: [90, 30, 0], escala: 0.9 }],
    ['cubo', { en: [-1.6, 0.18, 2.0], agua: '#4aa6ef' }],
    ['cubo', { en: [3.4, 0, 4.4], agua: '#f0b21c', color: '#c9ced8' }],
    ['charco', { en: [-2.6, 0.012, 4.6], ancho: 2.0, fondo: 0.9, color: '#f0b21c', borde: '#9a7a3e' }],
    ['charco', { en: [4.9, 0.012, 1.6], ancho: 1.4, fondo: 0.7, color: '#4a9fe0', borde: '#8f8a80' }],
    ['caja', { en: [4.7, 0, -0.6], tam: 0.9, gira: 12 }],
    ['caja', { en: [5.5, 0, 0.3], tam: 0.8, gira: -8 }],
    ['caja', { en: [4.9, 0.9, -0.5], tam: 0.7, gira: 30, tipo: 'carton' }],
    ['senal', { en: [6.4, 0, 1.4], tipo: 'aviso', gira: -20 }],
    // luces: dos focos de obra apuntando al corte y una farola
    ['corte_foco', { en: [-4.9, 0, 3.4], gira: 140 }],
    ['corte_foco', { en: [5.6, 0, 4.0], gira: -140, fuerza: 2.6 }],
    ['farola', { en: [-6.4, 0, -1.6], alto: 5 }],
    ['farola', { en: [8.5, 0, -3.5], alto: 5, gira: 180 }],
    // detrás: tuberías, valla, más tanques, una furgoneta y un cartel
    ['corte_tuberia', { en: [-7.2, 0, -3.0], largo: 8, gira: 90 }],
    ['corte_tuberia', { en: [7.6, 0, -6.5], largo: 10 }],
    ['valla', { fila: { desde: [-16, 0, -8], hasta: [16, 0, -8], n: 8 }, largo: 4, alto: 2, tipo: 'metal', color: '#5b6478' }],
    ['tanque', { en: [-10, 0, -12], radio: 3.6, alto: 8.5, rotulo: 'SALAD OIL', escalera: 40 }],
    ['tanque', { en: [10.5, 0, -14], radio: 4, alto: 9.5, rotulo: 'SALAD OIL', escalera: -30 }],
    ['tanque', { en: [-1.5, 0, -24], radio: 4.2, alto: 8, rotulo: false, escalera: 15, franja: '#e0463a' }],
    ['tanque', { en: [19, 0, -26], radio: 3.6, alto: 7.5, rotulo: false, escalera: -20 }],
    ['tanque', { en: [-20, 0, -27], radio: 3.6, alto: 7.5, rotulo: false, escalera: 25 }],
    ['furgoneta', { en: [-12, 0, -3.5], gira: 25, color: '#f4f4f0', rotulo: 'SALAD OIL', colorRotulo: '#c0392b' }],
    ['cartel', { en: [13, 0, -6], tipo: 'dos_postes', texto: 'TANK FARM', ancho: 4, altoCartel: 1.3, alto: 3.4, fondo: '#2456c8', colorTexto: '#fff6dc' }],
    ['arbusto', { dispersa: { n: 9, zona: [-18, -10.5, 18, -9], semilla: 4, escala: [0.8, 1.3], separa: 3 } }],
    ['hierba', { dispersa: { n: 14, zona: [-9, 3, 9, 7], semilla: 6, escala: [0.7, 1.2], libre: [[1.4, 2.3, 2.2], [0, 0, 4]], separa: 1.2 }, color: '#7ab648' }],
    // la bahía y la ciudad al otro lado
    ['mar', { en: [0, 0, -190], color: '#2f8ad8' }],
    ['rascacielos', { en: [-70, 0, -260], pisos: 30, semilla: 3, encendidas: 0.3 }],
    ['rascacielos', { en: [-35, 0, -280], pisos: 40, semilla: 5, encendidas: 0.3, color: '#4c6aa8' }],
    ['rascacielos', { en: [5, 0, -270], pisos: 24, semilla: 7, encendidas: 0.3, ancho: 20 }],
    ['rascacielos', { en: [45, 0, -285], pisos: 34, semilla: 9, encendidas: 0.3, color: '#5a6fa0' }],
    ['rascacielos', { en: [85, 0, -265], pisos: 22, semilla: 11, encendidas: 0.3 }],
  ],
  banco: {
    centro: [0.5, 0, 1],
    camaras: [
      // plano 1 (gancho): contrapicado al prota sobre el dinero, con el corte entero detrás
      { pos: [2.4, 1.3, 9.6], mira: [0.6, 3.9, 0], focal: 22 },
      // plano 17: general frontal del corte
      { a: 'corte', plano: 'general', lado: 0, altura: 4, apunta: 0.5 },
      // plano 19: la cinta arriba y luego abajo
      { a: 'cinta_arriba', plano: 'americano', lado: 8, altura: 6, apunta: 0.6 },
      { a: 'cinta_abajo', plano: 'americano', lado: 8, altura: 6, apunta: 0.4 },
    ],
    corto: {
      reparto: { prota: reparto.prota },
      planos: [0, 1, 2, 3].map((i) => ({
        plato: 'banco', de: i, desenfoque: 0,
        camara: [
          { pos: [2.4, 1.3, 9.6], mira: [0.6, 3.9, 0], focal: 22, empuje: 0 },
          { a: 'corte', plano: 'general', lado: 0, altura: 4, apunta: 0.5, empuje: 0 },
          { a: 'cinta_arriba', plano: 'americano', lado: 8, altura: 6, apunta: 0.6, empuje: 0 },
          { a: 'cinta_abajo', plano: 'americano', lado: 8, altura: 6, apunta: 0.4, empuje: 0 },
        ][i],
        actores: { prota: { en: i >= 2 ? 'lado' : 'prota', mira: 'izq', pose: 'jarras', expresion: 'pillo', objeto: 'saco' } },
      })),
    },
  },
};
