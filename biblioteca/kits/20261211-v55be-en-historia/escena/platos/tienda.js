// La tienda del zar: cuartel aliado, Moravia, 1805. Interior lujoso de pabellón: paredes rojo oscuro, trono con dosel a la
// izquierda del fondo, mesa de mapas a la derecha y la puerta por donde sale y vuelve el príncipe, en la pared izquierda.
import reparto from '../reparto.js';
import '../piezas/tienda-mapa.js';
import '../piezas/tienda-festones.js';
import '../piezas/tienda-dosel.js';
import '../piezas/tienda-extension.js';

const ORO = '#e8b830';
const MADERA = '#7a4526';

// Cámaras de los planos reales (P06, P07, P08, P24 y una de comprobación de la puerta). El banco las fotografía con el
// reparto de la historia en sus marcas; las dos últimas de P24 llevan su luz fría.
const FRIA = { base: 'interior_frio', sol: { color: [0.4, 0.55, 1.0], fuerza: 1.1 }, ambiente: { cielo: [0.35, 0.5, 1.2], suelo: [0.28, 0.32, 0.8] }, puntuales: 0.3, grado: { exposicion: 1.2 } };
const CAMARAS = [
  { a: ['zar', 'principe'], plano: 'conjunto' },                                       // P06
  { a: 'principe', plano: 'primer', lado: -10 },                                       // P07
  { a: ['general1', 'general2', 'general3'], plano: 'americano', lado: 8 },            // P08
  { a: 'principe', plano: 'primer', lado: -8, luz: FRIA },                  // P24 (primer)
  { a: ['principe', 'zar'], plano: 'medio', luz: FRIA, desplaza: [0, 0] },                    // P24 (medio con el zar)
  { pos: [-1.2, 1.3, 3.2], mira: [-4.4, 1.0, 0], focal: 28 },                          // la puerta
];
const ACTORES = {
  zar: { en: 'zar', pose: 'cruzados', expresion: 'orgulloso' },
  principe: { en: 'principe', pose: 'senalar', expresion: 'risa', mira: 'der' },
  general1: { en: 'general1', pose: 'celebrar', expresion: 'risa', objeto: 'taza' },
  general2: { en: 'general2', pose: 'celebrar', expresion: 'risa', objeto: 'taza' },
  general3: { en: 'general3', pose: 'celebrar', expresion: 'risa', objeto: 'taza', mira: 'izq' },
};
const BANCO = {
  centro: [0, 0, -0.5],
  amplitud: 9,
  figurantes: [[-2.2, 1.05, -2.5], [0, 0, 1.6]],
  camaras: CAMARAS.map(({ luz, ...c }) => c),
  corto: { reparto, planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, luz: c.luz, camara: { ...c, luz: undefined, empuje: 0 }, actores: ACTORES, desenfoque: 0 })) },
};

