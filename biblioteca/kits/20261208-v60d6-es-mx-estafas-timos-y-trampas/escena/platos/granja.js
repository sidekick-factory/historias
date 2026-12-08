// Plató «granja»: la granja de tanques de aceite de Bayonne (Nueva Jersey), junto a la bahía, con Nueva York al fondo.
// Planos 2, 3, 4, 8 (dia), 10, 11 (noche), 15 (atardecer), 20, 21, 22 (amanecer).
//
// Lo que se mueve (todo vuelve solo a su reposo en cada fotograma):
// - t1, t2, t3: `tanque` (partes tapa, valvula, escalera). Girar una válvula: piezas.t2.userData.partes.valvula.rotation.z = tl * 3.
// - tubo23: tubería t2 → t3 con 6 tramos de aceite dorado (partes tramo0..5, ocultos en reposo):
//     const P = piezas.tubo23.userData.partes; for (let k = 0; k < 6; k++) P['tramo' + k].visible = tl > 0.3 + k * 0.28;
// - recibos: pila sobre el mostrador de la caseta; crece con piezas.recibos.scale.y = 1 + 3 * k (k de 0 a 1).
// - chorro: arco de agua desde la válvula de t1, OCULTO en reposo (montar). Sacarlo:
//     const c = piezas.chorro, k = Math.min(1, Math.max(0, (tl - T) / 0.35));
//     c.visible = k > 0; c.userData.partes.arco.scale.z = Math.max(0.01, k); c.userData.partes.charco.visible = k >= 1;
// - porton: partes hoja_izq / hoja_der (abiertas 70° en reposo; rotation.y = 0 las cierra).
// - poli: coche de policía con sirena (partes sirena_a/b alternan solas; ruedas rueda_di...).
// Multitudes: `prestamistas` (formación de 20 en la marca `multitud`) y `prestamistas_cubo` (dos filas de 9 en el
// mismo sitio, con su cubo: plano 22). Cada plano elige con `multitudes: [...]`; los planos sin prestamistas
// (2, 3, 4, 8, 10, 11, 21) llevan `multitudes: []`.
import { Pieza, tex } from '../motor/src/motor.js';
import '../piezas/tanque.js';
import '../piezas/granja-tuberia.js';
import '../piezas/granja-recibos.js';
import '../piezas/granja-chorro.js';
import '../piezas/granja-caseta.js';
import '../piezas/granja-porton.js';
import '../piezas/granja-bidon.js';
import '../piezas/granja-buque.js';

const marcas = {
  entrada: [-6, 0, 12],
  centro: [0, 0, 6],
  caseta: [6, 0, 8],              // el inspector, tras el mostrador
  junto_caseta: [4.6, 0, 8.6],    // prota junto a la caseta
  pie_t1: [1.2, 0, 4.6],          // al pie de la escalera de t1
  valvula_t1: [0, 0, 5.4],        // delante de la válvula de t1 (volante en z 4,2, a 0,9 m de alto)
  valvula_t2: [-22, 0, 4.9],      // delante de la válvula de t2 (volante en z 3,5)
  tubo: [-16, 1.5, 1.0],          // mitad de la tubería t2-t3 (a su altura: para encuadrar)
  puerta: [0, 0, 16.5],           // la puerta de la valla
  multitud: [-4.4, 0, 5.9],       // prestamistas: a la izquierda de la válvula de t1, delante del tanque (x −6,3..−2,5; z 4,6..7,2)
  salida: [10, 0, 12.9],          // delante del coche de policía
};

const camarasPlanos = [
  { a: [0, 2, 0], alto: 42, lado: 0, altura: 25, focal: 28 },                                // 2: gran general
  { pos: [3.4, 0.45, 10.8], mira: [0, 6.8, -2], focal: 24 },                                 // 3: contrapicado a t1 (con `a: 't1'` la cámara se va detrás de la puerta)
  { a: [5.9, 1.1, 8.3], alto: 3.9, lado: 15, altura: 6, focal: 40 },                         // 4: medio a la caseta
  { a: 'figurante1', plano: 'americano', altura: -12, lado: -10, focal: 35 },                 // 8: al pie de t1
  { a: [-21.6, 1.1, 4.6], alto: 5.6, lado: 12, altura: 8, focal: 35 },                       // 10: válvula de t2
  { a: [-16, 1.4, 1.6], alto: 4.6, lado: 0, altura: 6, focal: 35 },                          // 11: tubería t2-t3
  { a: [-1.2, 1.0, 5.4], alto: 6.4, lado: -62, altura: 10, focal: 35 },                       // 20: válvula de t1 (de lado: el chorro en perfil, la multitud detrás)
  { a: [10, 1.2, 12.9], alto: 2.6, lado: -18, altura: 4, focal: 40 },                        // 21: prota junto al coche
];

