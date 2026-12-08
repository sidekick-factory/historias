// Plató «mecanico»: un taller mecánico de hoy (planos 17, 18 y 19). Luz interior_frio con charcos cálidos de las lámparas.
// Sala de 9 × 8 m: el fondo en z = −4, paredes laterales en x = ±4,5, techo a 3,8 m.
// El coche rojo sobre el elevador a la izquierda, morro a cámara y capó abierto; los dos personajes a la derecha, delante
// del cartel «SIEMPRE CON FACTURA»; la cámara de seguridad en la esquina del fondo a la derecha.
import '../piezas/mecanico-elevador.js';
import '../piezas/mecanico-capo.js';
import '../piezas/mecanico-ruedas.js';
import '../piezas/mecanico-estanteria.js';
import '../piezas/mecanico-panel.js';
import '../piezas/mecanico-carro.js';
import '../piezas/mecanico-bidon.js';
import '../piezas/mecanico-extintor.js';
import '../piezas/mecanico-persiana.js';
import '../piezas/mecanico-banco.js';
import '../piezas/mecanico-gato.js';
import '../piezas/mecanico-techo.js';

const COCHE = [-1.55, 0.45, -0.3];   // el coche va sobre el elevador (pistas a 0,45 m)
const FONDO = -3.99;                // lo colgado de la pared del fondo
const IZQ = -4.49, DER = 4.49;      // lo colgado de las paredes laterales

