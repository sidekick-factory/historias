// Plató «dique» · la punta del camino de piedras en mar abierto, a tiro de las murallas de Tiro.
// El mar está en y = 0; la superficie del dique en y = 1 (los personajes del dique van a y = 1).
// La punta del dique es el borde z = 0 (14 m de ancho, x de −7 a 7); el dique vuelve hacia la cámara (+Z) hasta z = 70.
// Las murallas de Tiro salen del agua en z = −30 (fachada en z ≈ −29).
// Ocultas en reposo (las enseña el plano que las use): torre_a, torre_b, brulote, ensanche.
import '../piezas/barca.js';
import '../piezas/dique-camino.js';
import '../piezas/dique-torre.js';
import '../piezas/dique-brulote.js';
import '../piezas/dique-ensanche.js';
import '../piezas/dique-acopio.js';

const Y = 1;                                  // superficie del dique
const PIEDRA_TIRO = '#e3c48d', PIEDRA = '#b8a27a', PURPURA = '#8e3fb0';
const ZM = -30;                               // eje de la muralla de Tiro
const BRULOTE_INI = [29, 0, -17], BRULOTE_FIN = [11.5, 0, -3.7];

const marcas = {
  rey: [0, Y, 12.5],            // en el dique, delante de las torres
  sold: [5, Y, 1.2],            // en el borde de la punta, esquina derecha, junto al agua
  punta: [0, Y, 0.6],           // borde de la punta (centro)
  barca_a: [8.1, 0.15, -9],     // de pie en la barca (tirio1, a la izquierda)
  barca_b: [10.2, 0.15, -9],    // de pie en la barca (tirio2, a la derecha)
  torres: [0, Y, 6],            // entre las dos torres
  agua_izq: [-12.2, 0, 9],      // agua a la izquierda (salpicaduras del ensanche)
  agua_der: [12.2, 0, 9],       // agua a la derecha
  choque: [7.4, Y, -0.6],       // esquina derecha de la punta, donde embiste el brulote
  brulote_fin: BRULOTE_FIN,     // dónde queda el centro del brulote al chocar (sale de BRULOTE_INI = su reposo)
  obreros: [-3.8, Y, 17],       // centro de la multitud de obreros
  muralla: [0, 0, ZM + 1],      // pie de la muralla de Tiro frente a la punta
};

