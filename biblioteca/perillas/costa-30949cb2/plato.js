// Plató «costa» · la playa de tierra firme frente a Tiro (luz `dia`).
// La arena está en y = 0 y el mar en y = AGUA (−0,15); la orilla serpentea en z ≈ −6 (`orillaZ`).
// El dique nace en la arena junto al rey (origen D0, a ras de suelo) y se mete en el mar hacia la isla, subiendo hasta 0,7 m;
// la función D(s, lado) da un punto del dique a s metros de su arranque (lado + = a la derecha según se va a la isla).
// La isla de Tiro (`tiro_lejos`) queda a ~140 m, a unos 25° a la izquierda de −Z: la cámara baja del plano 1 (lado 20)
// la ve detrás del rey; el pueblo viejo está a la derecha (+X) y el campamento a la izquierda (−X).
// `casa_vieja` tiene el origen en la arista izquierda de su base: rotation.z positiva la tumba hacia la izquierda de la
// pantalla (1,4 = caída). Sus cuerdas (partes.cuerdas) van a las manos de la multitud `tiradores`. `casa_ruina` (montón
// de escombro donde cae) está oculta en reposo.
import '../piezas/barca.js';
import '../piezas/costa-playa.js';
import '../piezas/costa-dique.js';
import '../piezas/costa-casa.js';
import '../piezas/costa-isla.js';
import { AGUA } from '../piezas/costa-playa.js';

const D0 = [-10, 0, -1], LARGO = 50, ALTO = 0.7;
const ISLA = [-51, AGUA, -125];
const G = Math.atan2(-(ISLA[0] - D0[0]), -(ISLA[2] - D0[2]));   // giro del dique hacia la isla (rad)
const GD = (G * 180) / Math.PI;
const yS = (s) => Math.max(0, (ALTO * (s + 2)) / (LARGO + 2));
const r2 = (v) => Math.round(v * 100) / 100;
/** Punto del dique: s metros desde su origen hacia la isla, `lado` metros a la derecha (mirando a la isla). */
const D = (s, lado = 0, y = null) => [
  r2(D0[0] - Math.sin(G) * s + Math.cos(G) * lado),
  r2(y ?? yS(s) + 0.01),
  r2(D0[2] - Math.cos(G) * s - Math.sin(G) * lado),
];

const CASA = [7.6, 0, -2.6];                 // arista izquierda de la base de la casa vieja (su pivote)
const TIRAN = [[6.3, 1.0, 0.6], [5.4, 1.0, 0.8], [4.5, 1.0, 1.0]];   // manos de los tiradores (cuerdas)

const marcas = {
  rey: [0, 0, 2],                     // primer término, sobre la arena, delante del arranque del dique
  sold: [-3.4, 0, -4.8],              // en la arena junto a la orilla, a la derecha del arranque del dique
  agua_cerca: [-4.6, AGUA, -8.6],     // el agua delante de `sold` (donde caen sus piedras)
  casa_vieja: [12.1, 0, -1.6],         // junto a la esquina derecha de la casa vieja (empujarla hacia la izquierda)
  punta_dique: D(LARGO + 2.2, 0, AGUA),   // el agua justo delante de la punta del dique (salpicaduras)
  punta_arriba: D(LARGO - 1.2, 0.5),  // encima de la punta del dique
  agua_dique: D(14, 6.2, AGUA),       // agua a la derecha del dique, cerca de la orilla (salpicaduras de piedras)
  orilla: [1.5, 0, -4.3],             // la orilla, a la derecha del dique
  isla: ISLA,                         // = tiro_lejos
  nave: [24, AGUA, -66],              // = nave_lejos
  tiradores: [5.4, 0, 0.8],
  rey_casa: [3.4, 0, 1.8],            // sitio para el rey en el plano 6 (a la izquierda de los tiradores, fuera de la caída)           // los soldados que tiran de las cuerdas de la casa vieja
  ruina: [5.6, 0, -2.6],              // donde queda el escombro de la casa vieja
};

const roca = (en, tam, semilla, color = '#b8a27a', gira = 0) => ['roca', { en, tam, semilla, color, gira }];

