// El Campo de Marte de París, bajo la Torre Eiffel, 1925.
// La torre (id `torre`, 72 m) se planta con el centro en z = −45: sus patas de delante caen en x = ±14,4, z = −30,6.
// El camino de arena va desde la cámara (z ≈ 12) hasta el pie de la torre; el cartel «SE VENDE» (id `cartel`) está entre
// las patas de delante, en z = −31. Luz: `dia` (planos 1–3, 7) y `amanecer` (23, 24).
import '../piezas/torre-eiffel.js';

const TZ = -45, ALTO = 72;

// Cámaras de los planos reales (también van a `banco.camaras`).
const CAMARAS = [
  // 1) contrapicado bajo delante del trato: los dos arriba de la franja de subtítulos, la torre entera detrás
  { pos: [0, 0.4, 5.0], mira: [0, 18.6, -40], focal: 18 },
  // 2) medio de los dos (conde y chatarrero)
  { pos: [0, 1.35, 5.4], mira: [0, 1.4, 2], focal: 28 },
  // 3a) general de la torre (de abajo arriba): la torre entera y la pata con el obrero
  { pos: [-4, 1.6, 4], mira: [-5, 24, -40], focal: 18 },
  // 3b) ráfaga a la pata con el obrero: la pata enorme a su lado
  { pos: [-9.0, 0.5, -22.5], mira: [-12.6, 2.1, -29.0], focal: 18 },
  // 7) gran general contrapicado de la torre con el cartel y el grupo diminuto
  { pos: [1.5, 0.6, -11], mira: [0, 16, -45], focal: 16 },
  // 23) entero del conde por el camino, la torre detrás
  { pos: [0.3, 0.5, -5.6], mira: [0, 20, -45], focal: 18 },
  // 24) americano del conde junto al cartel, con la cola detrás
  { pos: [2.6, 1.4, -21.8], mira: [0.9, 2.3, -30.5], focal: 26 },
];

// Figurantes para el banco con los colores del reparto (para ver el contraste con el fondo).
const REPARTO = {
  conde: { ropa: { color: '#7b2fbe', patron: 'traje' }, sombrero: 'chistera', bigote: 'fino' },
  chatarrero: { ropa: { color: '#e0782a', patron: 'peto' }, sombrero: 'boina', bigote: 'grande' },
  obrero: { ropa: { color: '#f2f0ea', patron: 'peto' }, sombrero: 'casco_obra' },
  colega1: { ropa: { color: '#1aa39a' }, sombrero: 'gorra' },
  colega2: { ropa: { color: '#c0392b' }, sombrero: 'sombrero' },
  colega3: { ropa: { color: '#6b7a99' }, sombrero: 'gorro', barba: 'corta' },
};
const ACTORES = [
  { conde: { en: 'conde', mira: 'der', pose: 'ofrecer', objeto: 'pergamino', expresion: 'pillo' }, chatarrero: { en: 'chatarrero', mira: 'izq', pose: 'frotar', expresion: 'codicia' } },
  { conde: { en: 'conde', mira: 'der', expresion: 'codicia' }, chatarrero: { en: 'chatarrero', mira: 'izq', objeto: 'billete', expresion: 'guino' } },
  { obrero: { en: 'pata', mira: 'izq', objeto: 'cubo', expresion: 'aburrido' } },
  { obrero: { en: 'pata', mira: 'izq', objeto: 'cubo', expresion: 'nervioso' } },
  { colega1: { en: [-1.1, 0, -27.4], mira: 'der', expresion: 'codicia', cara: [0, 0.8] }, colega2: { en: [0, 0, -27.8], mira: 'izq', expresion: 'codicia', cara: [0, 0.8] }, colega3: { en: [1.1, 0, -27.3], mira: 'izq', expresion: 'codicia', cara: [0, 0.8] }, chatarrero: { en: [2.1, 0, -27.1], mira: 'izq', expresion: 'codicia' } },
  { conde: { en: 'camino', mira: 'der', objeto: 'maletin', expresion: 'pillo' } },
  { conde: { en: 'conde_cartel', mira: 'der', pose: 'senalar', expresion: 'guino' } },
];