const piezas = [
  // el mar y el camino
  ['mar', { en: [0, 0, 0], ancho: 600, fondo: 600, color: '#2b86d6' }],
  ['dique_camino', { en: [0, Y, 0], largo: 12, punta: true, semilla: 3, id: 'dique_punta' }],
  ['dique_camino', { en: [0, Y, 12], largo: 60, punta: false, semilla: 3 }],
  ['dique_ensanche', { en: [0, Y, 0], largo: 34, id: 'ensanche' }],

  // Tiro: murallas de arenisca que salen del agua, torres con banderas púrpura, casas y templo detrás
  ['muralla', { fila: { desde: [-48, 0, ZM], hasta: [48, 0, ZM], n: 9 }, largo: 12, alto: 10, grosor: 2, color: PIEDRA_TIRO, escudo: PURPURA }],
  ['torre', { en: [-36, 0, ZM + 0.5], radio: 3, alto: 14, color: PIEDRA_TIRO, conTejado: false, bandera: PURPURA }],
  ['torre', { en: [-18, 0, ZM + 0.5], radio: 2.6, alto: 13, color: PIEDRA_TIRO, cuadrada: true, conTejado: false, bandera: PURPURA }],
  ['torre', { en: [0, 0, ZM + 0.5], radio: 3.2, alto: 15, color: PIEDRA_TIRO, conTejado: false, bandera: PURPURA }],
  ['torre', { en: [18, 0, ZM + 0.5], radio: 2.6, alto: 13, color: PIEDRA_TIRO, cuadrada: true, conTejado: false, bandera: PURPURA }],
  ['torre', { en: [36, 0, ZM + 0.5], radio: 3, alto: 14, color: PIEDRA_TIRO, conTejado: false, bandera: PURPURA }],
  ['estandarte', { fila: { desde: [-27, 8.8, ZM + 1.02], hasta: [27, 8.8, ZM + 1.02], n: 4 }, ancho: 1.6, alto: 3.4, color: PURPURA, color2: '#f2c230', emblema: 'estrella' }],
  ['antorcha', { en: [-9, 6.2, ZM + 1.02], fuerza: 2.4, alcance: 9 }],
  ['antorcha', { en: [9, 6.2, ZM + 1.02], fuerza: 2.4, alcance: 9 }],
  ['antorcha', { en: [-27, 6.2, ZM + 1.02], fuerza: 2, alcance: 8 }],
  ['antorcha', { en: [27, 6.2, ZM + 1.02], fuerza: 2, alcance: 8 }],
  ['roca', { fila: { desde: [-50, -0.45, ZM + 1.6], hasta: [50, -0.45, ZM + 1.6], n: 46 }, tam: 2.3, color: '#c4a878', semilla: 8 }],
  ['roca', { fila: { desde: [-47, -0.6, ZM + 3], hasta: [47, -0.6, ZM + 3], n: 18 }, tam: 2, color: '#b39868', semilla: 13 }],
  ['casa', { en: [-30, 0, ZM - 9], ancho: 8, pisos: 4, color: '#f4e6c8', madera: '#9a6535', tejado: '#c9583f', semilla: 2 }],
  ['casa', { en: [-14, 0, ZM - 7], ancho: 7, pisos: 4, color: '#efd9b0', madera: '#9a6535', tejado: '#d46a3a', semilla: 3 }],
  ['casa', { en: [-5, 0, ZM - 13], ancho: 6, pisos: 5, color: '#f7ecd4', madera: '#9a6535', tejado: '#c9583f', semilla: 4 }],
  ['templo', { en: [10, 0, ZM - 16], ancho: 11, fondo: 12, alto: 9, color: '#f3ecdf', tejado: '#c8573a' }],
  ['casa', { en: [24, 0, ZM - 8], ancho: 8, pisos: 4, color: '#f4e6c8', madera: '#9a6535', tejado: '#d46a3a', semilla: 5 }],
  ['casa', { en: [38, 0, ZM - 10], ancho: 7, pisos: 5, color: '#efd9b0', madera: '#9a6535', tejado: '#c9583f', semilla: 6 }],

  // las torres de asedio (ocultas en reposo)
  ['dique_torre_asedio', { en: [-3.6, Y, 6], ancho: 5.2, alto: 16, semilla: 1, id: 'torre_a' }],
  ['dique_torre_asedio', { en: [3.6, Y, 6], ancho: 5.2, alto: 16, semilla: 2, piel: '#9c5e33', id: 'torre_b' }],

  // en el agua: la barca tiria, el brulote (oculto), rocas recién echadas, un tronco
  ['barca', { en: [9.15, 0, -9], gira: 180, id: 'barca' }],
  ['dique_brulote', { en: BRULOTE_INI, gira: -143, id: 'brulote' }],
  ['roca', { en: [-3.2, -0.55, -2.7], tam: 1.7, color: PIEDRA, semilla: 21 }],
  ['roca', { en: [2.8, -0.6, -2.9], tam: 1.5, color: PIEDRA, semilla: 22 }],
  ['roca', { en: [-9.6, -0.4, -3.4], tam: 1.6, color: PIEDRA, semilla: 23 }],
  ['tronco', { en: [-13, -0.15, -6], gira: 25, largo: 3 }],
  ['tronco', { en: [12.6, -0.15, -12.8], gira: -30, largo: 2.6 }],
  ['roca', { en: [6.3, -0.5, -5.6], tam: 1.3, color: PIEDRA, semilla: 24 }],

  // la punta: piedras para echar, cestos (todo por delante de las torres: z < 2,8)
  ['roca', { en: [-5.2, Y, 1.7], tam: 1.3, color: PIEDRA, semilla: 31 }],
  ['roca', { en: [-2.6, Y, 2.1], tam: 0.8, color: PIEDRA, semilla: 32 }],
  ['roca', { en: [2.2, Y, 1.9], tam: 1.0, color: PIEDRA, semilla: 33 }],
  ['roca', { en: [6.2, Y, 2.3], tam: 0.7, color: PIEDRA, semilla: 34 }],
  ['dique_cesto', { en: [-0.9, Y, 1.7], semilla: 1 }],
  ['dique_cesto', { en: [3.5, Y, 2.4], semilla: 2 }],
  ['dique_cesto', { en: [-6.1, Y, 2.6], semilla: 3 }],

  // el tajo, por detrás del rey
  ['brasero', { en: [-6.2, Y, 10.6], fuerza: 2.2, alcance: 8 }],
  ['brasero', { en: [6.2, Y, 10.6], fuerza: 2.2, alcance: 8 }],
  ['dique_vigas', { en: [5, Y, 13.5], gira: 90, largo: 5 }],
  ['saco', { en: [1.6, Y, 23.2], color: '#c9ab78' }],
  ['saco', { en: [2.4, Y, 23.9], color: '#d2b38a', tumbado: true }],
  ['fardo', { en: [-1.4, Y, 22], n: 4, semilla: 2 }],
  ['carro', { en: [4.2, Y, 20], gira: 90, carga: null }],
  ['roca', { en: [4.2, Y + 0.75, 19.4], tam: 0.6, color: PIEDRA, semilla: 41 }],
  ['roca', { en: [4.2, Y + 0.75, 20.5], tam: 0.55, color: PIEDRA, semilla: 42 }],
  ['barril', { en: [6.1, Y, 23.4] }],
  ['barril', { en: [5.3, Y, 24.1], alto: 0.9 }],
  ['dique_cesto', { en: [-0.6, Y, 19], semilla: 4 }],
  ['dique_cesto', { en: [1.2, Y, 24.5], semilla: 5 }],
  ['estandarte', { en: [6.3, Y, 17.5], mastil: true, color: '#8f2a24', color2: '#f2c230', emblema: 'sol', ancho: 0.9, alto: 1.8 }],
  ['dique_vigas', { en: [-4.6, Y, 26], gira: 90, largo: 6, escalera: false, semilla: 5 }],
  ['catapulta', { en: [3.8, Y, 30], gira: 90 }],
  ['roca', { fila: { desde: [-1, Y, 34], hasta: [3, Y, 38], n: 3 }, tam: 1.1, color: PIEDRA, semilla: 51 }],
];