export default {
  luz: { base: 'interior_frio', sol: { az: 20, el: 60, fuerza: 0.5 }, letrero: '#f4f3ff', grado: { vineta: 0.26 } },
  sala: {
    ancho: 9, fondo: 8, alto: 3.8,
    pared: '#19b3b8',
    suelo: { tipo: 'hormigon', color: '#a7a49c' },
    techo: '#2b3350',
    zocalo: '#ece6d2', zocaloAlto: 1.15,
  },
  marcas: {
    mecanico: [0.35, 0, -2.4],
    cliente: [1.45, 0, -2.4],
    camara: [3.7, 3.21, -3.74],
    coche: [-1.55, 0, -0.3],
    cartel: [0.9, 2.55, FONDO],
  },
  piezas: [
    // --- lo grande: el coche en el elevador, con el capó abierto ---
    ['mecanico_elevador', { en: [COCHE[0], 0, COCHE[2]], gira: -90, id: 'elevador' }],
    ['coche', { en: COCHE, gira: -90, color: '#e8262c', id: 'coche' }],
    ['mecanico_capo', { en: COCHE, gira: -90, color: '#e8262c', abierto: 62, id: 'capo' }],
    ['charco', { en: [-1.25, 0.012, 0.6], ancho: 1.2, fondo: 0.7, color: '#55546a', borde: '#6c6b78' }],

    // --- pared del fondo ---
    ['cartel', { tipo: 'pared', en: [0.9, 2.55, FONDO], ancho: 2.9, altoCartel: 0.72, texto: 'SIEMPRE CON FACTURA', fondo: '#fff6dc', colorTexto: '#d0202a', id: 'cartel' }],
    ['mecanico_panel', { en: [-2.0, 2.35, FONDO], ancho: 2.4, alto: 1.1 }],
    ['reloj_pared', { en: [2.75, 2.75, FONDO], radio: 0.28, hora: 10.17, anda: true }],
    ['mecanico_estanteria', { en: [3.65, 0, -3.75], ancho: 1.5, alto: 2.1, semilla: 3 }],
    ['camara_seguridad', { en: [3.7, 3.3, FONDO], inclinacion: 30, lado: -32, id: 'camara' }],
    ['mecanico_ruedas', { en: [-4.0, 0, -3.5], n: 5, semilla: 2 }],
    ['mecanico_ruedas', { en: [-3.3, 0, -3.55], n: 3, semilla: 5 }],
    ['mecanico_ruedas', { en: [-3.65, 0, -2.9], de_pie: true, gira: 20 }],
    ['caja', { en: [2.65, 0, -3.65], tam: [0.6, 0.45, 0.5], tipo: 'carton' }],
    ['caja', { en: [2.62, 0.45, -3.62], tam: [0.45, 0.32, 0.4], tipo: 'carton', gira: 12 }],
    ['cartel', { tipo: 'pared', en: [3.62, 2.9, FONDO], ancho: 0.62, altoCartel: 0.2, texto: 'ZONA VIGILADA', fondo: '#ffc21a', colorTexto: '#1d1f28' }],
    // bajo el cartel: el banco de trabajo del fondo (detrás de los dos, a la altura de la cintura)
    ['mecanico_banco', { en: [0.95, 0, -3.6], largo: 2.4, tornillo: '#e23b3b' }],
    ['mecanico_ruedas', { en: [-0.55, 0, -3.55], de_pie: true, gira: 8 }],

    // --- pared izquierda: la cortina del garaje y un cartel ---
    ['mecanico_persiana', { en: [IZQ, 0, 0.9], gira: 90, ancho: 3.2, alto: 3.0 }],
    ['cartel', { tipo: 'pared', en: [IZQ, 2.75, -2.6], gira: 90, ancho: 1.7, altoCartel: 0.5, texto: 'REFACCIONES', fondo: '#ffc21a', colorTexto: '#1d1f28' }],
    ['mecanico_bidon', { en: [-4.0, 0, 2.9], color: '#2f6fd8' }],
    ['mecanico_bidon', { en: [-3.4, 0, 3.25], color: '#e23b3b', franja: '#f2f2ea', alto: 0.85 }],

    // --- pared derecha: banco de trabajo, máquina de refrescos, extintor ---
    ['mecanico_banco', { en: [4.08, 0, -0.5], gira: -90 }],
    ['cartel', { tipo: 'pared', en: [DER, 2.35, -0.5], gira: -90, ancho: 2.2, altoCartel: 0.55, texto: 'AFINACIÓN · FRENOS', fondo: '#d0202a', colorTexto: '#fff6dc' }],
    ['maquina_vending', { en: [4.05, 0, -2.55], gira: -90, color: '#2fa866', texto: 'REFRESCOS' }],
    ['mecanico_extintor', { en: [4.32, 0, 1.25], gira: -90 }],
    ['mecanico_carro', { en: [3.3, 0, 0.9], gira: -25 }],
    ['papelera', { en: [3.95, 0, 0.75] }],

    // --- primer término ---
    ['mecanico_ruedas', { en: [1.0, 0, 1.7], n: 4, semilla: 7 }],
    ['mecanico_ruedas', { en: [1.65, 0, 2.05], de_pie: true, gira: -30 }],
    ['mecanico_gato', { en: [-0.3, 0, 2.1], gira: 120 }],
    ['cubo', { en: [0.25, 0, 2.2], agua: '#2a2a33', color: '#c9ced8' }],

    ['mecanico_techo', { en: [0, 0, 0], desde: -3.3, hasta: 0.7, n: 3 }],

    // --- luz: lámparas industriales con charco cálido ---
    ['lampara', { tipo: 'techo', en: [0.9, 3.8, -1.7], alto: 0.55, color: '#ffc21a', colorLuz: '#ffe2ae', fuerza: 2.2, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [-1.55, 3.8, -0.3], alto: 0.55, color: '#ffc21a', colorLuz: '#ffe2ae', fuerza: 1.8, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [2.8, 3.8, 1.6], alto: 0.55, color: '#ffc21a', colorLuz: '#ffe2ae', fuerza: 1.4, alcance: 6 }],
  ],
  banco: {
    centro: [0, 0, -1.5],
    amplitud: 9,
    figurantes: [[0.35, 0, -2.4], [1.45, 0, -2.4]],
    camaras: [
      // 17) conjunto del taller con el coche y los dos
      { pos: [1.3, 2.3, 3.8], mira: [-0.3, 1.15, -1.7], focal: 22 },
      // 17) final: ráfaga a los dos
      { pos: [0.95, 1.55, 0.7], mira: [0.9, 1.55, -2.4], focal: 35 },
      // 18) americano de los dos bajo el cartel legible
      { pos: [0.9, 1.35, 1.2], mira: [0.9, 1.62, -2.4], focal: 36 },
      // 19) primer de la cámara de seguridad, desde abajo
      { pos: [3.1, 2.2, -2.55], mira: [3.64, 3.12, -3.75], focal: 48 },
      // 19) primer del cliente
      { a: 'figurante2', plano: 'primer', lado: -14, focal: 50 },
    ],
  },
};
