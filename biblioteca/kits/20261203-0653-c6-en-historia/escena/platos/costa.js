// Plató «costa» · la orilla frente a Tiro (P1 y P3 de día, P11 al atardecer).
// Tierra firme en y = 0; el mar (pieza `mar`) en y = AGUA. La calzada nace en la orilla (z = -1,5; la arena acaba en z = -3) y avanza 14 m
// hacia -Z. A la izquierda (x < -4) la ciudad vieja sobre una península (casa3 medio derribada en `casas`); a la derecha el campamento;
// al fondo (z ≈ -58) la isla de Tiro, pequeña pero con muralla, torres, casas y templo.
import '../piezas/tiro-piezas.js';
import '../piezas/costa-playa.js';
import '../piezas/costa-escombro.js';
import '../piezas/costa-casaruina.js';
import '../piezas/costa-isla.js';
import { AGUA } from '../piezas/costa-playa.js';

const marcas = {
  rey_orilla: [-1.2, 0, 1],
  borde_calzada: [0, 0.5, -12],
  capitan_marca: [2, 0, 1.6],
  casas: [-6, 0, -4],
  campamento: [4, 0, 2],
  // extras
  martillo1: [-4.4, 0, -0.9],      // delante de casa3, a la derecha del plano
  martillo2: [-7.9, 0, -0.8],      // delante de casa3, a la izquierda
  punta_isla: [0, 0, -58],
  obreros_calzada: [0.9, 0.5, -7],
};

const roca = (en, tam, semilla, color = '#b8a27a', gira = 0) => ['roca', { en, tam, semilla, color, gira }];
const arbol = (x, z, alto, tipo, semilla, color) => ['arbol', { en: [x, 0, z], tipo, alto, semilla, ...(color ? { color } : {}) }];

