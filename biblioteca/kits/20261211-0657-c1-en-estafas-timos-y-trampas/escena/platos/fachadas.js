// fachadas: calle de un polígono industrial de Daugavpils (Letonia, 2013). A la izquierda la fábrica QUANTA, enorme y
// moderna; a la derecha, diminuta y cómica, la caseta de jardín con el mismo cartel pintado a mano.
import '../piezas/fachadas-caseta.js';
import '../piezas/fachadas-nave.js';

const ROJO = '#d93a2b';

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 70, base: -6, color: '#5fae52', color2: '#4a9a6a', bruma: 0.35 },
    { tipo: 'ciudad', distancia: 300, alto: 38, base: -2, color: '#8f9bb5', color2: '#a9b3c9', semilla: 4, bruma: 0.45 },
  ],
  marcas: {
    fabrica: [-7, 0, -8],
    caseta: [5, 0, -3],
    schemer: [3.2, 0, -1.2],
    delanteCaseta: [5, 0, 0],
    centro: [-1, 0, -2],
  },
  piezas: [
    // --- la fábrica ---
    ['edificio', { id: 'fabrica', en: [-7, 0, -8], ancho: 14, fondo: 10, pisos: 4, altoPiso: 3.2, color: '#7f9bc2', ventana: '#bfe3ff', azotea: true, portal: false, semilla: 3 }],
    ['fachadas_entrada', { en: [-7, 0, -2.4], ancho: 12 }],
    ['cartel', { en: [-2.2, 9.2, -2.37], tipo: 'pared', texto: 'QUANTA', ancho: 4.0, altoCartel: 1.3, fondo: ROJO, colorTexto: '#fff6dc', dosCaras: false }],
    ['fachadas_nave', { en: [-23, 0, -8], ancho: 18, fondo: 10, alto: 8, color: '#c3cfe0' }],
    ['camino', { en: [-6, 0.02, -0.9], gira: 90, largo: 18, ancho: 3.4, textura: 'hormigon', color: '#a2a7b3' }],
    ['camino', { en: [-6, 0.02, -2.0], gira: 0, largo: 3, ancho: 3, textura: 'hormigon', color: '#a2a7b3' }],
    ['valla', { en: [-8.5, 0, 0.7], largo: 8, alto: 1.3, tipo: 'metal', color: '#31384a' }],
    ['valla', { en: [-12.5, 0, 0.7], largo: 4, alto: 1.3, tipo: 'metal', color: '#31384a' }],
    ['valla', { en: [-1.9, 0, -0.9], largo: 3.4, alto: 1.3, tipo: 'metal', color: '#31384a', gira: 90 }],
    ['barril', { en: [-1.4, 0, -1.1], color: '#2f6fd0', aros: '#1d3a78' }],
    ['barril', { en: [-0.8, 0, -0.4], color: '#e8a21c', aros: '#7a4f0c', escala: 0.95 }],
    ['barril', { en: [-1.9, 0, -0.35], color: '#2f6fd0', aros: '#1d3a78', escala: 0.9 }],
    ['barril', { en: [-0.5, 0, -1.6], color: ROJO, aros: '#6e1b12' }],
    ['barril', { en: [-1.0, 1.0, -1.1], color: '#e8a21c', aros: '#7a4f0c', escala: 0.9 }],
    ['caja', { en: [-4.8, 0, -1.0], tam: [1.0, 0.8, 1.0], tipo: 'madera' }],
    ['caja', { en: [-4.8, 0.8, -1.0], tam: 0.7, tipo: 'carton', gira: 20 }],
    ['contenedor', { en: [-10.5, 0, -1.4], color: '#2fa866' }],
    ['contenedor', { en: [-12, 0, -1.4], color: '#e8a21c' }],
    ['aire_acondicionado', { en: [-12.2, 4.5, -2.4] }],
    ['camara_seguridad', { en: [-1.2, 3.8, -2.35], lado: 0 }],
    ['furgoneta', { en: [-9.5, 0, 4.6], rotulo: 'QUANTA', colorRotulo: ROJO, color: '#f4f4f0' }],
    ['coche', { en: [5.4, 0, 4.5], color: '#e8a21c' }],

    // --- la calle ---
    ['carretera', { en: [0, 0, 6.6], largo: 60, ancho: 6.4, color: '#4c4f5e', aceras: true, anchoAcera: 2.0 }],
    ['farola', { en: [1.4, 0, 1.6], alto: 4.6, fuerza: 3, alcance: 14 }],
    ['senal', { en: [9.8, 0, 3.0], tipo: 'aviso', alto: 2.6 }],
    ['senal', { en: [-14.5, 0, 3.0], tipo: 'limite', texto: '30', alto: 2.6 }],
    ['coche', { en: [-9, 0, 7.2], color: '#2fa7a0' }],
    ['paso_cebra', { en: [-1.6, 0.04, 6.6], ancho: 6.4, largo: 3.4 }],

    // --- el fondo industrial ---
    ['fachadas_nave', { en: [20, 0, -26], ancho: 14, fondo: 9, alto: 7, color: '#d9c7a8', porton: '#2f8fd0' }],
    ['edificio', { en: [20, 0, -14], ancho: 9, fondo: 8, pisos: 3, color: '#e0a05a', ventana: '#9fd0ff', azotea: true, portal: false, semilla: 5 }],
    ['arbol', { en: [-16, 0, 2], alto: 7, tipo: 'redondo', semilla: 9 }],
    ['charco', { en: [3.4, 0.05, 8.2], ancho: 1.6, fondo: 0.8, color: '#6f86a3', borde: '#4c4f5e' }],

    // --- la caseta y su jardín ---
    ['fachadas_caseta', { id: 'caseta', en: [5, 0, -3], texto: 'QUANTA' }],
    ['valla', { en: [8.9, 0, -1.0], largo: 5, alto: 0.9, tipo: 'estacas' }],
    ['valla', { en: [4.0, 0, -5.0], largo: 8, alto: 0.9, tipo: 'estacas' }],
    ['valla', { en: [6.5, 0, -3.0], largo: 4, alto: 0.9, tipo: 'estacas', gira: 90 }],
    ['arbusto', { en: [3.4, 0, -4.3], alto: 1.2 }],
    ['arbusto', { en: [7.3, 0, -3.9], alto: 1.0, semilla: 3 }],
    ['arbusto', { en: [9.4, 0, -2.4], alto: 1.3, semilla: 5, flores: '#ff5d73' }],
    ['flores', { en: [3.55, 0, -1.6], ancho: 0.8 }],
    ['flores', { en: [6.5, 0, -1.4], ancho: 1.0, colores: ['#ffd23f', '#ffffff', '#ff5d73'], semilla: 4 }],
    ['cubo', { en: [6.3, 0, -1.9], color: '#9aa4b2', agua: null }],
    ['saco', { en: [3.5, 0, -2.9], alto: 0.6 }],
    ['maceta', { en: [6.9, 0, -2.0], alto: 0.6, tiesto: '#c9683f' }],
    ['escalera_mano', { en: [3.2, 0, -3.8], gira: 90, alto: 1.8 }],
    ['hierba', { en: [8.0, 0, -0.4], alto: 0.4 }],
    ['hierba', { en: [2.8, 0, -0.1], alto: 0.4, semilla: 2 }],
    ['hierba', { en: [6.4, 0, 0.6], alto: 0.35, semilla: 3 }],
    ['roca', { en: [8.2, 0, 0.5], tam: 0.5, musgo: true }],
    ['arbol', { en: [9.5, 0, -8], alto: 7, tipo: 'redondo', semilla: 2 }],
    ['arbol', { en: [12.5, 0, -5], alto: 6, tipo: 'pino', color: '#2f8f4a', semilla: 3 }],
    ['arbol', { en: [6.2, 0, -10], alto: 5.5, tipo: 'redondo', semilla: 7 }],
    ['arbol', { en: [14, 0, 0], alto: 6.5, tipo: 'redondo', semilla: 4 }],
  ],
  banco: {
    centro: [0, 5, -3],
    amplitud: 20,
    figurantes: [[3.2, 0, -1.2], [-3.0, 0, 0.2]],
    camaras: [
      // plano 3: conjunto con los dos carteles
      { pos: [1.0, 3.2, 12], mira: [1.0, 2.0, -3], focal: 24 },
      // plano 12: primer a la puerta de la caseta, contrapicado
      { pos: [5.5, 0.5, 0.2], mira: [5, 1.5, -2.2], focal: 32 },
    ],
  },
};
