// Plató «casa»: fachada de una casa de barrio al atardecer (plano 21). Fachada en z = −0.4 (mira a +Z, a la cámara).
// Medidor de luz en la pared (marca medidor_m) con su disco girando; poste de madera a la izquierda (x −3.2) y cable tubo
// hasta el mástil de la casa (x 5.2) con su punto medio en cable_medio. El astrónomo en el jardín, el intruso colgado del cable.
// Calle: jardín (z −0.4..3), valla con hueco central, acera (z 3.3..5.5), calle más allá.
import '../piezas/casa-fachada.js';
import '../piezas/casa-medidor.js';
import '../piezas/casa-cable.js';
import '../piezas/casa-poste.js';
import '../piezas/casa-acometida.js';

export default {
  luz: { base: 'atardecer', sol: { az: 58, el: 11, fuerza: 1.2 }, grado: { vineta: 0.2 } },
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'hierba', color: '#69b247' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 480, alto: 100, base: -6, semilla: 4 },
    { tipo: 'colinas', distancia: 260, alto: 40, base: -3, semilla: 8 },
    { tipo: 'pueblo', distancia: 130, alto: 12, luces: true, encendidas: 0.6, semilla: 3 },
  ],
  marcas: {
    astro: [-1.5, 0, 1.5],
    cable_medio: [1.0, 3.6, 0.2],
    medidor_m: [1.8, 1.4, -0.2],
    puerta: [-0.55, 0, 0.4],
    poste: [-3.2, 0, 0.56],
    mastil: [5.2, 4.6, -0.16],
    farola_m: [-5.4, 0, 3.7],
  },
  piezas: [
    // --- la casa y sus vecinas (fachadas alineadas en z = −0.4) ---
    ['casa_fachada', { id: 'casa', en: [1.5, 0, -0.4], ancho: 10, fondo: 6, luces: true, luzPuntual: true }],
    ['casa_fachada', { id: 'vecina_izq', en: [-13.2, 0, -0.6], ancho: 8, fondo: 6, color: '#e8b43a', tejado: '#6a4a8e', persianas: '#2f7fc0', puerta: -1.6, puertaColor: '#3a8f5c', ventanas: [1.6, 3.0], ventanaAncho: 1.1, cortina: '#ffd0d0', chimenea: -0.3, luces: true }],
    ['casa_fachada', { id: 'vecina_der', en: [15.6, 0, -0.8], ancho: 8, fondo: 6, color: '#d96a8a', tejado: '#3f6f8f', persianas: '#f4efe2', puerta: 1.2, puertaColor: '#2f5bd0', ventanas: [-2.2, 2.6], ventanaAncho: 1.1, cortina: '#ffe08a', chimenea: 0.3, luces: false }],
    ['antena', { en: [-2.4, 4.28, -2.6], gira: [0, 12, 0], radio: 0.55, mastil: 0.8 }],
    // --- el medidor y la acometida ---
    ['casa_medidor', { id: 'medidor', en: [1.8, 1.4, -0.4], vel: 15 }],
    ['casa_acometida', { id: 'acometida', en: [5.2, 0, -0.4], alto: 4.7, yConducto: 1.25, hacia: -2.95, sobre: 0.24 }],
    // --- el poste y el cable ---
    ['casa_poste', { id: 'poste', en: [-3.2, 0, 0.56], hacia: [-12.5, -0.3], alto: 6.4 }],
    ['casa_poste', { id: 'poste2', en: [-15.7, 0, 0.26], hacia: [-12, 0], alto: 6.4, transformador: false }],
    ['casa_cable', { id: 'cable', en: [0, 0, 0], desde: [-3.2, 5.05, 0.56], hasta: [5.2, 4.6, -0.16], mid: [1.0, 3.6, 0.2], radio: 0.04 }],
    // --- jardín ---
    ['camino', { en: [-0.55, 0.012, 1.55], largo: 3.45, ancho: 1.3, textura: 'hormigon', color: '#cfc6b8' }],
    ['camino', { en: [-0.55, 0.014, 3.3], largo: 0.2, ancho: 1.3, textura: 'hormigon', color: '#b8afa0' }],
    ['arbusto', { en: [-2.7, 0, 0.35], color: '#3f9f4a', flores: '#ff5d8f', escala: 0.9 }],
    ['arbusto', { en: [-4.1, 0, 0.1], color: '#3a9a55', flores: '#ffd23f', escala: 0.8 }],
    ['arbusto', { en: [1.0, 0, 0.55], color: '#3f9f4a', escala: 0.7 }],
    ['flores', { en: [3.6, 0, 0.45], ancho: 1.6, semilla: 2 }],
    ['flores', { en: [-0.55, 0, 3.0], ancho: 1.0, semilla: 4, colores: ['#ff5d73', '#ffffff', '#b06cff'] }],
    ['maceta', { en: [-1.45, 0, 0.3], alto: 0.9 }],
    ['maceta', { en: [0.4, 0, 0.45], alto: 0.8, tipo: 'cactus' }],
    ['hierba', { fila: { desde: [-8, 0, 2.2], hasta: [9, 0, 2.2], n: 9 }, escala: 1.2 }],
    ['hierba', { en: [2.2, 0, 1.6], ancho: 0.9 }],
    ['arbusto', { fila: { desde: [5.8, 0, 0.3], hasta: [8.5, 0, 0.3], n: 3 }, escala: 0.85, flores: '#ff8a1f' }],
    // --- valla con hueco central y buzón ---
    ['valla', { en: [-7.2, 0, 3.2], largo: 7.6, alto: 1.0, tipo: 'estacas' }],
    ['valla', { en: [7.6, 0, 3.2], largo: 7.2, alto: 1.0, tipo: 'estacas' }],
    ['buzon', { id: 'buzon', en: [4.6, 0, 3.0], color: '#f2c230' }],
    // --- acera y calle ---
    ['camino', { en: [0, 0.01, 4.4], gira: 90, largo: 70, ancho: 2.2, textura: 'hormigon', color: '#d8cfc0' }],
    ['carretera', { en: [0, 0, 9.3], largo: 80, ancho: 7, aceras: false }],
    ['farola', { id: 'farola', en: [-5.4, 0, 3.7], alto: 4.4, fuerza: 2.4, alcance: 11 }],
    ['farola', { en: [9.2, 0, 3.7], alto: 4.4, fuerza: 1.8, alcance: 9, gira: 180 }],
    ['senal', { en: [-9.4, 0, 3.9], tipo: 'ceda', tam: 0.6 }],
    ['contenedor', { en: [6.4, 0, 4.2], color: '#2fa866' }],
    ['coche', { en: [-3.6, 0, 7.6], color: '#e84a3a' }],
    ['coche', { en: [8.4, 0, 10.6], color: '#2f8fe0', gira: 180 }],
    // --- árboles ---
    ['arbol', { id: 'arbol', en: [9.6, 0, 1.4], alto: 6.6, tipo: 'redondo', semilla: 4, color: '#4faa3c' }],
    ['arbol', { en: [-7.4, 0, 1.6], alto: 5.2, tipo: 'redondo', semilla: 9, color: '#58b43f', frutos: '#ff8a1f' }],
    ['arbol', { en: [-4.9, 0, 4.6], alto: 3.2, tipo: 'redondo', semilla: 12, color: '#3f9f4a' }],
    ['arbol', { tipo: 'redondo', dispersa: { n: 6, zona: [-30, -14, 30, -6], semilla: 7, escala: [0.9, 1.4], separa: 5 } }],
    ['arbol', { tipo: 'pino', dispersa: { n: 5, zona: [-34, -30, 34, -16], semilla: 3, escala: [1.2, 1.8], separa: 6 } }],
  ],
  banco: {
    centro: [1.0, 2.0, 0.4],
    amplitud: 12,
    figurantes: [[-1.5, 0, 1.5], [1.0, 1.9, 0.25]],
    camaras: [
      { a: 'medidor', plano: 'medio', focal: 35 },                                           // plano 21, abre
      { pos: [1.0, 2.4, 5.2], mira: [1.0, 3.2, 0.2], focal: 30 },                              // plano 21, p165 (cable_medio a ~5 m)
      { pos: [2.5, 2.0, 12.5], mira: [0.5, 2.4, 0], focal: 26 },                               // general
      { pos: [0.5, 1.5, 6.5], mira: [0.5, 2.6, 0], focal: 28 },                                // cable contra el cielo, desde abajo
    ],
  },
};