// el borde del muelle (hormigón con bordillo amarillo) y la orilla de enfrente, donde se plantan los rascacielos
const muelle = () => { const p = new Pieza('muelle', { tinta: 'edificio' }); p.caja({ tam: [160, 0.35, 1.6], en: [0, -0.05, 0], textura: tex.hormigon({ color: '#c9c4bb' }) }); p.caja({ tam: [160, 0.12, 0.25], en: [0, 0.3, 0.6], color: '#f2c230', funde: true }); return p.fin(); };
const orilla = () => { const p = new Pieza('orilla', { tinta: 'suelo' }); p.caja({ tam: [900, 2, 40], en: [0, -1, 0], color: '#7f8db0' }); return p.fin(); };

const tanque = (id, en, escala, op = {}) => ['tanque', { id, en, escala, rotulo: '', ...op }];
const tubo = (puntos, op = {}) => ['granja_tuberia', { puntos, ...op }];

export default {
  luz: { base: 'dia', sol: { az: 58, el: 34 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'tierra', color: '#cdb48a' } },
  fondos: [
    { tipo: 'ciudad', distancia: 430, alto: 62, base: -2, color: '#5d6fb0', luces: true, encendidas: 0.3, semilla: 7 },
  ],
  marcas,
  piezas: [
    // --- los tanques ---
    tanque('t1', [0, 0, -2], 1.25, { rotulo: 'SALAD OIL', escalera: 14 }),
    tanque('t2', [-22, 0, -1], 0.9, { escalera: -24, franja: '#3fae6a' }),
    tanque('t3', [-10, 0, -1], 0.9, { escalera: 20, franja: '#3fae6a' }),
    tanque('t4', [13, 0, -1], 0.9, { escalera: -20 }),
    tanque('t5', [-8, 0, -17], 1.1, { escalera: 30, franja: '#e0463a' }),
    tanque('t6', [8.5, 0, -16.5], 1.0, { escalera: -25 }),
    tanque('t7', [-23, 0, -16], 0.85, { escalera: 0, franja: '#3d7fd9' }),
    tanque('t8', [23, 0, -15], 0.95, { escalera: 0, franja: '#3fae6a' }),
    tanque('t9', [0, 0, -28], 0.8, { escalera: 0 }),
    // placas con el número de cada tanque (planas, 6 cm por delante de la virola)
    ['cartel', { en: [-22, 3.3, 2.68], tipo: 'pared', texto: 'TANK 2', ancho: 1.3, altoCartel: 0.42, fondo: '#2b3558', colorTexto: '#ffffff', dosCaras: false }],
    ['cartel', { en: [-10, 3.3, 2.68], tipo: 'pared', texto: 'TANK 3', ancho: 1.3, altoCartel: 0.42, fondo: '#2b3558', colorTexto: '#ffffff', dosCaras: false }],
    ['cartel', { en: [13, 3.3, 2.68], tipo: 'pared', texto: 'TANK 4', ancho: 1.3, altoCartel: 0.42, fondo: '#2b3558', colorTexto: '#ffffff', dosCaras: false }],
    ['cartel', { en: [-2.4, 1.9, 2.42], gira: -28, tipo: 'pared', texto: 'DANGER', ancho: 0.9, altoCartel: 0.32, fondo: '#f2c230', colorTexto: '#1c1c28', dosCaras: false }],
    // --- tuberías ---
    tubo([[-19.1, 1.5, 1.0], [-12.9, 1.5, 1.0]], { id: 'tubo23', radio: 0.22, tramos: 6, valvula: 0.5, color: '#a3acbb', bridas: 1.03, soportes: 2 }),
    tubo([[4.6, 1.2, -0.5], [9.6, 1.2, -0.5]], { color: '#f2c230', valvula: 0.5 }),
    tubo([[-6.6, 0.9, -1.5], [-4.8, 0.9, -1.5]], { soportes: 0 }),
    tubo([[-30, 1.0, -9.2], [30, 1.0, -9.2]], { soportes: 4 }),
    tubo([[-30, 1.45, -9.7], [30, 1.45, -9.7]], { color: '#3fae6a', soportes: 4 }),
    tubo([[-30, 1.0, -10.2], [30, 1.0, -10.2]], { color: '#f2c230', soportes: 4 }),
    tubo([[0, 1.0, -6.8], [0, 1.0, -9.2]], { soportes: 0 }),
    tubo([[-8, 1.45, -12.4], [-8, 1.45, -9.7]], { color: '#3fae6a', soportes: 0 }),
    tubo([[8.5, 1.0, -12.3], [8.5, 1.0, -10.2]], { color: '#f2c230', soportes: 0 }),
    tubo([[-10, 1.0, -4.4], [-10, 1.0, -9.2]], { soportes: 0 }),
    tubo([[13, 1.45, -4.4], [13, 1.45, -9.7]], { color: '#3fae6a', soportes: 0 }),
    tubo([[-22, 1.0, -4.3], [-22, 1.0, -9.2]], { soportes: 0 }),
    // --- suelo: camino de hormigón y explanada de la válvula ---
    ['camino', { en: [0, 0.012, 9.9], largo: 13.6, ancho: 4.4, textura: 'hormigon', color: '#d9d6d0' }],
    ['camino', { en: [-6, 0.018, 4.9], gira: 90, largo: 40, ancho: 3.2, textura: 'hormigon', color: '#d9d6d0' }],
    // --- la caseta del inspector, su tarjeta y los recibos ---
    ['granja_caseta', { id: 'caseta', en: [6.45, 0, 7.45] }],
    ['tarjeta', { id: 'tarjeta', en: [6.45, 2.83, 7.4], ancho: 2.7, color: '#2f6fe0' }],
    ['granja_recibos', { id: 'recibos', en: [7.1, 1.03, 8.55], gira: -8 }],
    // --- el chorro (oculto en reposo: ver montar) ---
    ['granja_chorro', { id: 'chorro', en: [0, 0.82, 4.3] }],
    // --- valla y puerta ---
    ['granja_porton', { id: 'porton', en: [0, 0, 16.5] }],
    ['valla', { tipo: 'metal', largo: 4, alto: 2, color: '#5d6b7d', fila: { desde: [-4.9, 0, 16.5], hasta: [-28.9, 0, 16.5], n: 7 } }],
    ['valla', { tipo: 'metal', largo: 4, alto: 2, color: '#5d6b7d', fila: { desde: [4.9, 0, 16.5], hasta: [28.9, 0, 16.5], n: 7 } }],
    ['cartel', { en: [-4.2, 0, 17.1], texto: 'NO SMOKING', tipo: 'poste', ancho: 1.5, altoCartel: 0.5, alto: 2.3, fondo: '#e0302c' }],
    ['senal', { en: [4.0, 0, 17.0], tipo: 'limite', texto: '10', alto: 2.4 }],
    // --- policía, farolas, vehículos ---
    ['coche', { id: 'poli', en: [11, 0, 11.2], techo: 'sirena', color: '#26305e', cristal: '#a9dcff' }],
    ['cartel', { en: [10.8, 0.66, 12.09], tipo: 'pared', texto: 'POLICE', ancho: 1.3, altoCartel: 0.3, fondo: '#f4f4f0', colorTexto: '#26305e' }],
    ['farola', { id: 'farola', en: [-20.0, 0, 6.6], gira: 180, brazo: 1.5 }],
    ['farola', { en: [2.9, 0, 11], gira: 180 }],
    ['farola', { en: [-2.9, 0, 15.2] }],
    ['furgoneta', { en: [-10.2, 0, 10.6], gira: 0, color: '#f2c230', rotulo: 'SALAD OIL', colorRotulo: '#c0392b' }],
    // --- bidones, cajas, palés ---
    ['granja_bidon', { rejilla: { origen: [8.6, 0, 6.6], nx: 3, nz: 2, dx: 0.64, dz: 0.64 }, color: '#2a57c9' }],
    ['granja_bidon', { rejilla: { origen: [-25.4, 0, 5.6], nx: 3, nz: 2, dx: 0.64, dz: 0.64 }, color: '#e0302c' }],
    ['granja_bidon', { en: [-12.6, 0, 6.8], color: '#3fae6a' }],
    ['granja_bidon', { en: [-12.0, 0, 7.3], color: '#e0302c' }],
    ['granja_bidon', { en: [-11.6, 0, 6.6], color: '#f2c230', tumbado: true, gira: 30 }],
    ['granja_bidon', { en: [3.3, 0, 4.0], color: '#e0302c' }],
    ['caja', { en: [-14.5, 0, 7.4], tam: [1.2, 0.9, 1.0] }],
    ['caja', { en: [-14.4, 0.9, 7.4], tam: 0.7, gira: 20 }],
    ['caja', { en: [9.4, 0, 8.6], tam: [1.1, 0.8, 0.9], tipo: 'carton' }],
    ['granja_tuberia', { puntos: [[15.5, 0.16, 3.4], [15.5, 0.16, 8.0]], radio: 0.14, color: '#f2c230', bridas: 0, soportes: 0 }],
    ['granja_tuberia', { puntos: [[16.0, 0.16, 3.4], [16.0, 0.16, 8.0]], radio: 0.14, color: '#e0302c', bridas: 0, soportes: 0 }],
    ['cubo', { en: [2.6, 0, 3.7], agua: '#ffc21a' }],
    ['charco', { en: [2.6, 0.012, 6.9], ancho: 1.3, fondo: 0.7, color: '#6a5a3e', borde: '#8a6a45' }],
    ['charco', { en: [-14, 0.012, 3.9], ancho: 1.6, fondo: 0.9 }],
    // --- verde que rompe las rectas ---
    ['arbusto', { dispersa: { n: 14, zona: [-30, 17.6, 30, 22], semilla: 4, separa: 2.6, escala: [0.8, 1.3] }, color: '#3f9f48' }],
    ['hierba', { dispersa: { n: 26, zona: [-28, 14.8, 28, 16.2], semilla: 8, libre: [[0, 16, 3.4]], escala: [0.8, 1.4] } }],
    ['hierba', { dispersa: { n: 16, zona: [-27, -6, 20, 8], semilla: 11, libre: [[0, 3, 8], [-4.4, 6, 3.4], [-6, 9, 4], [6, 8, 3], [-16, 3, 4], [-22, 3, 4], [11, 11, 3]], escala: [0.8, 1.3] } }],
    ['arbol', { en: [-30, 0, 19], alto: 7, semilla: 3 }],
    ['arbol', { en: [27, 0, 19.5], alto: 6, semilla: 5 }],
    // --- el muelle, la bahía, el petrolero y Nueva York ---
    [muelle, { en: [0, 0, -35.6] }],
    ['barril', { fila: { desde: [-30, 0.4, -35.4], hasta: [30, 0.4, -35.4], n: 9 }, alto: 0.6, radio: 0.25, color: '#2f3340', aros: '#f2c230' }],
    ['mar', { en: [0, 0, -186.4], ancho: 700, color: '#2b86d6' }],
    ['granja_buque', { en: [-4, 0, -44] }],
    [orilla, { en: [0, 0, -310] }],
    ['rascacielos', { en: [-90, 0, -300], escala: 0.8, semilla: 1, color: '#4a6fb5', encendidas: 0.2 }],
    ['rascacielos', { en: [-40, 0, -305], escala: 1.15, semilla: 2, color: '#3f5f9a', encendidas: 0.2 }],
    ['rascacielos', { en: [-12, 0, -312], escala: 1.5, semilla: 4, color: '#5a7cc0', encendidas: 0.2 }],
    ['rascacielos', { en: [25, 0, -300], escala: 0.9, semilla: 5, color: '#6a5fa8', encendidas: 0.2 }],
    ['rascacielos', { en: [60, 0, -308], escala: 1.25, semilla: 6, color: '#3f6f8a', encendidas: 0.2 }],
    ['rascacielos', { en: [110, 0, -300], escala: 0.75, semilla: 8, color: '#4a6fb5', encendidas: 0.2 }],
  ],
  multitudes: {
    prestamistas: {
      tipo: 'formacion', en: 'multitud', filas: 4, columnas: 5, separa: [0.95, 0.86], desorden: 0.16, tresbolillo: true,
      accion: 'quieto', mira: 'mezcla', variantes: 8, semilla: 5,
      base: { ropa: { color: '#6b7383', patron: 'traje' }, sombrero: 'chistera',
        variantes: { sombreros: ['chistera', 'sombrero', 'chistera'], colores: ['#7a8494', '#3e5a9e', '#7a5236', '#4f5663', '#5f7896', '#8a6a4a'] } },
      estado: { expresion: 'serio' },
    },
    prestamistas_cubo: {
      tipo: 'formacion', en: [-4.4, 0, 6.0], filas: 2, columnas: 9, separa: [0.88, 1.0], desorden: 0.1,
      accion: 'quieto', mira: 'mezcla', variantes: 8, semilla: 9,
      base: { ropa: { color: '#6b7383', patron: 'traje' }, sombrero: 'chistera',
        variantes: { sombreros: ['chistera', 'sombrero', 'chistera'], colores: ['#7a8494', '#3e5a9e', '#7a5236', '#4f5663', '#5f7896', '#8a6a4a'] } },
      estado: { expresion: 'triste', objeto: 'cubo', pose: 'sostener' },
    },
  },
  montar(plato) {
    plato.piezas.chorro.visible = false;   // el reposo se apunta después de montar: queda oculto en reposo
  },
  banco: {
    centro: [0, 0, 5],
    amplitud: 30,
    figurantes: [marcas.pie_t1, marcas.caseta],
    camaras: camarasPlanos,
    // en el banco solo salen los prestamistas sin cubo (los dos grupos ocupan el mismo sitio)
    corto: {
      planos: camarasPlanos.map((c, i) => ({
        plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0, multitudes: ['prestamistas'],
        actores: { figurante1: { en: marcas.pie_t1, mira: 'der', pose: 'jarras', expresion: 'neutro' }, figurante2: { en: marcas.caseta, mira: 'izq', pose: 'saludar', expresion: 'contento' } },
      })),
    },
  },
};
