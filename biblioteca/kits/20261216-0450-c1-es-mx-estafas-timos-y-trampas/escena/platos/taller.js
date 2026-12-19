// taller — el taller de decorados de la cadena de TV (Pittsburgh, EE. UU., 1980). NUEVO. Luz interior_calido (lámpara de techo).
//
// Taller de pintura de decorados: paredes turquesa, suelo de tablones manchado de pintura, bastidores pintados, estantería de botes,
// la mesa larga del fondo con las dos bandejas de 30 pelotas (3 filas × 10, números 0-9) y la jeringa gigante.
//
// MARCAS
//   pintor [-1.6,0,-1.2]   presentador [1.5,0,-1.0]   socio [3.0,0,-0.4]   centro [0.2,0,-1.2]
//   bandeja  [-0.4,0.78,-2.2]  (la PINTADA)      bandeja2 [0.8,0.78,-2.2]  (la LIMPIA)
//   jeringa  [-1.2,0.78,-2.1]  (sobre la mesa; la pieza reposa 7 cm más arriba)    lata [-2.8,0,-1.8]
//   bola4 / bola6      centro de la pelota 4 / 6 (fila de en medio) de la bandeja pintada
//   limpia4 / limpia6  lo mismo en la bandeja limpia          punta [lugar de la aguja en reposo]
//
// IDS Y PARTES
//   bandeja_pintada (taller_bandeja_pelotas, pintada: azules con goteos salvo columnas 4 y 6, naranjas)  partes.tablero
//   bandeja_limpia  (la misma, 30 naranjas)                                                               partes.tablero
//   jeringa (taller_jeringa, 0,7 m)  partes.embolo (position.x = 0.26*(1-k), k 0.5..1), liquido (scale.x = k), gota (OCULTA)
//   pelota_prueba (pelota suelta de 14 cm de radio sobre la mesa)   mesa (largo 3,4)   lata (cubo con pintura azul)
//   bastidorA / bastidorB / bastidorC (taller_bastidor)   puerta (puerta_interior)   cartel (ARTE)
import '../piezas/pelota.js';
import '../piezas/taller-bandeja-pelotas.js';
import '../piezas/taller-jeringa.js';
import '../piezas/taller-botes.js';
import '../piezas/taller-bastidor.js';
import '../piezas/taller-manchas.js';
import '../piezas/taller-pinceles.js';
import { posBola } from '../piezas/taller-bandeja-pelotas.js';
import reparto from '../reparto.js';

