// campamento — el campamento de Aníbal (Campania, Italia, 217 a. C.)
// Noche, tres hogueras y una antorcha de poste (las únicas 4 luces); tiendas violetas y azules, corral de estacas con el rebaño.
// Marcas: aniba, corral, asistente1, asistente2, buey_ata. ids: bc1..bc5 (corral), bc6 (buey_ata), bc7, bc8 (vecinos de bc6), botin (carro).
// bc6/bc7/bc8 llevan las llamas ya montadas pero APAGADAS en reposo: el plano 9 las enciende con
//   plato.piezas.bc6.userData.partes.llama_i.visible = true; ...llama_d.visible = true.
import '../piezas/bueyfuego.js';
import '../piezas/campamento-corral.js';
import '../piezas/campamento-lena.js';

const VIOLETA = '#7b3fe0', AZUL = '#2f5fe0', AZUL2 = '#3fb0ff', DORADO = '#f2c230', MAGENTA = '#c43fd0';

export default {
  luz: { base: 'noche', grado: { saturacion: 1.25, contraste: 1.08, resplandor: 0.6 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'hierba', color: '#3f9a5a' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -8, color: '#5b3fc0', color2: '#8a4ad0', bruma: 0.3 },
    { tipo: 'colinas', distancia: 300, alto: 60, base: -3, color: '#2f7a7a', color2: '#3a8a6a', semilla: 4 },
    { tipo: 'bosque', distancia: 150, alto: 28, base: -2, color: '#1f6a52', semilla: 2 },
  ],
  marcas: {
    aniba: [-2, 0, 2], corral: [4, 0, -2], asistente1: [0, 0, 2], asistente2: [2.2, 0, 2.5], buey_ata: [0.5, 0, 0.5],
    hoguera: [-1.5, 0, -3.4], lena: [-0.9, 0, -1.6], botin: [-7.2, 0, 2.2],
  },
  piezas: [
    // --- luz: tres hogueras + una antorcha de poste -----------------------------------------
    ['hoguera', { en: [-1.5, 0, -3.4], id: 'hoguera1', tam: 1.2, fuerza: 3.2, alcance: 12 }],
    ['hoguera', { en: [8.4, 0, -6.2], id: 'hoguera2', tam: 1.1, fuerza: 2.6, alcance: 11 }],
    ['hoguera', { en: [-9, 0, -7], id: 'hoguera3', tam: 1, fuerza: 2, alcance: 9 }],
    ['antorcha', { en: [2.7, 0, 1.2], pie: true, id: 'poste', fuerza: 2.4, alcance: 8 }],
    ['antorcha', { en: [-3.6, 0, -2.2], pie: true, luz: false }],
    ['antorcha', { en: [7.4, 0, -5.8], pie: true, luz: false }],
    ['antorcha', { en: [-6.4, 0, 4.8], pie: true, luz: false }],

    // --- el corral y el rebaño ---------------------------------------------------------------
    ['campamento_corral', { en: [4, 0, -3.1], ancho: 6.6, fondo: 4.2, puerta: 1.8, id: 'corral' }],
    ['bueyfuego', { en: [2.2, 0, -2.2], id: 'bc1', llama: false, lena: false }],
    ['bueyfuego', { en: [5.5, 0, -2.0], gira: 180, id: 'bc2', llama: false, lena: false }],
    ['bueyfuego', { en: [3.6, 0, -3.6], gira: 12, id: 'bc3', llama: false, lena: false, color: '#9a5a2c' }],
    ['bueyfuego', { en: [6.0, 0, -3.8], gira: 160, id: 'bc4', llama: false, lena: false, color: '#c47a40' }],
    ['bueyfuego', { en: [2.6, 0, -4.5], gira: -10, id: 'bc5', llama: false, lena: false }],

    // --- los tres bueyes de la escena de la leña y el fuego (llamas montadas, apagadas) ------------
    ['bueyfuego', { en: [0.5, 0, 0.5], id: 'bc6', llama: true, lena: true }],
    ['bueyfuego', { en: [3.9, 0, 0.0], gira: 8, id: 'bc7', llama: true, lena: true, color: '#9a5a2c' }],
    ['bueyfuego', { en: [-2.4, 0, 0.0], gira: 172, id: 'bc8', llama: true, lena: true, color: '#c47a40' }],

    // --- tiendas violetas y azules ------------------------------------------------------------
    ['tienda', { en: [-7.2, 0, -3.6], radio: 2.1, alto: 3.6, color: VIOLETA, color2: DORADO, gira: 12, luz: false }],
    ['tienda', { en: [-3.6, 0, -7.2], radio: 2.6, alto: 5, color: AZUL, color2: '#f6f0ff', gira: -8 }],
    ['tienda', { en: [3.8, 0, -9.0], radio: 2.9, alto: 5.2, color: MAGENTA, color2: DORADO }],
    ['tienda', { en: [9.6, 0, -2.8], radio: 2, alto: 3.4, color: AZUL2, color2: VIOLETA, gira: -20 }],
    ['tienda', { en: [-11.2, 0, 1.2], radio: 2, alto: 3.4, color: AZUL, color2: DORADO, gira: 25 }],
    ['tienda', { en: [-11, 0, 6.5], radio: 1.8, alto: 3.2, color: VIOLETA, color2: '#ffffff', gira: -30 }],
    ['tienda', { en: [-0.8, 0, -10.5], radio: 2.4, alto: 4.8, color: VIOLETA, color2: AZUL2, gira: 5 }],

    // --- estandartes ---------------------------------------------------------------------------
    ['estandarte', { en: [-1.9, 0, -6.2], mastil: true, color: VIOLETA, color2: DORADO, emblema: 'sol', alto: 2.2, escala: 1.9 }],
    ['estandarte', { en: [8.0, 0, -0.8], mastil: true, color: AZUL, color2: '#fff2a0', emblema: 'estrella', alto: 2.2, escala: 1.9 }],
    ['estandarte', { en: [-8.0, 0, -3.6], mastil: true, color: '#d03a9a', color2: DORADO, emblema: 'sol', alto: 2.2, escala: 1.9 }],

    // --- cosas del campamento ------------------------------------------------------------------
    ['campamento_lena', { en: [-0.9, 0, -1.6], gira: -10, id: 'lena' }],
    ['carro', { en: [-7.2, 0, 2.2], carga: 'oro', id: 'botin', color: '#b4682f' }],
    ['campamento_lanzas', { en: [-4.8, 0, 1.0], n: 7 }],
    ['campamento_lanzas', { en: [8.2, 0, 0.6], n: 6 }],
    ['caja', { en: [-4.4, 0, 2.8], tam: [0.9, 0.8, 0.7], gira: 15 }],
    ['caja', { en: [-3.4, 0, 3.4], tam: 0.65, gira: -20 }],
    ['caja', { en: [-4.2, 0.8, 2.8], tam: 0.55, gira: 40 }],
    ['saco', { en: [5.6, 0, 3.0], alto: 0.7 }],
    ['saco', { en: [6.2, 0, 2.5], alto: 0.8, tumbado: true, gira: 30 }],
    ['saco', { en: [6.4, 0, 3.3], alto: 0.75, color: '#d6b070' }],
    ['fardo', { en: [-5.0, 0, -3.0], n: 4, gira: 20 }],
    ['fardo', { en: [6.8, 0, -0.5], n: 3, gira: -15 }],
    ['barril', { en: [-8.2, 0, 3.8], alto: 0.9 }],
    ['barril', { en: [-8.9, 0, 4.4], alto: 0.9, gira: 40 }],
    ['tocon', { en: [-4.9, 0, -2.2], alto: 0.45 }],
    ['tocon', { en: [-0.1, 0, -4.4], alto: 0.5 }],
    ['tronco', { en: [-4.8, 0, 0.2], gira: 18 }],

    // --- naturaleza: grande al fondo, matas en primer término -----------------------------------
    ['arbol', { en: [-13, 0, -9], tipo: 'pino', alto: 13, color: '#1f8a5a' }],
    ['arbol', { en: [13, 0, -10], tipo: 'pino', alto: 12, color: '#1f8a5a', semilla: 2 }],
    ['arbol', { en: [7.6, 0, -11.5], tipo: 'pino', alto: 11, color: '#2a9a6a', semilla: 3 }],
    ['arbol', { en: [-8, 0, -11.5], tipo: 'pino', alto: 12, color: '#2a9a6a', semilla: 4 }],
    ['arbol', { en: [15, 0, 1], tipo: 'redondo', alto: 5.5, color: '#3aa05a', semilla: 5 }],
    ['arbol', { en: [-15, 0, 4], tipo: 'redondo', alto: 5, color: '#2f8a6a', semilla: 6 }],
    ['roca', { en: [12.6, 0, -1.8], tam: 2, color: '#7a7ab8', semilla: 2 }],
    ['roca', { en: [-10.6, 0, -4.4], tam: 1.5, color: '#8a7ac0', semilla: 4 }],
    ['roca', { en: [1.6, 0, 3.9], tam: 0.5, color: '#8a8ac8', semilla: 5 }],
    ['arbusto', { en: [9.4, 0, 4.6], color: '#2fa05a' }],
    ['arbusto', { en: [-9.8, 0, 6], color: '#2a9a7a', semilla: 2 }],
    ['hierba', { dispersa: { n: 22, zona: [-12, -8, 12, 7], semilla: 3, libre: [[-2, 2, 2], [0.5, 1.5, 3], [4, -2.5, 4]], separa: 1.2, escala: [0.8, 1.4] }, color: '#4fcf6a' }],
    ['hierba', { en: [-1.0, 0, 4.2], n: 30, ancho: 1.0, color: '#4fcf6a', semilla: 5 }],
    ['hierba', { en: [3.4, 0, 4.0], n: 30, ancho: 1.0, color: '#3fbf7a', semilla: 6 }],
    // tierra pisada: el sendero por delante de la acción y el suelo del corral
    ['camino', { en: [0.5, 0.015, 2.4], largo: 24, ancho: 4.4, gira: 90, textura: 'tierra', color: '#a8723a' }],
    ['camino', { en: [4, 0.012, -2.4], largo: 5.6, ancho: 7.0, textura: 'tierra', color: '#a87030' }],
    ['camino', { en: [-1.5, 0.013, -3.4], largo: 3.2, ancho: 3.2, textura: 'tierra', color: '#b07a40' }],
    // primer término
    ['roca', { en: [-1.8, 0, 6.2], tam: 0.7, color: '#8a6ad0', semilla: 7 }],
    ['roca', { en: [4.6, 0, 5.8], tam: 0.9, color: '#7a8ae0', semilla: 8 }],
    ['roca', { en: [6.4, 0, 7.4], tam: 0.5, color: '#9a6ad0', semilla: 9 }],
    ['hierba', { dispersa: { n: 36, zona: [-7, 4.2, 9, 8], semilla: 11, libre: [[0.5, 2.4, 1.5]], separa: 0.8, escala: [0.45, 0.9] }, color: '#4fcf6a' }],
  ],
  montar(plato) {
    // llamas de bc6, bc7 y bc8 apagadas en reposo (las enciende el plano 9)
    for (const id of ['bc6', 'bc7', 'bc8']) for (const n of ['llama_i', 'llama_d']) { const l = plato.piezas[id].userData.partes[n]; if (l) l.visible = false; }
  },
  banco: {
    centro: [1, 0, -2], amplitud: 14,
    figurantes: [[-2, 0, 2], [0, 0, 2]],
    camaras: [
      // 1 general bajo del campamento con el corral
      { pos: [0.2, 1.3, 8.8], mira: [2.0, 1.0, -3], focal: 24 },
      // 2 primer del buey que se ata
      { pos: [1.8, 1.4, 4.0], mira: [1.7, 1.35, 0.5], focal: 34 },
      // 3 detalle de los cuernos
      { pos: [2.5, 1.95, 2.6], mira: [1.9, 1.85, 0.2], focal: 50 },
      // 4 medio de los asistentes
      { pos: [1.2, 1.5, 6.2], mira: [1.1, 1.3, 2.2], focal: 35 },
    ],
  },
};