const piezas = [
  // la tierra, el mar y la isla
  ['costa_playa', {}],
  ['mar', { en: [0, AGUA - 0.03, -600], ancho: 2400, fondo: 1210, color: '#2b86d6' }],
  ['costa_isla', { en: ISLA, gira: 22, id: 'tiro_lejos' }],
  ['barco', { en: [24, AGUA, -66], gira: 8, escala: 1.5, vela: '#8e3fb0', color2: '#b979dc', color: '#8a5530', id: 'nave_lejos' }],

  // el dique
  ['costa_dique', { en: D0, gira: GD, largo: LARGO, ancho: 8, alto: ALTO, semilla: 4, id: 'dique' }],
  ['carro', { en: [-4.6, 0, -0.4], gira: 210, carga: null }],
  roca([-4.9, 0.9, -0.25], 0.55, 11),
  roca([-4.25, 0.92, -0.6], 0.5, 12),
  roca([-4.6, 1.15, -0.4], 0.42, 13),
  roca([-0.9, 0, 0.6], 0.55, 14),
  roca([-1.5, 0, 0.1], 0.45, 15),
  roca([-1.2, 0, -0.4], 0.38, 16),
  ['saco', { en: [-2.2, 0, 0.9], alto: 0.65, gira: -20 }],
  ['costa_escombro', { en: [-3.0, 0, 3.2], ancho: 2.6, alto: 0.9, semilla: 2 }],
  ['fardo', { en: [-4.4, 0, 4.6], n: 3, semilla: 2 }],
  ['saco', { en: [1.6, 0, -0.6], tumbado: true, gira: 70 }],
  ['costa_escombro', { en: [2.2, 0, -2.4], ancho: 1.8, alto: 0.6, semilla: 5 }],

  // el pueblo viejo, a la derecha
  ['costa_casa', { en: CASA, pivote: 'izq', ancho: 4, fondo: 3.6, alto: 3.1, color: '#e8cf9f', grietas: true, semilla: 1,
    cuerdas: TIRAN.map(([x, y, z]) => [r2(x - CASA[0]), y, r2(z - CASA[2])]), id: 'casa_vieja' }],
  ['costa_escombro', { en: [5.7, 0, -2.6], ancho: 4.4, alto: 1.2, semilla: 7, id: 'casa_ruina' }],
  ['costa_casa', { en: [14.4, 0, -2.6], ancho: 4.6, pisos: 2, color: '#f1e2c2', toldo: '#2a9d8f', gira: -6, semilla: 2 }],
  ['costa_casa', { en: [19.6, 0, -1.4], ancho: 4, color: '#dcae78', toldo: '#e9b949', gira: -12, semilla: 3 }],
  ['costa_casa', { en: [24.6, 0, -2.6], ancho: 5, pisos: 2, color: '#ecd3a6', gira: -18, semilla: 4 }],
  ['costa_casa', { en: [16.6, 0, 4.2], ancho: 4.4, color: '#e8c38f', toldo: '#3d7fd9', gira: -20, semilla: 5 }],
  ['costa_casa', { en: [22.4, 0, 6.4], ancho: 4, pisos: 2, color: '#f3e6c9', gira: -25, semilla: 6 }],
  ['costa_escombro', { en: [11.0, 0, 1.6], ancho: 2.6, alto: 0.8, semilla: 4 }],
  ['jarra', { en: [10.2, 0, -0.4], tipo: 'anfora' }],
  ['jarra', { en: [10.7, 0, -0.2], tipo: 'anfora', gira: 40 }],
  ['jarra', { en: [15.6, 0, -0.2], tipo: 'anfora' }],
  ['barril', { en: [13.0, 0, -0.1], alto: 0.8, radio: 0.32 }],
  ['caja', { en: [18.0, 0, 0.9], tam: 0.7, gira: 15 }],
  roca([8.2, 0, 4.0], 0.6, 31),
  roca([8.8, 0, 4.5], 0.45, 32),
  ['saco', { en: [9.6, 0, 4.4], tumbado: true, gira: -30 }],
  ['cubo', { en: [10.4, 0, 4.0], agua: null }],

  // el campamento, a la izquierda
  ['tienda', { en: [-22, 0, 3], color: '#f3e8cf', color2: '#c98f4a' }],
  ['tienda', { en: [-26.5, 0, -0.5], radio: 1.9, color: '#f3e8cf', color2: '#3d7fd9' }],
  ['hoguera', { en: [-24, 0, 6.5], luz: false }],
  ['armero', { en: [-18.6, 0, 5.4], gira: -10 }],
  ['estandarte', { en: [3.2, 0, -3.6], mastil: true, color: '#a3262a', color2: '#f2c230', emblema: 'sol', ancho: 1.0, alto: 1.8 }],
  ['barca', { en: [-17.5, 0.22, -4.9], gira: 35, franja: '#2a9d8f' }],

  // palmeras, rocas de la orilla y matas
  ['arbol', { en: [-14, 0, 4.5], tipo: 'palmera', alto: 7, semilla: 2 }],
  ['arbol', { en: [-20.5, 0, -3.6], tipo: 'palmera', alto: 8.5, semilla: 5 }],
  ['arbol', { en: [5.6, 0, -5.2], tipo: 'palmera', alto: 7.5, semilla: 3 }],
  ['arbol', { en: [6.6, 0, 3.8], tipo: 'palmera', alto: 6.5, semilla: 7 }],
  ['arbol', { en: [27.5, 0, 1.5], tipo: 'palmera', alto: 8, semilla: 9 }],
  ['arbol', { en: [3.6, 0, 7.5], tipo: 'palmera', alto: 7, semilla: 4 }],
  ['arbol', { en: [-5.4, 0, -3.0], tipo: 'palmera', alto: 6.5, semilla: 6 }],
  roca([3.0, -0.1, -5.3], 1.1, 21, '#a99a8a'),
  roca([5.6, -0.25, -8.6], 1.7, 22, '#a99a8a'),
  roca([-1.5, -0.3, -12.5], 1.6, 23, '#a99a8a'),
  roca([30, -0.4, -14], 2.6, 24, '#a99a8a'),
  ['hierba', { dispersa: { n: 22, zona: [-30, 2, 30, 14], semilla: 8, libre: [[0, 3, 3], [-22, 2, 4], [-4, 3, 3]], separa: 2.5, escala: [0.8, 1.4] }, color: '#9fb54a', alto: 0.6 }],
];