// el reparto del vídeo, solo para las fotos del banco
const REPARTO = {
  rey: { cuerpo: 'tunica', ropa: { color: '#d33a2c', color2: '#f2c230', patron: 'banda', cinturon: '#5b3a29' }, sombrero: 'corona', pelo: 'rizado', colorPelo: '#e0b040', cejas: 'gruesas' },
  sold: { cuerpo: 'tubo', ropa: { color: '#c98f4a', patron: 'peto', cinturon: '#5b3a29' }, sombrero: 'casco', bigote: 'fino' },
  tirio1: { cuerpo: 'tubo', ropa: { color: '#8e3fb0', color2: '#f2c230', patron: 'franjas' }, sombrero: 'gorro', barba: 'corta', bigote: 'grande', colorBarba: '#2a2028' },
  tirio2: { cuerpo: 'tunica', ropa: { color: '#6a3fc0', color2: '#f6eedb', patron: 'banda' }, sombrero: 'turbante', barba: 'larga', colorBarba: '#2a2028' },
};
const lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const enseña = (piezas, ...ids) => { for (const id of ids) piezas[id].visible = true; };
const arde = (piezas, ...ids) => { for (const id of ids) piezas[id].userData.partes.llamas.visible = true; };
const ACT7 = { sold: { en: 'sold', mira: 'izq', pose: 'empujar', expresion: 'serio' } };
const ACT_BARCA = { tirio1: { en: 'barca_a', mira: 'izq', pose: 'senalar', expresion: 'risa' }, tirio2: { en: 'barca_b', mira: 'izq', pose: 'llamar', expresion: 'risa' } };
const BANCO = [
  // 7 · medio a sold en la punta
  { camara: { a: 'sold', plano: 'medio', lado: -20, altura: 6, focal: 40 }, actores: { ...ACT7 } },
  // 7 · ráfaga baja a la barca
  { camara: { a: 'barca', plano: 'conjunto', lado: 35, altura: 2, apunta: 0.35, focal: 35 }, actores: { ...ACT7, ...ACT_BARCA } },
  // 8 · primer de tirio1 en la barca
  { camara: { a: 'tirio1', plano: 'primer', lado: -15, focal: 50 }, actores: { ...ACT_BARCA } },
  // 8 · ráfaga a los obreros
  { camara: { a: 'obreros', plano: 'entero', lado: 10, altura: 4, apunta: 0.5, focal: 40 }, actores: { sold: { en: [-1.2, Y, 14.5], mira: 'der', pose: 'sostener', objeto: 'saco', expresion: 'dolor' } } },
  // 11 · contrapicado a las torres (atardecer), el rey en jarras delante
  { luz: 'atardecer', camara: { pos: [2.6, 1.3, 17.5], mira: [0, 8.5, 5], focal: 24 }, actores: { rey: { en: 'rey', mira: 'izq', pose: 'jarras', expresion: 'orgulloso' } },
    alFotograma: (t, { piezas }) => enseña(piezas, 'torre_a', 'torre_b') },
  // 12 · el brulote ardiendo hacia la punta
  { luz: 'atardecer', camara: { a: [16.75, 1.5, -7.5], alto: 14, lado: -35, altura: 10, focal: 30 }, actores: { sold: { en: 'sold', mira: 'der', pose: 'taparse', expresion: 'miedo' } },
    alFotograma: (t, { piezas }) => { enseña(piezas, 'torre_a', 'torre_b', 'brulote'); arde(piezas, 'brulote'); piezas.brulote.position.set(...lerp(BRULOTE_INI, BRULOTE_FIN, 0.7)); } },
  // 13 · general a las torres ardiendo de noche, con el ensanche
  { luz: 'noche', camara: { pos: [-10, 12, 34], mira: [0, 6, 2], focal: 28 }, actores: { rey: { en: 'rey', mira: 'der', pose: 'senalar', expresion: 'serio' } },
    alFotograma: (t, { piezas }) => { enseña(piezas, 'torre_a', 'torre_b', 'ensanche'); arde(piezas, 'torre_a', 'torre_b'); } },
  // 13 · medio al rey
  { luz: 'noche', camara: { a: 'rey', plano: 'medio', lado: 12, focal: 45 }, actores: { rey: { en: 'rey', mira: 'izq', pose: 'senalar', expresion: 'orgulloso' } },
    alFotograma: (t, { piezas }) => { enseña(piezas, 'torre_a', 'torre_b', 'ensanche'); arde(piezas, 'torre_a', 'torre_b'); } },
];