const piezas = [
  // tierra, mar, isla, barcos lejanos
  ['costa_playa', {}],
  ['mar', { en: [0, AGUA - 0.03, -150], ancho: 1400, fondo: 640, color: '#1f7fd8', velocidad: 0.5 }],
  ['costa_isla', { en: [3, AGUA + 0.3, -60], escala: 0.7, id: 'ciudad_lejos' }],
  ['barco', { en: [-12, AGUA, -47], gira: 8, escala: 1.3, vela: '#7b2d8e', color2: '#e6c8f0', id: 'barco_tiro1' }],
  ['barco', { en: [22, AGUA, -52], gira: -6, escala: 1.2, vela: '#8e3aa0', color2: '#f6e7b8' }],

  // la calzada (arranca en la orilla)
  ['costa_rampa', { en: [0, 0, -1.5] }],
  ['tiro-calzada', { en: [0, 0, -1.5], largo: 14, ancho: 4.4, id: 'calzada' }],
  roca([-3.1, -0.05, -5.5], 1.3, 21, '#a9a59a'), roca([3.2, -0.05, -9.5], 1.5, 22, '#a9a59a'), roca([-3.0, -0.08, -13], 1.2, 23, '#a9a59a'),
  roca([3.4, -0.05, -3.8], 1.0, 24, '#a9a59a'),

  // montones de piedra y carros junto al arranque de la calzada (primer término de P1)
  ['costa_escombro', { en: [3.4, 0, -1.2], ancho: 2.6, alto: 1.0, semilla: 2 }],
  ['costa_escombro', { en: [-3.4, 0, 0.1], ancho: 2.8, alto: 1.1, semilla: 5 }],
  ['carro', { en: [-5.6, 0, 1.6], gira: 12, carga: 'sacos', id: 'carro' }],
  ['carro', { en: [12.8, 0, 0.8], gira: 188, carga: null, id: 'carro2' }],
  roca([13.4, 0.55, 0.9], 0.5, 31, '#bdb8ae'), roca([12.5, 0.55, 0.7], 0.45, 32, '#cfc7b4'),
  ['fardo', { en: [2.6, 0, 4.6], n: 3, semilla: 3 }],
  ['hierba', { en: [-1.5, 0, 3.9], escala: 0.9, n: 16 }], ['hierba', { en: [1.6, 0, 3.4], escala: 0.9, n: 16, semilla: 3 }],
  roca([0.3, 0, 3.6], 0.35, 51, '#c8b595'), roca([-0.5, 0, 2.8], 0.28, 52, '#cfc7b4'), roca([1.0, 0, 4.6], 0.3, 53, '#bdb8ae'),
  ['fardo', { en: [-2.7, 0, 2.3], n: 3, semilla: 9 }],
  ['costa_escombro', { en: [4.2, 0, 5.4], ancho: 1.2, alto: 0.4, semilla: 21 }],
  ['tronco', { en: [6.4, 0, 6.2], gira: 80 }],
  ['columna', { en: [-4.4, 0, 1.4], alto: 3.2, rota: true, gira: 20 }],
  ['caja', { en: [8.4, 0, 4.8], tam: 0.7, gira: 20 }],
  roca([0.4, 0, 4.4], 0.5, 41, '#c8b595'), roca([-1.0, 0, 5.2], 0.4, 42, '#c8b595'),

  // la ciudad vieja, a la izquierda: casa3 medio derribada en `casas`; casa1 y casa2 en pie
  ['costa_casaruina', { en: [-6.4, 0, -4], id: 'casa3' }],
  ['costa_escombro', { en: [-4.2, 0, -0.5], ancho: 3.0, alto: 0.9, semilla: 11 }],
  ['costa_escombro', { en: [-8.6, 0, -1.2], ancho: 2.6, alto: 0.8, semilla: 13 }],
  ['costa_escombro', { en: [-6.6, 0, -7.3], ancho: 2.0, alto: 0.6, semilla: 15 }],
  ['casa', { en: [-11.8, 0, -4.6], ancho: 4.6, fondo: 4.0, pisos: 2, color: '#f6d9a0', tejado: '#d4572b', gira: 6, semilla: 4, id: 'casa1' }],
  ['casa', { en: [-17.4, 0, -5.4], ancho: 5, fondo: 4.2, pisos: 1, color: '#f2b98a', tejado: '#bf4a38', gira: -5, semilla: 7, id: 'casa2' }],
  ['casa', { en: [-23.2, 0, -5.0], ancho: 4.4, pisos: 2, color: '#f9e7bd', tejado: '#c8431f', gira: 4, semilla: 9 }],
  ['casa', { en: [-29.4, 0, -6.2], ancho: 5, pisos: 1, color: '#eec184', tejado: '#d9622f', gira: -8, semilla: 12 }],
  ['casa', { en: [-14.4, 0, -10.4], ancho: 4.2, pisos: 1, color: '#f6e7c0', tejado: '#b83a1f', gira: 3, semilla: 14 }],
  ['casa', { en: [-20.6, 0, -10.8], ancho: 4.6, pisos: 2, color: '#f2c98a', tejado: '#d4572b', gira: -4, semilla: 16 }],
  ['jarra', { en: [-9.9, 0, -1.6], tipo: 'anfora' }], ['jarra', { en: [-10.5, 0, -1.4], tipo: 'anfora', gira: 40 }],
  ['barril', { en: [-14.6, 0, -1.8], alto: 0.9 }],
  ['puesto', { en: [-14.4, 0, 0.6], color: '#c0392b', genero: 'telas', gira: 8 }],
  ['pozo', { en: [-8.2, 0, 3.2] }],
  ['tablon', { en: [-12.6, 0, -0.4], gira: -10 }],
  ['costa_escombro', { en: [-15.6, 0, -1.8], ancho: 1.8, alto: 0.5, semilla: 17 }],

  // campamento (derecha)
  ['tienda', { en: [6.6, 0, -1.8], color: '#f6e7b8', color2: '#d9462c', id: 'tienda1' }],
  ['tienda', { en: [9.6, 0, 1.4], radio: 1.9, color: '#f6e7b8', color2: '#2f7fd9', gira: 30, id: 'tienda2' }],
  ['hoguera', { en: [4.2, 0, 0.2], id: 'hoguera' }],
  ['antorcha', { en: [8.0, 0, 3.2], pie: true, fuerza: 1.6, alcance: 6 }],
  ['armero', { en: [11.8, 0, -1.6], gira: -20 }],
  ['estandarte', { en: [3.6, 0, -3.3], mastil: true, color: '#c0392b', color2: '#f2c230', emblema: 'sol', ancho: 1.1, alto: 1.9 }],
  ['tocon', { en: [8.4, 0, -0.4] }],
  ['barril', { en: [8.2, 0, -3.2], alto: 0.9 }], ['caja', { en: [12.8, 0, 2.4], tam: 0.8, gira: 12 }],
  ['fardo', { en: [11.2, 0, 3.8], n: 3, semilla: 5 }],

  // árboles, arbustos y matas
  arbol(-4.0, 9.5, 7, 'palmera', 2), arbol(8.6, 10.2, 8, 'palmera', 5), arbol(-9.4, 12, 6.5, 'redondo', 7, '#6fa83a'),
  arbol(14.5, 7, 7, 'palmera', 9), arbol(-19, 6.5, 5.5, 'redondo', 4, '#5e9d3a'), arbol(3.2, 14, 6, 'redondo', 11, '#7ab33e'),
  arbol(18.6, -2.5, 7.5, 'palmera', 3), arbol(-26, 2, 7, 'palmera', 6), arbol(24, 6, 5.5, 'redondo', 8, '#6fa83a'),
  ['arbusto', { en: [-2.2, 0, 6.8], escala: 1.2, semilla: 3 }], ['arbusto', { en: [3.8, 0, 7.4], semilla: 5, flores: '#ff5d73' }],
  ['arbusto', { en: [-7.4, 0, 6.2], escala: 1.3, semilla: 7 }], ['arbusto', { en: [10.4, 0, 6.2], semilla: 9 }],
  ['arbusto', { en: [-13, 0, 4.4], semilla: 11, flores: '#ffd23f' }], ['arbusto', { en: [14, 0, -0.8], semilla: 13 }],
  ['hierba', { dispersa: { n: 26, zona: [-32, 2.5, 20, 13], semilla: 8, libre: [[-1.2, 1, 2.5], [2, 1.6, 2.5], [4, 0.5, 2.5], [-6, -1, 3]], separa: 2.2, escala: [0.8, 1.4] }, color: '#8fbf3e', alto: 0.6 }],
  ['flores', { en: [1.6, 0, 7.4] }], ['flores', { en: [-5.2, 0, 8.2], semilla: 3 }],
  // colinas al fondo de tierra, a los lados
  ['colina', { en: [-70, 0, 18], radio: 40, alto: 14, color: '#6fa83a', fondo: 0.7 }],
  ['colina', { en: [75, 0, 20], radio: 42, alto: 18, color: '#7ab33e', fondo: 0.7 }],
  ['colina', { en: [0, 0, 60], radio: 60, alto: 12, color: '#68a038', fondo: 0.5 }],
];

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: false,
  fondos: [],
  marcas,
  piezas,
  multitudes: {
    // los obreros de la calzada, camino del borde cargados con sacos de piedras (el `saco` del motor lleva un $: va un cubo gris)
    obreros: {
      tipo: 'fila', en: [0.9, 0.5, -2.6], hasta: [0.9, 0.5, -12.6], n: 8, mira: 'der', accion: 'marcha', variantes: 4, semilla: 5, desorden: 0.6,
      base: { cuerpo: 'tubo', ropa: { color: '#b08d57', cinturon: '#5b3a29' }, sombrero: 'casco',
        variantes: { colores: ['#b08d57', '#a8854f', '#bb9660'], sombreros: ['casco'] } },
      estado: { objeto: 'cubo', colorObjeto: '#9a8f7c', pose: 'abajo', expresion: 'serio' },
    },
    obreros_vuelta: {
      tipo: 'fila', en: [-1.0, 0.5, -3.0], hasta: [-1.0, 0.5, -10.0], n: 5, mira: 'izq', accion: 'marcha', variantes: 3, semilla: 11, desorden: 0.6,
      base: { cuerpo: 'tubo', ropa: { color: '#b08d57', cinturon: '#5b3a29' }, sombrero: 'casco',
        variantes: { colores: ['#b08d57', '#a8854f'], sombreros: ['casco'] } },
      estado: { pose: 'abajo', expresion: 'serio' },
    },
    campamento_tropa: {
      tipo: 'grupo', en: [6.6, 0, 1.3], zona: [3.4, 2.2], n: 5, separa: 0.9, mira: 'izq', accion: 'quieto', variantes: 5, semilla: 7,
      base: { cuerpo: 'tubo', ropa: { color: '#b08d57', cinturon: '#5b3a29' }, sombrero: 'casco',
        variantes: { colores: ['#b08d57', '#a8854f', '#bb9660'], sombreros: ['casco'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, -4],
    amplitud: 16,
    figurantes: [marcas.rey_orilla, marcas.capitan_marca],
    camaras: [
      // P1: general desde [0,1.6,8] mirando [0,1,-30]
      { pos: [0, 1.6, 8], mira: [0, 1, -30], focal: 35 },
      // P1, después: americano sobre rey + calzada
      { a: 'figurante1', plano: 'americano', lado: 14, altura: 2, desplaza: [0.2, 0] },
      // P3: medio-general desde la derecha sobre las casas
      { pos: [7, 2.2, 3.4], mira: [-7.2, 1.6, -4], focal: 28 },
      { pos: [2.5, 1.9, 4.0], mira: [-7.2, 1.7, -4], focal: 30 },
      // P11: entero rey + capitán (de frente) y otro desde la izquierda con el campamento detrás
      { a: ['figurante1', 'figurante2'], plano: 'entero', lado: 0 },
      { a: ['figurante1', 'figurante2'], plano: 'entero', lado: -38, altura: 4 },
    ],
  },
};
