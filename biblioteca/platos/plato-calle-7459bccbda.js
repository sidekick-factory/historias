// Plató «calle»: delante del laboratorio al amanecer (plano 22). El astrónomo saca una carta del buzón azul.
// El edificio (fachada en z = −3) al fondo con su rótulo; la acera de hormigón corre a lo largo de X (z de −1 a 2,4)
// y la carretera, delante (z > 2,4). El buzón y el astrónomo, a la izquierda del portal, con el rótulo y el sol detrás.
// Si el acto pone la carta: import '../piezas/carta.js' ya está aquí; ['carta', { id: 'carta', ... }] desde el acto.
import '../piezas/carta.js';
import '../piezas/calle-buzon.js';
import '../piezas/calle-hidrante.js';
import '../piezas/calle-bordillo.js';

export default {
  luz: { base: 'amanecer', sol: { az: 62, el: 12, fuerza: 1.15 }, grado: { vineta: 0.22 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'hierba', color: '#6aae4a' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 90, base: -6, semilla: 3 },
    { tipo: 'colinas', distancia: 220, alto: 34, base: -2, semilla: 7 },
    { tipo: 'ciudad', distancia: 140, alto: 16, semilla: 2 },
  ],
  marcas: {
    buzon: [-1.3, 0, 1.3],
    astro: [-0.62, 0, 1.55],
    portal: [0, 0, -2.4],
  },
  piezas: [
    // --- el laboratorio ---
    ['edificio', { id: 'laboratorio', en: [0, 0, -7], ancho: 16, fondo: 8, pisos: 1, color: '#e9e0cf', ventana: '#7db3e6', semilla: 3 }],
    ['cartel', { tipo: 'pared', id: 'rotulo', en: [0, 4.45, -2.97], texto: 'LABORATORIO', ancho: 6.4, altoCartel: 1.0, fondo: '#1f5f8f', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', en: [0, 3.42, -1.98], texto: 'LABORATORIO', ancho: 3.2, altoCartel: 0.62, fondo: '#f4efe2', colorTexto: '#1f5f8f' }],
    ['cartel', { tipo: 'dos_postes', en: [3.1, 0, -1.35], texto: 'LABORATORIO', ancho: 2.0, altoCartel: 0.55, alto: 1.15, fondo: '#1f5f8f', colorTexto: '#ffffff' }],
    ['aire_acondicionado', { en: [-5.6, 1.7, -2.98] }],
    ['camara_seguridad', { en: [1.7, 2.6, -2.97] }],
    ['enredadera', { en: [-7.6, 0, -2.97], ancho: 1.6, alto: 3.2, semilla: 2 }],
    // --- suelo de la calle ---
    ['camino', { en: [0, 0.006, 0.7], gira: 90, largo: 70, ancho: 3.4, textura: 'hormigon', color: '#cfc7bb' }],
    ['camino', { en: [0, 0.008, -1.95], largo: 2.1, ancho: 2.4, textura: 'baldosa', color: '#d9b9a0' }],
    ['carretera', { en: [0, 0, 5.9], largo: 80, ancho: 7, aceras: false }],
    // --- lo que hay en la acera ---
    ['calle_buzon', { id: 'buzon', en: [-1.3, 0, 1.3], gira: 8 }],
    ['calle_hidrante', { en: [1.15, 0, 2.05] }],
    ['calle_bordillo', { en: [0, 0, 2.45], largo: 70 }],
    ['farola', { en: [-3.3, 0, 2.15], alto: 4.4, fuerza: 2.2, alcance: 10 }],
    ['farola', { en: [6.2, 0, 2.15], alto: 4.4, fuerza: 2.0, alcance: 9 }],
    ['banco_calle', { en: [1.4, 0, -0.75], color: '#3f8f6a' }],
    ['papelera', { en: [2.55, 0, -0.7], color: '#3f8f6a' }],
    ['senal', { en: [4.4, 0, 2.2], tipo: 'cartel', texto: 'P', tam: 0.55 }],
    ['contenedor', { en: [-6.4, 0, -1.6], color: '#2fa866' }],
    // --- jardín: palmeras, arbustos y flores ---
    ['arbol', { en: [-4.9, 0, -1.4], tipo: 'palmera', alto: 8, semilla: 2 }],
    ['arbol', { en: [4.7, 0, -1.6], tipo: 'palmera', alto: 9, semilla: 5 }],
    ['arbol', { en: [-9.5, 0, -1.2], tipo: 'palmera', alto: 7, semilla: 7 }],
    ['arbol', { en: [9.8, 0, -1.3], tipo: 'palmera', alto: 7.5, semilla: 9 }],
    ['arbol', { tipo: 'palmera', dispersa: { n: 7, zona: [-34, -30, 34, -13], semilla: 11, escala: [1.1, 1.6], separa: 6 } }],
    ['arbol', { tipo: 'redondo', dispersa: { n: 6, zona: [-30, -12, 30, -3.5], semilla: 4, escala: [0.9, 1.2], separa: 6, libre: [[0, -6, 9.5]] } }],
    ['arbusto', { fila: { desde: [-7, 0, -2.4], hasta: [-2.2, 0, -2.4], n: 3 }, flores: '#ff5d8f', escala: 0.85 }],
    ['arbusto', { fila: { desde: [2.2, 0, -2.4], hasta: [7, 0, -2.4], n: 3 }, flores: '#ffd23f', escala: 0.85 }],
    ['flores', { en: [-2.8, 0, -1.35], ancho: 1.4, semilla: 2 }],
    ['flores', { en: [-6.8, 0, -1.2], ancho: 1.4, semilla: 3, colores: ['#ff5d73', '#ffffff', '#b06cff'] }],
    ['hierba', { fila: { desde: [-8, 0, -0.95], hasta: [8, 0, -0.95], n: 7 } }],
    // --- primer término ---
    ['coche', { en: [-7.2, 0, 4.4], color: '#3fa7a0' }],
    ['coche', { en: [9.0, 0, 4.4], color: '#c94a6a' }],
    ['hierba', { en: [-2.3, 0, 2.2], ancho: 0.8 }],
  ],
  banco: {
    centro: [-0.9, 0, 1.3],
    amplitud: 9,
    figurantes: [[-0.62, 0, 1.55], [2.1, 0, -0.3]],
    camaras: [
      { pos: [0.8, 1.6, 13], mira: [-0.4, 3.2, -2], focal: 26 },                                          // general
      { a: ['figurante1', 'buzon'], plano: 'entero', lado: 14, altura: -3, focal: 24 },                         // plano 22, abre
      { a: 'figurante1', plano: 'medio', lado: -14, altura: 3, focal: 40 },                                   // plano 22, p185
    ],
  },
};
