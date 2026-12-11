// Campus tecnológico de Silicon Valley, 2014: explanada entre dos torres frente a frente (azul «SEARCH», morada «SOCIAL»).
// Torres: ancho 11, fondo 10 (cara delantera en z = −6,5), 9 pisos (~33 m). Entradas con marquesina bajo cada torre.
// Delante de la torre azul: cámara acorazada (acorazada) y, a su derecha, la puertecita sin cerrojo (puertecita).
// Las facturas voladoras f1..f8 y el cursor están ocultos en reposo (los saca el plano con `lleva` o `visible`).
import '../piezas/oficina-factura.js';
import '../piezas/campus_puertecita.js';
import '../piezas/campus_entrada.js';
import '../piezas/campus_cursor.js';
import '../piezas/campus_sombrilla.js';
import '../piezas/campus_bicis.js';
import '../piezas/campus_garita.js';
import '../piezas/campus_emblema.js';
import '../piezas/campus_cubos.js';
import '../piezas/campus_pasarela.js';

const FACHA = -6.5;   // z de la cara delantera de las torres
const ocultas = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'cursor'];

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 130, base: -6, color: '#8a8fd0', bruma: 0.5 },
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#c8a85a', color2: '#9fb054', semilla: 3, bruma: 0.25 },
    { tipo: 'colinas', distancia: 200, alto: 26, base: -2, color: '#7fb04a', color2: '#a8bd52', semilla: 7 },
  ],
  marcas: {
    torreIzq: [-8, 0, -12], torreDer: [8, 0, -12],
    puertaIzq: [-8, 0, -6], puertaDer: [8, 0, -6],
    delante: [0, 0, 3],
    acorazada: [-6, 0, -5.5], puertecita: [-3.4, 0, -5.6],
    factura: [4, 0, -1], scheme: [-1.5, 0, 0.5],
    centro: [0, 0, -2],
  },
  piezas: [
    // --- el suelo: plaza de losas, caminos y franjas de color
    ['camino', { en: [0, 0, -3.6], gira: 90, largo: 38, ancho: 5.8, textura: 'adoquin', color: '#e6d9bd' }],
    ['camino', { en: [0, 0.03, 10.5], largo: 30, ancho: 4.2, textura: 'adoquin', color: '#e6d9bd' }],
    ['camino', { en: [-14, 0.03, 4.5], gira: 90, largo: 16, ancho: 2.2, textura: 'hormigon', color: '#cfd3e0' }],
    ['camino', { en: [14, 0.03, 4.5], gira: 90, largo: 16, ancho: 2.2, textura: 'hormigon', color: '#cfd3e0' }],
    ['alfombra', { en: [8, 0.02, -3.2], ancho: 5, largo: 5, redonda: true, color: '#8b3fd0', borde: '#8b3fd0', motivo: '#a967e8' }],
    ['alfombra', { en: [-8, 0.02, -3.2], ancho: 5, largo: 5, redonda: true, color: '#2fb4e8', borde: '#2fb4e8', motivo: '#69cdf3' }],

    // --- las dos torres
    ['edificio', { en: [-8, 0, -12], ancho: 11, fondo: 10, pisos: 9, color: '#2fb4e8', ventana: '#17508f', azotea: false, portal: false, semilla: 3, id: 'torre_azul' }],
    ['edificio', { en: [8, 0, -12], ancho: 11, fondo: 10, pisos: 9, color: '#8b3fd0', ventana: '#2c2a8a', azotea: false, portal: false, semilla: 5, id: 'torre_morada' }],
    ['campus_pasarela', { en: [0, 14, -12], largo: 5.2, color: '#f2efe6', color2: '#2f7fe0' }],
    ['campus_pasarela', { en: [0, 24, -12], largo: 5.2, color: '#f2efe6', color2: '#ff4f9a' }],
    ['campus_emblema', { en: [-8, 37.4, -12], tipo: 'lupa', color: '#ffd23f' }],
    ['campus_emblema', { en: [8, 37.4, -12], tipo: 'red', color: '#1fe0b4' }],
    ['cartel', { tipo: 'pared', en: [-8, 30.6, FACHA + 0.02], texto: 'BUSCAR', ancho: 9, altoCartel: 2.6, fondo: '#0d2a52', colorTexto: '#7fe3ff' }],
    ['cartel', { tipo: 'pared', en: [8, 30.6, FACHA + 0.02], texto: 'SOCIAL', ancho: 9, altoCartel: 2.6, fondo: '#2a0f4d', colorTexto: '#ffd23f' }],
    ['campus_entrada', { en: [-10.4, 0, FACHA], ancho: 2.4, color: '#ffd23f' }],
    ['campus_entrada', { en: [8, 0, FACHA], ancho: 2.8, color: '#ff4f9a' }],

    // --- la entrada blindada de la torre azul y su puertecita (los planos 24-25)
    ['camara_acorazada', { en: [-6, 0, FACHA + 0.25], ancho: 3.4, alto: 4, id: 'acorazada', oro: true }],
    ['campus_puertecita', { en: [-3.4, 0, FACHA], id: 'puertecita' }],
    ['cartel', { tipo: 'pared', en: [-6, 4.55, FACHA + 0.02], texto: 'BÓVEDA SEGURA', ancho: 3.4, altoCartel: 0.5, fondo: '#c0392b', colorTexto: '#ffffff' }],

    // --- cámaras de seguridad (giran: partes.cabeza, ids cam1..cam4)
    ['camara_seguridad', { en: [-12.6, 6.6, FACHA + 0.01], escala: 3.4, id: 'cam1' }],
    ['camara_seguridad', { en: [-4.3, 6.6, FACHA + 0.01], escala: 3.4, id: 'cam2' }],
    ['camara_seguridad', { en: [3.9, 6.6, FACHA + 0.01], escala: 3.4, id: 'cam3' }],
    ['camara_seguridad', { en: [12.3, 6.6, FACHA + 0.01], escala: 3.4, id: 'cam4' }],

    // --- la factura gigante y las voladoras
    ['oficina_factura', { en: [4, 0, -1], ancho: 0.7, escala: 3, id: 'factura_gigante' }],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ['oficina_factura', { tumbado: false, en: [-12.5, 2 + (i % 4) * 1.1, 6 - Math.floor(i / 4) * 2], escala: 2.2, id: 'f' + (i + 1) }]),
    ['campus_cursor', { en: [0, 5, 6], escala: 2.2, id: 'cursor' }],

    // --- mobiliario de campus
    ['farola', { en: [-5.2, 0, 4], luz: true, alto: 5, fuerza: 2.2, alcance: 14 }],
    ['farola', { en: [5.2, 0, 4], luz: true, alto: 5, fuerza: 2.2, alcance: 14 }],
    ['farola', { en: [-16, 0, -2], luz: true, alto: 5, fuerza: 1.8, alcance: 12 }],
    ['farola', { en: [16, 0, -2], luz: true, alto: 5, fuerza: 1.8, alcance: 12 }],
    ['banderines', { en: [-5.2, 4.7, 9], gira: 90, largo: 10, caida: 0.7, colores: ['#2fb4e8', '#8b3fd0', '#ffd23f', '#ff4f9a', '#ffffff'] }],
    ['banderines', { en: [5.2, 4.7, 9], gira: 90, largo: 10, caida: 0.7, colores: ['#ff4f9a', '#ffd23f', '#8b3fd0', '#2fb4e8', '#ffffff'] }],
    ['farola', { en: [-5.2, 0, 14], luz: false, alto: 5 }],
    ['farola', { en: [5.2, 0, 14], luz: false, alto: 5 }],
    ['alfombra', { en: [-3.4, 0.02, -5.7], ancho: 1.0, largo: 0.7, color: '#2a3350', borde: '#ffd23f', motivo: '#2a3350' }],
    ['buzon', { en: [-1.9, 0, -5.3], texto: 'CORREO' }],
    ['flores', { fila: { desde: [-3.4, 0, 11], hasta: [-3.4, 0, 19], n: 3 }, ancho: 1.1, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],
    ['flores', { fila: { desde: [3.4, 0, 11], hasta: [3.4, 0, 19], n: 3 }, ancho: 1.1, colores: ['#b06cff', '#ffffff', '#ff5d73'] }],
    ['arbusto', { fila: { desde: [-9, 0, 9], hasta: [-9, 0, 19], n: 4 }, alto: 1.3, color: '#3f9a46', flores: '#ffd23f' }],
    ['arbusto', { fila: { desde: [9, 0, 9], hasta: [9, 0, 19], n: 4 }, alto: 1.3, color: '#3f9a46', flores: '#ff6aa8' }],
    ['arbol', { en: [-12, 0, 17], alto: 8, tipo: 'redondo', semilla: 21 }],
    ['arbol', { en: [13, 0, 16], alto: 7.5, tipo: 'redondo', semilla: 23 }],
    ['banco_calle', { en: [-7, 0, 11], gira: 90, largo: 1.8, color: '#d9a15f' }],
    ['banco_calle', { en: [7, 0, 11], gira: -90, largo: 1.8, color: '#d9a15f' }],
    ['banco_calle', { en: [-11, 0, 3.5], largo: 1.8, color: '#d9a15f' }],
    ['banco_calle', { en: [11, 0, 3.5], largo: 1.8, color: '#d9a15f' }],
    ['campus_sombrilla', { en: [-16.5, 0, 4], color: '#2fb4e8' }],
    ['campus_sombrilla', { en: [16.5, 0, 4.5], color: '#8b3fd0' }],
    ['campus_bicis', { en: [-15.5, 0, -4.8], n: 4 }],
    ['campus_bicis', { en: [15.5, 0, -4.8], n: 4, colores: ['#1fbfa5', '#e23b8a', '#ffd23f', '#4a7be8'] }],
    ['campus_cubos', { en: [-13.5, 0, 1.8], semilla: 2 }],
    ['campus_garita', { en: [-20, 0, 0], gira: 8 }],
    ['cartel', { tipo: 'flecha', en: [2.9, 0, 15], texto: 'VISITANTES', ancho: 1.7, alto: 2.0, fondo: '#1fbfa5' }],
    ['contenedor', { en: [12.8, 0, -4.4], color: '#2fa866' }],
    ['papelera', { en: [-11.9, 0, -4.4], escala: 2 }],
    ['furgoneta', { en: [26, 0, 9], gira: 180, rotulo: 'TRANSPORTE', color: '#ffffff', colorRotulo: '#2fb4e8' }],
    ['coche', { en: [-27, 0, 11], color: '#1fbfa5' }],

    // --- verde: setos y flores en primer término, árboles a los lados
    ['arbusto', { fila: { desde: [-13.2, 0, -5.4], hasta: [-11.4, 0, -5.4], n: 2 }, alto: 0.9, color: '#3f9a46', flores: '#ff6aa8' }],
    ['arbusto', { fila: { desde: [11.4, 0, -5.4], hasta: [13.2, 0, -5.4], n: 2 }, alto: 0.9, color: '#3f9a46', flores: '#ffd23f' }],
    ['flores', { en: [-9.2, 0, -3.8], ancho: 1.6, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],
    ['flores', { en: [5.4, 0, -4.4], ancho: 1.6, colores: ['#b06cff', '#ffffff', '#ff5d73'] }],
    ['flores', { en: [-2.2, 0, 7.6], ancho: 1.6 }],
    ['flores', { en: [2.4, 0, 9], ancho: 1.6, colores: ['#b06cff', '#ffd23f'] }],
    ['arbusto', { dispersa: { n: 14, zona: [-34, -4, 34, 22], semilla: 4, libre: [[0, 0, 9], [-6, -3, 5], [6, -3, 5], [0, 12, 4]], separa: 3, escala: [0.9, 1.5] }, alto: 1.1, flores: '#ffd2f0' }],
    ['arbol', { fila: { desde: [-24, 0, -1], hasta: [-24, 0, 22], n: 5 }, alto: 6.5, tipo: 'redondo', semilla: 2 }],
    ['arbol', { fila: { desde: [24, 0, -1], hasta: [24, 0, 22], n: 5 }, alto: 6.5, tipo: 'redondo', semilla: 6 }],
    ['arbol', { fila: { desde: [-19, 0, 7], hasta: [-9, 0, 15], n: 3 }, alto: 5, tipo: 'redondo', semilla: 9, color: '#58b84a' }],
    ['arbol', { fila: { desde: [19, 0, 7], hasta: [9, 0, 15], n: 3 }, alto: 5, tipo: 'redondo', semilla: 11, color: '#58b84a' }],
    ['arbol', { dispersa: { n: 14, zona: [-44, -22, 44, -9], semilla: 8, libre: [[-8, -12, 9], [8, -12, 9], [0, -12, 4]], separa: 5, escala: [0.9, 1.6] }, alto: 6, tipo: 'redondo' }],
    ['arbol', { fila: { desde: [-17.5, 0, -10], hasta: [17.5, 0, -10], n: 2 }, alto: 5, tipo: 'pino', semilla: 4 }],
    ['hierba', { dispersa: { n: 22, zona: [-30, -3, 30, 24], semilla: 12, libre: [[0, 2, 7], [0, -3, 18]], separa: 1.5 }, alto: 0.5 }],
  ],
  montar(plato) {
    for (const id of ocultas) if (plato.piezas[id]) plato.piezas[id].visible = false;   // el reposo se apunta al acabar de montar
  },
  banco: {
    centro: [0, 6, -8], amplitud: 30,
    figurantes: [[-5.2, 0, -3.6], [-2.4, 0, -3.8]],
    camaras: [
      // plano 1: gran_general con las dos torres y las dos puertas
      { pos: [0, 3.4, 25], mira: [0, 7.2, -8], focal: 19 },
      // plano 23: gran_general con las cámaras de seguridad de las dos fachadas
      { pos: [0, 2.6, 22], mira: [0, 7.5, -6.5], focal: 18 },
      // plano 24: conjunto de la acorazada
      { a: 'acorazada', plano: 'conjunto', lado: 12, altura: 4, focal: 32, apunta: 0.4 },
      // plano 25: primer de la puertecita
      { a: [-3.4, 1.1, -6.2], alto: 3.6, lado: 22, altura: 3, focal: 40 },
    ],
  },
};