export default {
  luz: { base: 'dia', sol: { az: 55, el: 34 } },
  cielo: { nubes: 8 },
  suelo: false,
  marcas,
  piezas,
  multitudes: {
    obreros: {
      tipo: 'grupo', en: marcas.obreros, n: 11, zona: [4.6, 8], separa: 1.15, accion: 'marcha', mira: 'mezcla', variantes: 5, semilla: 4,
      base: { cuerpo: 'tubo', ropa: { color: '#c98f4a', patron: 'peto', cinturon: '#5b3a29' }, sombrero: 'casco', variantes: { colores: ['#c98f4a', '#b98040', '#d6a062'] } },
      estado: { objeto: 'saco', pose: 'sostener', expresion: 'serio' },
    },
  },
  montar(plato) {
    // (el motor vuelve a apuntar el reposo de las piezas con id DESPUÉS de montar: por eso se ocultan también a mano)
    for (const id of ['torre_a', 'torre_b', 'brulote', 'ensanche']) { plato.piezas[id].visible = false; plato.reposo(plato.piezas[id], { visible: false }); }
  },
  banco: {
    centro: [0, Y, 6], amplitud: 30,
    figurantes: [marcas.sold, marcas.barca_a],
    camaras: BANCO.map((b) => b.camara),
    corto: {
      reparto: REPARTO,
      planos: BANCO.map((b, i) => ({ plato: 'banco', de: i, luz: b.luz, camara: { ...b.camara, empuje: 0 }, actores: b.actores, desenfoque: 0, radioSombra: 45, alFotograma: b.alFotograma })),
    },
  },
};
