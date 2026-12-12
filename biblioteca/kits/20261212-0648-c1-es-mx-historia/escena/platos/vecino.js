// el piso de la pared fina (Ciudad de México, México, actualidad)
// Dos pisos pegados partidos por un tabique de 15 cm, vistos como una casa de muñecas: a la izquierda el que taladra (pared
// azul pintada, obra), a la derecha el vecino de la fiesta (papel naranja de motivos, altavoz enorme). Para el plano 17.
// Marcas: obrero, vecino, altavoz, taladro_clavado, agujero. id: pared_medio, taladro, altavoz.
// A mover con alFotograma: el taladro con `lleva` a la mano del obrero (partes.cuerpo / partes.cable), la música con `notas`.
import '../piezas/vecino-taladro.js';
import '../piezas/vecino-altavoz.js';
import '../piezas/vecino-pared.js';
import '../piezas/vecino-globos.js';
import '../piezas/vecino-planta.js';
import { papelNaranja } from '../piezas/vecino-pared.js';

const W = 9, D = 5, H = 3.2;

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  sala: {
    ancho: W, fondo: D, alto: H,
    pared_fondo: { tipo: 'enlucido', color: '#4a82e2' },
    pared_izq: { tipo: 'enlucido', color: '#4a82e2' },
    pared_der: papelNaranja(),
    suelo: { tipo: 'tablones', color: '#c98d4f', metros: 1.6 },
    techo: '#fff0d6', zocalo: '#f6efe2', zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: -3.3, y: 0.95, ancho: 1.3, alto: 1.3 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 120, alto: 40, base: -2, luces: false, bruma: 0.3 }],
  marcas: {
    centro: [0, 0, 0],
    obrero: [-1.8, 0, 0.8],
    vecino: [1.8, 0, 0.8],
    altavoz: [2.8, 0, -0.5],
    taladro_clavado: [-0.375, 1.24, 0.8],
    agujero: [-0.085, 1.4, 0.8],
  },
  piezas: [
    // el tabique
    ['vecino_pared', { en: [0, 0, 0], id: 'pared_medio', largo: D, alto: H, agujero: [0.8, 1.4] }],
    ['vecino_papel', { en: [2.29, 0, -D / 2 + 0.012], ancho: 4.43, alto: H }],

    // ---- IZQUIERDA: el que taladra ----
    ['vecino_taladro', { en: [-0.375, 1.24, 0.8], id: 'taladro' }],
    ['ventana', { en: [-3.3, 0.95, -D / 2 - 0.125], ancho: 1.3, alto: 1.3, cortinas: '#ffcf3d' }],
    ['cuadro', { en: [-1.45, 1.95, -D / 2 + 0.012], gira: [0, 0, -9], tipo: 'paisaje', marco: '#f2f0ea', ancho: 0.9, alto: 0.7 }],
    ['estante', { en: [-2.35, 1.5, -D / 2 + 0.012], ancho: 1.2, lleno: true }],
    ['lampara', { tipo: 'techo', en: [-2.2, H, 0.3], alto: 0.55, color: '#d8d2c0', luz: true, fuerza: 1.5, alcance: 7 }],
    ['alfombra', { en: [-1.25, 0.012, 0.9], ancho: 2.3, largo: 2.0, color: '#d9d0b8', borde: '#9a8f78', motivo: '#c4b79a' }],
    ['caja', { en: [-2.9, 0, 1.0], tam: [0.75, 0.32, 0.36], color: '#e23b3b', tipo: 'madera' }],
    ['caja', { en: [-2.7, 0.33, 1.05], tam: [0.5, 0.2, 0.3], color: '#f2b632', tipo: 'madera', gira: 14 }],
    ['cubo', { en: [-0.75, 0, 1.55], color: '#f2b632', agua: '#f4efe4' }],
    ['cubo', { en: [-3.6, 0, 0.0], color: '#9aa4b2', agua: null }],
    ['saco', { en: [-3.9, 0, 1.2], alto: 0.7, color: '#e8dcc4', tumbado: true, gira: 20 }],
    ['saco', { en: [-3.65, 0, -1.1], alto: 0.8, color: '#d8c8a8' }],
    ['escalera_mano', { en: [-4.05, 0, -1.7], alto: 2.4, ancho: 0.55, inclina: 12, color: '#d9a441' }],
    ['mesa_simple', { en: [-3.0, 0, -1.8], ancho: 1.3, fondo: 0.7, color: '#c79a66' }],
    ['libros', { en: [-3.3, 0.7, -1.8], n: 4 }],
    ['cubo', { en: [-2.7, 0.7, -1.8], alto: 0.2, color: '#e23b3b', agua: '#ffffff' }],
    ['caja', { en: [-3.2, 0, 1.9], tam: 0.55, tipo: 'carton' }],
    ['lampara', { tipo: 'pie', en: [-4.15, 0, 0.45], color: '#f2c230', luz: false, alto: 1.5 }],
    ['planta', { en: [-4.05, 0, -0.7], alto: 1.2, maceta: '#c96f4a', semilla: 4 }],

    // ---- DERECHA: el vecino de la fiesta ----
    ['vecino_altavoz', { en: [2.8, 0, -0.5], gira: -10, id: 'altavoz', bpm: 126 }],
    ['vecino_altavoz', { en: [4.1, 0, -0.35], gira: -24, escala: 0.62, bpm: 126, luz: false }],
    ['sofa', { en: [1.45, 0, -1.95], ancho: 2.0, color: '#7a4fd6', cojines: 2, patas: '#2b2433' }],
    ['cuadro', { en: [1.45, 1.85, -D / 2 + 0.012], tipo: 'abstracto', ancho: 1.3, alto: 0.95, marco: '#1c1a24', semilla: 5 }],
    ['cartel', { tipo: 'pared', en: [3.75, 2.15, -D / 2 + 0.014], texto: '¡FIESTA!', ancho: 1.3, altoCartel: 0.75, fondo: '#7a1fa2', colorTexto: '#ffe14a' }],
    ['banderines', { en: [2.3, 2.95, -D / 2 + 0.03], largo: 4.0, n: 11, caida: 0.5 }],
    ['lampara', { tipo: 'pie', en: [4.2, 0, -2.0], color: '#ff3da6', luz: true, fuerza: 1.4, alcance: 6, colorLuz: '#ff8ad0' }],
    ['lampara', { tipo: 'techo', en: [3.2, H, 0.9], alto: 0.7, color: '#22b8c9', luz: true, fuerza: 1.0, alcance: 5, colorLuz: '#a8f0ff' }],
    ['planta', { en: [0.4, 0, -2.05], alto: 1.5, maceta: '#c96f4a', semilla: 2, color: '#2fa05a' }],
    ['planta', { en: [4.15, 0, 1.55], alto: 1.2, maceta: '#f2b632', semilla: 7, color: '#3fb86a' }],
    ['alfombra', { en: [1.8, 0.012, 0.8], ancho: 2.6, largo: 2.6, redonda: true, color: '#22b8c9' }],
    ['mesa_simple', { en: [3.5, 0, 1.4], ancho: 0.9, alto: 0.45, redonda: true, color: '#f6efe2' }],
    ['jarron', { en: [3.5, 0.45, 1.4], alto: 0.32, color: '#ff3da6', franja: '#fff3d6', flores: true }],
    ['telefono', { en: [3.2, 0.45, 1.5], tumbado: true, alto: 0.3, texto: '♪', pantalla: 'texto', acento: '#ff3da6' }],
    ['libros', { en: [0.7, 0, 0.4], n: 3, apilados: true, semilla: 3 }],
    ['estante', { en: [0.95, 1.1, -D / 2 + 0.012], ancho: 0.9, lleno: true, semilla: 3 }],
    ['vecino_globos', { en: [0.7, 0, -0.9] }],
    ['vecino_bola', { en: [1.8, H, 0.2] }],

    // ---- los pisos de arriba y de abajo (se ven en el plano de conjunto con tele) ----
    ['vecino_planta', { en: [0, 3.52, 0], tipo: 'arriba', alto: 3 }],
    ['vecino_planta', { en: [0, -3.52, 0], tipo: 'abajo', alto: 3.2 }],
  ],
  banco: {
    centro: [0, 1.2, 0],
    amplitud: 6,
    figurantes: [[-1.8, 0, 0.8], [1.8, 0, 0.8]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -62, focal: 40 },
      { pos: [-0.9, 1.5, 5.0], mira: [-0.9, 1.4, 0.8], focal: 35 },
      { a: 'figurante2', plano: 'medio', lado: -20, focal: 40 },
      { a: [0, 1.45, 0.8], alto: 8.2, lado: 0, altura: 0, focal: 60 },
    ],
  },
};
