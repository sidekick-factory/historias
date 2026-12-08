// Plató «parada»: parada de autobús de noche en una calle vacía (planos 20 y 21). Luz `noche`.
// Acera de hormigón a lo largo de X (z de −1,8 a 2,5), carretera vacía delante (z > 2,5), edificios con ventanas
// encendidas detrás y la ciudad al fondo. La marquesina (x −0,7…2,5) lleva el reloj grande en el cabecero; la farola
// da el charco cálido sobre Ruben; el banco está bajo el tejadillo.
import '../piezas/parada-marquesina.js';

export default {
  luz: { base: 'noche', grado: { vineta: 0.2 } },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'hormigon', color: '#7d6f9a' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 200, alto: 46, base: -2, color: '#4a5aa8', color2: '#7a4f9c', semilla: 4, luces: true, encendidas: 0.55, bruma: 0.45 },
    { tipo: 'ciudad', distancia: 120, alto: 26, base: -2, color: '#5a4a96', color2: '#3f6fa8', semilla: 9, luces: true, encendidas: 0.5, bruma: 0.3 },
  ],
  marcas: {
    centro: [0.5, 0, 0.3],
    ruben: [-0.4, 0, 0.8],
    reloj_sitio: [0.9, 2.3, -0.5],
    banco: [1.4, 0, 0.1],
  },
  piezas: [
    // --- suelo de la calle ---
    ['carretera', { en: [0, 0, 6.2], largo: 90, ancho: 7, aceras: false, color: '#4c4f6e', raya: '#ffd23f' }],
    ['camino', { en: [0, 0.01, 0.35], gira: 90, largo: 90, ancho: 4.3, textura: 'hormigon', color: '#b9aab8' }],
    ['camino', { en: [0, 0.015, 2.55], gira: 90, largo: 90, ancho: 0.22, textura: 'hormigon', color: '#e9e2d0' }],
    ['charco', { en: [-1.2, 0.05, 5.6], ancho: 2.2, fondo: 0.9, color: '#3d6fd0', borde: '#5b5f86' }],
    ['charco', { en: [3.9, 0.05, 7.3], ancho: 2.2, fondo: 1.0, color: '#3d6fd0', borde: '#5b5f86' }],
    ['paso_cebra', { en: [-4.3, 0.04, 6.2], ancho: 6.8, largo: 3, rayas: 5, color: '#f2efe0' }],

    // --- la parada ---
    ['parada_marquesina', { id: 'marquesina', en: [0.9, 0, 0], ancho: 3.6 }],
    ['reloj_pared', { id: 'reloj', en: [0.9, 2.3, -0.5], radio: 0.45, hora: 8, anda: true, velocidad: 900, color: '#fff9ea', marco: '#ffd23f' }],
    ['banco_calle', { id: 'asiento', en: [1.4, 0, 0.1], color: '#ff9f1c', metal: '#2c2470' }],
    ['senal', { id: 'senal', en: [3.6, 0, 1.7], tipo: 'cartel', texto: 'BUS 12', alto: 2.5, tam: 0.95 }],
    ['papelera', { en: [2.85, 0, -0.15], color: '#e8453c', escala: 1.4 }],
    ['farola', { id: 'farola', en: [-1.95, 0, 1.9], alto: 4.4, fuerza: 3.0, alcance: 13, colorLuz: '#ffc678' }],

    // --- la acera, más allá ---
    ['farola', { en: [-9, 0, 1.9], luz: false }],
    ['farola', { en: [8.5, 0, 1.9], luz: false }],
    ['semaforo', { en: [-5.0, 0, 2.2], estado: 'rojo' }],
    ['buzon', { en: [-3.6, 0, 0.7], gira: 12, color: '#2a8fd9' }],
    ['contenedor', { en: [-5.6, 0, -0.7], color: '#2fa866' }],
    ['kiosco', { en: [7.2, 0, -0.5], color: '#d9534f', toldo: '#ffd23f', texto: 'PRENSA' }],
    ['arbol', { en: [-7.2, 0, 0.3], alto: 5.2, color: '#3f9f6a', semilla: 3 }],
    ['arbol', { en: [5.4, 0, 0.0], alto: 4.6, color: '#7fae3a', semilla: 6 }],
    ['arbusto', { fila: { desde: [-8, 0, -1.55], hasta: [-1.4, 0, -1.55], n: 4 }, color: '#2f8f5a', flores: '#ff5d8f' }],
    ['arbusto', { fila: { desde: [3.4, 0, -1.55], hasta: [10, 0, -1.55], n: 3 }, color: '#4c9f3e', flores: '#ffd23f' }],
    ['valla', { en: [-5.4, 0, 2.1], largo: 3, tipo: 'obra' }],
    ['cartel', { tipo: 'dos_postes', en: [-3.6, 0, -0.9], texto: 'OFERTAS', ancho: 2.0, altoCartel: 0.8, alto: 1.5, fondo: '#e8453c', colorTexto: '#fff6a8' }],

    // --- fachada del edificio de detrás: rótulos y aparatos (su fachada está en z = −3,2) ---
    ['cartel', { tipo: 'pared', en: [-2.6, 4.7, -3.17], texto: 'HOTEL', ancho: 2.2, altoCartel: 0.7, fondo: '#d6336c', colorTexto: '#fff6a8' }],
    ['cartel', { tipo: 'pared', en: [3.0, 4.2, -3.17], texto: 'CAFÉ 24H', ancho: 2.0, altoCartel: 0.6, fondo: '#1f6fd0', colorTexto: '#ffffff' }],
    ['aire_acondicionado', { en: [4.6, 5.6, -3.17] }],
    ['camara_seguridad', { en: [-1.5, 3.4, -3.17] }],
    ['banderines', { en: [-3.5, 3.9, -3.0], largo: 7, caida: 0.5 }],

    // --- los edificios de detrás ---
    ['edificio', { en: [-8.5, 0, -7], ancho: 9, fondo: 8, pisos: 5, color: '#8a6fc4', ventana: '#5aa0e6', encendidas: 0.55, colorLuz: '#ffd77a', semilla: 2, portal: false }],
    ['edificio', { en: [0.3, 0, -6.2], ancho: 8, fondo: 6, pisos: 4, color: '#d9784f', ventana: '#5aa0e6', encendidas: 0.5, colorLuz: '#ffe08a', semilla: 5, portal: false }],
    ['edificio', { en: [9.5, 0, -7], ancho: 10, fondo: 8, pisos: 6, color: '#3f9fa8', ventana: '#5aa0e6', encendidas: 0.6, colorLuz: '#ffd77a', semilla: 8, portal: false }],
    ['edificio', { en: [-19, 0, -9], ancho: 10, fondo: 8, pisos: 7, color: '#c4608a', encendidas: 0.5, semilla: 11, portal: false }],
    ['edificio', { en: [20, 0, -9], ancho: 10, fondo: 8, pisos: 8, color: '#6f7fd0', encendidas: 0.5, semilla: 12, portal: false }],
    ['rascacielos', { en: [-3.5, 0, -30], ancho: 12, fondo: 12, pisos: 22, color: '#5a5fc0', cristal: '#6fb8ee', encendidas: 0.5, semilla: 3 }],
    ['rascacielos', { en: [15, 0, -36], ancho: 12, fondo: 12, pisos: 28, color: '#7a4fb0', cristal: '#7fd0f0', encendidas: 0.45, semilla: 5 }],
  ],
  banco: {
    centro: [0.5, 1.2, 0.3],
    amplitud: 9,
    figurantes: [[-0.4, 0, 0.8], [40, 0, -40]],
    camaras: [
      // plano 20: general
      { pos: [2.0, 2.3, 7.4], mira: [0.5, 1.7, 0], focal: 28 },
      // plano 20: medio de Ruben con el reloj en el tercio superior
      { pos: [0.3, 1.65, 5.0], mira: [0.3, 1.65, 0], focal: 38 },
      // plano 21: primer plano de Ruben
      { pos: [-0.1, 1.5, 2.5], mira: [-0.4, 1.5, 0.8], focal: 40 },
      // plano 21: agachado
      { pos: [-0.1, 1.0, 2.5], mira: [-0.4, 1.0, 0.8], focal: 40 },
    ],
  },
};