export default {
  luz: { base: 'dia', sol: { az: 58, el: 34 } },
  cielo: { nubes: 9 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 46, base: -6, color: '#b9a9c9', semilla: 3 },
    { tipo: 'ciudad', distancia: 190, alto: 26, base: -4, color: '#d8b48c', semilla: 8 },
    { tipo: 'bosque', distancia: 120, alto: 11, base: -2, color: '#4f9a52' },
  ],
  marcas: {
    conde: [-0.8, 0, 2],
    chatarrero: [0.8, 0, 2],
    pata: [-11.2, 0, -27.0],            // el obrero, a la derecha de la pata delantera izquierda (su cubo a su lado)
    colegas: [0, 0, -27.6],             // el grupo de tres, al pie del cartel
    cola: [2.6, 0, -28.6],              // primero de la fila de chatarreros (la fila se aleja hasta [6.4, 0, -34.4])
    conde_cartel: [-0.4, 0, -28.0],     // el conde junto al cartel (plano 24)
    camino: [0, 0, -9],                 // donde arranca el conde en el 23
    camino_fin: [0, 0, 0.5],            // hasta donde llega andando hacia cámara
    cartel: [0, 0, -31],
  },
  piezas: [
    // --- lo grande, al fondo
    ['torre-eiffel', { en: [0, 0, TZ], alto: ALTO, id: 'torre' }],
    ['cartel', { en: [0, 0, -31], tipo: 'dos_postes', texto: 'SE VENDE\n7.000 t', ancho: 6.2, altoCartel: 3.0, alto: 6.6, fondo: '#d22f2f', colorTexto: '#fff3c4', id: 'cartel' }],
    ['cubo', { en: [-12.25, 0.01, -26.6], color: '#9aa4b2', agua: '#b0603a', id: 'cubo' }],
    ['escalera_mano', { en: [-13.0, 0, -28.6], alto: 3.6, inclina: 12, gira: 20 }],
    ['cubo', { en: [-13.6, 0.01, -26.9], alto: 0.3, agua: '#b0603a' }],
    // primer término de la pata: matas, flores y botes de pintura
    ['hierba', { en: [-8.7, 0, -23.7], ancho: 0.9, alto: 0.55, semilla: 8 }],
    ['flores', { en: [-9.3, 0, -25.2], ancho: 1.2, colores: ['#ff5d73', '#ffd23f', '#ffffff'], semilla: 12 }],
    ['arbusto', { en: [-15.0, 0, -24.6], alto: 0.9, flores: '#ffd23f', semilla: 6 }],
    ['caja', { en: [-9.9, 0, -26.6], tam: 0.6, tipo: 'madera', gira: 15 }],
    ['cubo', { en: [-9.9, 0.6, -26.6], alto: 0.28, color: '#c9ced8', agua: '#b0603a' }],
    // el camino de arena hacia la torre y la explanada de arena bajo ella
    ['camino', { en: [0, 0, -9], largo: 44, ancho: 5.2, textura: 'tierra', color: '#e9cf95' }],
    ['camino', { en: [0, 0.003, -38], largo: 22, ancho: 34, textura: 'tierra', color: '#e6c88c' }],
    // bordes del camino: setos bajos y vallitas de aros
    ['valla', { fila: { desde: [-3.1, 0, 10], hasta: [-3.1, 0, -26], n: 5 }, gira: 90, largo: 6.5, alto: 0.45, tipo: 'metal', color: '#2f5d3a' }],
    ['valla', { fila: { desde: [3.1, 0, 10], hasta: [3.1, 0, -26], n: 5 }, gira: 90, largo: 6.5, alto: 0.45, tipo: 'metal', color: '#2f5d3a' }],
    ['arbusto', { fila: { desde: [-6.5, 0, 6], hasta: [-6.5, 0, -24], n: 7 }, alto: 1.0, color: '#3f9a3e', semilla: 2 }],
    ['arbusto', { fila: { desde: [6.5, 0, 6], hasta: [6.5, 0, -24], n: 7 }, alto: 1.0, color: '#3f9a3e', semilla: 5 }],
    ['flores', { fila: { desde: [-4.2, 0, 8], hasta: [-4.2, 0, -22], n: 6 }, ancho: 1.4, colores: ['#ff5d73', '#ffd23f', '#ffffff', '#ff8a3d'], semilla: 3 }],
    ['flores', { fila: { desde: [4.2, 0, 8], hasta: [4.2, 0, -22], n: 6 }, ancho: 1.4, colores: ['#ff5d73', '#ffd23f', '#ffffff', '#ff8a3d'], semilla: 7 }],
    // farolas a los dos lados del camino (de día apagadas en la práctica; al amanecer dan su charco)
    ['farola', { fila: { desde: [-3.6, 0, 4], hasta: [-3.6, 0, -22], n: 3 }, gira: 180, alto: 4.4, color: '#24303a', brazo: 0.9, luz: false }],
    ['farola', { fila: { desde: [3.6, 0, 4], hasta: [3.6, 0, -22], n: 3 }, alto: 4.4, color: '#24303a', brazo: 0.9, luz: false }],
    ['farola', { en: [-3.6, 0, -9], gira: 180, alto: 4.4, color: '#24303a', brazo: 0.9, fuerza: 2.2, alcance: 10 }],
    ['farola', { en: [3.6, 0, -9], alto: 4.4, color: '#24303a', brazo: 0.9, fuerza: 2.2, alcance: 10 }],
    // bancos mirando al camino
    ['banco_calle', { en: [-4.6, 0, -3], gira: 90, color: '#3f7f4f', metal: '#24303a' }],
    ['banco_calle', { en: [4.6, 0, -3], gira: -90, color: '#3f7f4f', metal: '#24303a' }],
    ['banco_calle', { en: [-4.6, 0, -16], gira: 90, color: '#3f7f4f', metal: '#24303a' }],
    ['banco_calle', { en: [4.6, 0, -16], gira: -90, color: '#3f7f4f', metal: '#24303a' }],
    // árboles: hileras a los lados y masa suelta detrás
    ['arbol', { fila: { desde: [-10, 0, 10], hasta: [-10, 0, -16], n: 5 }, alto: 8, color: '#3f9a3e', semilla: 4 }],
    ['arbol', { fila: { desde: [10, 0, 10], hasta: [10, 0, -16], n: 5 }, alto: 8, color: '#48a23c', semilla: 9 }],
    ['arbol', { dispersa: { n: 22, zona: [-60, -70, -18, 14], semilla: 11, escala: [1.1, 1.7], separa: 6, libre: [[-14, -31, 7]] }, color: '#3a8f40' }],
    ['arbol', { dispersa: { n: 22, zona: [18, -70, 60, 14], semilla: 12, escala: [1.1, 1.7], separa: 6, libre: [[14, -31, 7]] }, color: '#4c9e3a' }],
    // la ciudad cerca: fachadas de piedra a los lados del Campo de Marte
    ['edificio', { en: [-58, 0, -95], ancho: 30, fondo: 14, pisos: 6, color: '#ead8b4', ventana: '#6f9fd8', semilla: 2, gira: 20 }],
    ['edificio', { en: [58, 0, -95], ancho: 30, fondo: 14, pisos: 6, color: '#e6cfa6', ventana: '#6f9fd8', semilla: 5, gira: -20 }],
    ['edificio', { en: [-46, 0, -130], ancho: 26, fondo: 14, pisos: 7, color: '#f0dfc0', ventana: '#6f9fd8', semilla: 7 }],
    ['edificio', { en: [44, 0, -128], ancho: 26, fondo: 14, pisos: 7, color: '#e9d3ae', ventana: '#6f9fd8', semilla: 9 }],
    // un quiosco de prensa y una fuente/cosas medianas en la explanada
    ['kiosco', { en: [8.4, 0, -20], gira: -30, color: '#2a7f5f', toldo: '#e2b53a', texto: 'JOURNAUX' }],
    ['banderines', { en: [-10.3, 7.5, -34.6], largo: 20.6, n: 25, caida: 1.4 }],
    ['estandarte', { en: [-7.0, 0, -31.5], mastil: true, color: '#2456c8', color2: '#ffffff', emblema: 'estrella' }],
    ['estandarte', { en: [7.0, 0, -31.5], mastil: true, color: '#c62d2d', color2: '#ffffff', emblema: 'estrella' }],
    ['caja', { en: [12.0, 0, -27.5], tam: 0.9, tipo: 'madera' }],
    ['caja', { en: [12.9, 0, -28.1], tam: 0.7, tipo: 'madera', gira: 25 }],
    ['saco', { en: [11.4, 0, -28.4], alto: 0.7 }],
    // primer término: matas de hierba y flores junto a la cámara
    ['hierba', { en: [-2.9, 0, 6.4], ancho: 1.0, alto: 0.6, semilla: 2 }],
    ['hierba', { en: [3.0, 0, 6.8], ancho: 1.1, alto: 0.6, semilla: 5 }],
    ['flores', { en: [-4.6, 0, 9.5], ancho: 1.6, colores: ['#ff5d73', '#ffd23f', '#ffffff'], semilla: 9 }],
    ['flores', { en: [4.4, 0, 9.0], ancho: 1.6, colores: ['#ff8a3d', '#ffd23f', '#ffffff'], semilla: 10 }],
  ],
  multitudes: {
    cola: {
      tipo: 'fila', en: [2.6, 0, -28.6], hasta: [6.4, 0, -34.4], n: 7, mira: 'mezcla', accion: 'quieto', variantes: 7, semilla: 6,
      base: {
        ropa: { color: '#8a6a4a', cinturon: '#4a3020' }, sombrero: 'gorra', bigote: 'grande',
        variantes: { sombreros: ['gorra', 'boina', 'gorra', 'boina'], colores: ['#2f8f4a', '#c0392b', '#2a6fb8', '#d9a21b', '#1aa39a', '#8b5a2b', '#e0782a', '#5f7d3a'], pelos: ['corto', 'calvo', 'rizado'] },
      },
      estado: { expresion: 'codicia', pose: 'frotar' },
    },
  },
  banco: {
    centro: [0, 0, 2],
    amplitud: 60,
    figurantes: [[-0.8, 0, 2], [0.8, 0, 2]],
    camaras: CAMARAS,
    corto: {
      reparto: REPARTO,
      planos: CAMARAS.map((c, i) => ({ plato: 'banco', de: i, camara: { ...c, empuje: 0 }, actores: ACTORES[i], desenfoque: 0, radioSombra: 60 })),
    },
  },
};