export default {
  luz: 'interior_calido',
  cielo: { nubes: 0 },
  sala: {
    ancho: 9, fondo: 7, alto: 3.6,
    pared: { tipo: 'tela', color: '#9b2233' },
    suelo: { tipo: 'tablones', color: '#a8693a' },
    zocalo: '#4a2a1c', zocaloAlto: 0.85,
    huecos: [{ pared: 'izq', x: 0, y: 0, ancho: 1.1, alto: 2.2 }],
  },
  marcas: {
    zar: [-2.2, 1.05, -2.5],
    puerta: [-3.8, 0, 0],
    principe: [0, 0, 1.6],
    general1: [1.6, 0, 0.4],
    general2: [2.6, 0, 0.8],
    general3: [3.4, 0, 0.2],
    mesa: [2, 0, -0.5],
  },
  piezas: [
    // --- techo de pabellón y suelo que siguen hacia la cámara (no hay pared de frente) ---
    ['tienda_techo', { en: [0, 0, 0] }],
    ['tienda_suelo', { en: [0, 0, 0] }],

    // --- suelo: dos alfombras ---
    ['alfombra', { en: [-1.2, 0, 2.3], ancho: 3.6, largo: 7.6, color: '#b01e32', borde: ORO, motivo: '#6e1020' }],
    ['alfombra', { en: [2.3, 0.012, 0.3], ancho: 3.8, largo: 3.2, color: '#1f3a8a', borde: ORO, motivo: '#12255e' }],

    // --- el trono, al fondo a la izquierda ---
    ['trono', { en: [-2.2, 0, -2.5], id: 'trono' }],
    ['tienda_dosel', { en: [-2.2, 0, -3.46] }],
    ['candelabro', { en: [-3.95, 0, -1.9], luz: true, fuerza: 1.3, alcance: 4.5 }],
    ['candelabro', { en: [-0.45, 0, -1.9], luz: true, fuerza: 1.3, alcance: 4.5 }],

    // --- pared del fondo (z = -3.5): tapiz, estandarte ruso, retrato ---
    ['tapiz', { en: [0.55, 3.2, -3.49], ancho: 1.5, alto: 2.4, color: '#1f3a8a', color2: ORO, emblema: 'sol' }],
    ['estandarte', { en: [2.25, 3.3, -3.49], ancho: 1.2, alto: 2.4, color: '#f0c21c', color2: '#1a1418', emblema: 'corona' }],
    ['cuadro', { en: [3.75, 1.8, -3.49], ancho: 0.9, alto: 1.2, tipo: 'retrato', marco: ORO }],
    ['cofre', { en: [3.4, 0, -3.1], id: 'cofre' }],

    // --- friso de tela festoneada en lo alto de las tres paredes ---
    ['tienda_feston', { en: [0, 3.6, -3.49], largo: 9 }],
    ['tienda_feston', { en: [-4.49, 3.6, 0], largo: 7, gira: 90 }],
    ['tienda_feston', { en: [4.49, 3.6, 0], largo: 7, gira: -90 }],

    // --- pared izquierda (x = -4.5): puerta abierta hacia fuera, tapiz, estandarte, espejo ---
    ['tienda_afuera', { en: [-6.0, 0, 0] }],
    ['puerta_interior', { en: [-4.5, 0, 0], gira: 90, abierta: -100, ancho: 1.1, alto: 2.2, color: '#6e3f20', marco: ORO, id: 'puerta' }],
    ['tapiz', { en: [-4.49, 3.2, -2.0], gira: 90, ancho: 1.5, alto: 2.4, color: '#12255e', color2: ORO, emblema: 'corona' }],
    ['estandarte', { en: [-4.49, 3.3, 2.4], gira: 90, ancho: 1.2, alto: 2.4, color: '#f3f1ea', color2: '#b8322a', emblema: 'estrella' }],
    ['espejo', { en: [-4.49, 1.7, 1.0], gira: 90, ancho: 0.7, alto: 1.1 }],
    ['jarron', { en: [-4.0, 0, 1.2], alto: 0.9, color: '#2347a6', franja: ORO, flores: false }],
    ['jarron', { en: [-4.0, 0, -0.9], alto: 0.7, color: '#c24a2a', franja: ORO, flores: false }],

    // --- pared derecha (x = 4.5): estandarte, mapa colgado, armero, brasero ---
    ['estandarte', { en: [4.49, 3.3, -1.5], gira: -90, ancho: 1.2, alto: 2.4, color: '#f0c21c', color2: '#1a1418', emblema: 'corona' }],
    ['cuadro', { en: [4.49, 1.8, 1.4], gira: -90, ancho: 1.3, alto: 0.95, tipo: 'mapa', marco: ORO }],
    ['armero', { en: [4.3, 0, 0.0], gira: -90 }],
    ['brasero', { en: [3.9, 0, -2.5], luz: true, fuerza: 1.6, alcance: 5 }],
    ['banco_madera', { en: [4.15, 0, 2.5], gira: -90, color: '#6e3f20' }],

    // --- la mesa de reuniones con su mapa, copas y lámpara ---
    ['mesa_reuniones', { en: [2, 0, -0.5], id: 'mesa', color: MADERA, pata: '#3b2314' }],
    ['tienda_mapa', { en: [2, 0.752, -0.5], id: 'mapa' }],
    ['jarra', { en: [0.95, 0.752, -0.35], tipo: 'copa', id: 'copa1' }],
    ['jarra', { en: [0.95, 0.752, -0.72], tipo: 'copa', id: 'copa2' }],
    ['jarra', { en: [3.05, 0.752, -0.3], tipo: 'copa', id: 'copa3' }],
    ['jarra', { en: [3.05, 0.752, -0.72], tipo: 'copa', id: 'copa4' }],
    ['candelabro', { en: [2.0, 0.752, -1.0], palmatoria: true, luz: true, fuerza: 0.9, alcance: 3 }],
    ['lampara', { tipo: 'techo', en: [2, 3.6, -0.5], alto: 0.9, color: '#b8861c', luz: true, fuerza: 1.3, alcance: 6 }],
    ['silla', { en: [1.2, 0, -1.6], cojin: '#a02640', color: '#5a3320' }],
    ['silla', { en: [2.9, 0, -1.6], cojin: '#a02640', color: '#5a3320' }],

    // --- primer término ---
    ['jarron', { en: [-3.6, 0, 3.0], alto: 1.2, color: '#2347a6', franja: ORO, flores: false }],
    ['cofre', { en: [-3.7, 0, 2.2], gira: 70, color: '#6e3f20' }],
  ],
  banco: BANCO,
};