const B1 = [-0.4, 0.78, -2.2], B2 = [0.8, 0.78, -2.2];
const REAL = { pintor: { en: 'pintor', mira: 'der' }, presentador: { en: 'presentador', mira: 'izq' }, socio: { en: 'socio', mira: 'izq' } };
const CAMS = [
  { a: ['pintor', 'presentador'], plano: 'conjunto', lado: 0, altura: 6, focal: 35 },                 // plano 1 medio de los dos
  { a: 'jeringa', plano: 'primer', lado: 14, altura: 22, focal: 50 },                                  // plano 4 jeringa
  { a: 'pintor', plano: 'medio', lado: 0, altura: 4, focal: 45 },                                      // plano 4 ráfaga a la cara
  { a: 'bandeja_pintada', alto: 1.7, apunta: 0.4, lado: 0, altura: 14, focal: 40 },                    // plano 5 detalle
  { a: 'bola4', alto: 0.6, lado: 0, altura: 10, focal: 50 },                                           // plano 5 la 4
  { a: 'socio', plano: 'medio', lado: 0, altura: 4, focal: 45 },                                       // plano 7 socio
  { a: 'presentador', plano: 'medio', lado: 0, altura: 4, focal: 45 },                                 // plano 8 presentador
  { pos: [-0.8, 1.5, 4.6], mira: [-0.6, 1.5, -2.0], focal: 20 },                                         // general
];

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tablones', color: '#b9824a' }, y: -0.03 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.4,
    pared: '#1ba6a0', suelo: { tipo: 'tablones', color: '#b9824a' }, techo: '#f0e6cf',
    zocalo: '#f2c230', zocaloAlto: 0.2,
    huecos: [{ pared: 'fondo', x: 3.4, y: 0, ancho: 1.0, alto: 2.1 }],
  },
  fondos: [],
  marcas: {
    centro: [0.2, 0, -1.2],
    pintor: [-1.6, 0, -1.2], presentador: [1.5, 0, -1.0], socio: [3.0, 0, -0.4],
    bandeja: B1, bandeja2: B2, jeringa: [-1.2, 0.78, -2.1], lata: [-2.8, 0, -1.8],
    bola4: posBola(4, 1, B1), bola6: posBola(6, 1, B1), limpia4: posBola(4, 1, B2), limpia6: posBola(6, 1, B2),
    punta: [-0.85, 0.86, -2.05],
  },
  piezas: [
    // --- pared del fondo ---
    ['taller_botes', { en: [-3.65, 0, -3.28], id: 'botes', semilla: 3 }],
    ['taller_bastidor', { en: [-2.1, 0, -3.18], gira: [-6, 0, 0], tipo: 'luna', id: 'bastidorA' }],
    ['taller_bastidor', { en: [2.15, 0, -3.18], gira: [-6, 0, 0], tipo: 'sol', ancho: 1.2, alto: 2.3, id: 'bastidorB' }],
    ['taller_bastidor', { en: [-0.3, 0, -3.35], gira: [-5, 0, 0], tipo: 'fachada', ancho: 1.0, alto: 1.5, id: 'bastidorC' }],
    ['puerta_interior', { en: [3.4, 0, -3.49], color: '#27407a', id: 'puerta' }],
    ['cartel', { tipo: 'pared', en: [0.4, 2.75, -3.48], texto: 'ARTE', ancho: 1.7, altoCartel: 0.55, fondo: '#f2c230', colorTexto: '#2a1a2e', id: 'cartel' }],
    ['cuadro', { en: [0.9, 1.75, -3.49], ancho: 1.0, alto: 0.8, tipo: 'paisaje', marco: '#e23b3b', semilla: 4 }],
    ['cuadro', { en: [-0.9, 1.95, -3.49], ancho: 0.7, alto: 0.9, tipo: 'abstracto', marco: '#2f6fd0', semilla: 2 }],
    ['cuadro', { en: [1.7, 1.2, -3.49], ancho: 0.6, alto: 0.5, tipo: 'mapa', marco: '#f6c32c', semilla: 3 }],
    ['reloj_pared', { en: [2.9, 3.0, -3.48], radio: 0.28, hora: 4.5, color: '#fff9ea', marco: '#e23b3b' }],
    ['lampara', { tipo: 'techo', en: [-1.0, 3.4, -1.6], alto: 0.9, color: '#e83f3f', luz: true, fuerza: 1.8, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [2.2, 3.4, -1.8], alto: 0.9, color: '#2f6fd0', luz: true, fuerza: 1.5, alcance: 7 }],

    // --- la mesa larga y lo que hay encima ---
    ['mesa', { en: [0.2, 0, -2.3], largo: 3.4, ancho: 0.9, color: '#8a5a33', id: 'mesa' }],
    ['taller_bandeja_pelotas', { en: B1, pintada: true, id: 'bandeja_pintada' }],
    ['taller_bandeja_pelotas', { en: B2, pintada: false, id: 'bandeja_limpia' }],
    ['taller_jeringa', { en: [-1.2, 0.85, -2.1], gira: 12, id: 'jeringa' }],
    ['pelota', { en: [-1.3, 0.92, -2.55], radio: 0.14, n: 7, id: 'pelota_prueba' }],
    ['taller_pinceles', { en: [1.65, 0.78, -2.45], semilla: 2 }],
    ['taller_pinceles', { en: [1.85, 0.78, -2.15], semilla: 5 }],
    ['libros', { en: [1.45, 0.78, -2.1], n: 5, semilla: 3 }],

    // --- suelo y primer término ---
    ['taller_manchas', { en: [-0.9, 0.015, -0.4], ancho: 3.6, largo: 2.6, semilla: 3 }],
    ['taller_manchas', { en: [2.4, 0.01, 0.3], ancho: 2.2, largo: 2.0, lona: false, n: 14, semilla: 8 }],
    ['taller_manchas', { en: [-3.2, 0.01, -0.2], ancho: 1.8, largo: 2.4, lona: false, n: 12, semilla: 5 }],
    ['cubo', { en: [-2.8, 0, -1.8], alto: 0.5, color: '#e8e1d0', agua: '#4f86d6', id: 'lata' }],
    ['cubo', { en: [-3.35, 0, -1.4], alto: 0.4, color: '#c9ced9', agua: '#e23b3b' }],
    ['cubo', { en: [-2.5, 0, -2.4], alto: 0.34, color: '#f6c32c', agua: '#2fa866' }],
    ['taburete', { en: [0.5, 0, -0.1], color: '#e8d9b0' }],
    ['cubo', { en: [0.5, 0.45, -0.1], alto: 0.2, color: '#2f6fd0', agua: '#d6279b' }],

    // --- laterales ---
    ['mesa', { en: [-4.1, 0, -0.9], gira: 90, largo: 2.4, ancho: 0.7, color: '#a9703c' }],
    ['taller_pinceles', { en: [-4.1, 0.78, -1.5], semilla: 7 }],
    ['cubo', { en: [-4.1, 0.78, -0.6], alto: 0.26, color: '#9aa4b2', agua: '#7a4bd0' }],
    ['libros', { en: [-4.1, 0.78, -0.1], n: 4, semilla: 6 }],
    ['escalera_mano', { en: [-3.7, 0, 1.2], gira: 90, color: '#f4eee0' }],
    ['caja', { en: [4.05, 0, -2.7], tam: 0.85, tipo: 'madera' }],
    ['caja', { en: [4.05, 0.85, -2.7], tam: 0.65, tipo: 'carton', gira: 8 }],
    ['caja', { en: [3.0, 0, -2.9], tam: [0.8, 0.5, 0.7], tipo: 'carton' }],
    ['mesa_simple', { en: [4.15, 0, -1.2], gira: -90, color: '#8a5a33' }],
    ['televisor', { en: [4.15, 0.75, -1.2], gira: -90, ancho: 0.9, pantalla: 'texto', texto: 'EN VIVO', acento: '#ff6a5a', pie: true }],
    ['maceta', { en: [4.1, 0, 0.8], alto: 1.3, semilla: 3 }],
    ['lampara', { tipo: 'pie', en: [-4.1, 0, 1.7], color: '#f6c32c', luz: false }],
    ['flores', { en: [-4.1, 0.78, -1.1], ancho: 0.4, n: 6 }],
  ],
  multitudes: {},
  banco: {
    centro: [0.2, 0, -1.2], amplitud: 8,
    figurantes: [[-1.6, 0, -1.2], [1.5, 0, -1.0]],
    camaras: CAMS,
    corto: {
      reparto,
      planos: CAMS.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, desenfoque: 0,
        actores: { pintor: { en: 'pintor', mira: 'der', pose: 'sostener', expresion: 'pillo' }, presentador: { en: 'presentador', mira: 'izq', pose: 'senalar', expresion: 'orgulloso' }, socio: { en: 'socio', mira: 'izq', pose: 'jarras', expresion: 'risa' } } })),
    },
  },
};