export default {
  luz: { base: 'dia', sol: { az: 62, el: 30 }, niebla: { cerca: 80, lejos: 700 } },
  cielo: { nubes: 9 },
  suelo: false,
  marcas,
  piezas,
  multitudes: {
    obreros: {
      tipo: 'fila', en: D(5, 2.2), hasta: D(LARGO - 3, 2.2), n: 14, mira: 'izq', accion: 'marcha', variantes: 4, semilla: 5, desorden: 0.5,
      base: { cuerpo: 'tubo', ropa: { color: '#c98f4a', patron: 'peto', color2: '#8a5a33', cinturon: '#5b3a29' }, sombrero: 'casco',
        variantes: { colores: ['#c98f4a', '#b98040', '#d39a55'], sombreros: ['casco'] } },
      estado: { objeto: 'cubo', colorObjeto: '#9a8a70', pose: 'abajo', expresion: 'serio' },   // el `saco` del motor lleva un $
    },
    tiradores: {
      tipo: 'fila', en: [TIRAN[0][0] - 0.35, 0, TIRAN[0][2]], hasta: [TIRAN[2][0] - 0.35, 0, TIRAN[2][2]], n: 3, mira: 'der', accion: 'quieto', variantes: 3, semilla: 9,
      base: { cuerpo: 'tubo', ropa: { color: '#c98f4a', patron: 'peto', color2: '#8a5a33', cinturon: '#5b3a29' }, sombrero: 'casco' },
      estado: { pose: 'empujar', expresion: 'dolor' },
    },
  },
  montar(plato) {
    const ruina = plato.piezas.casa_ruina;
    if (ruina) ruina.visible = false;
  },
  banco: {
    figurantes: [marcas.rey, marcas.sold],
    camaras: [
      { a: 'figurante1', plano: 'americano', lado: 20, altura: 6, desplaza: [0.26, 0] },        // plano 1
      { pos: [6, 30, 24], mira: [-26, 0, -56], focal: 28 },                                      // plano 2
      { a: 'figurante1', plano: 'medio', lado: -12 },                                            // plano 5
      { a: 'casa_vieja', plano: 'conjunto', alto: 11, lado: 15, altura: 8, desplaza: [0.18, 0] },                                          // plano 6
    ],
  },
};
