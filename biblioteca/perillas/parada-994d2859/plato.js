// Plató «parada»: parada de camión en una calle de ciudad al atardecer (planos 17 y 18). Luz `atardecer`.
// Adaptado del plató de biblioteca `plato-parada-236f0f4688` (acera + carretera vacía + edificios), con marquesina propia,
// un reloj de calle en su poste (id `reloj`, `anda: false`: el plano gira partes.horaria y partes.minutero) y colores
// sin naranja (beto es el único naranja).
import '../piezas/parada-marquesina.js';
import '../piezas/parada-poste_reloj.js';

export default {
  luz: 'atardecer',
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'hormigon', color: '#7d6f9a' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 220, alto: 50, base: -2, color: '#6a5ab8', color2: '#c0508a', semilla: 4, luces: true, encendidas: 0.3, bruma: 0.5 },
    { tipo: 'ciudad', distancia: 130, alto: 28, base: -2, color: '#4a6ac0', color2: '#8a4ca8', semilla: 9, luces: true, encendidas: 0.35, bruma: 0.3 },
  ],
  marcas: {
    centro: [0.5, 0, 0.3],
    beto: [0, 0, 0.6],
    beto_sale: [2.2, 0, 1.2],
    reloj: [1.8, 0, -0.4],
    banco: [-0.3, 0, -0.25],
  },
  piezas: [
    // --- el suelo de la calle ---
    ['carretera', { en: [0, 0, 6.0], largo: 90, ancho: 7, aceras: false, color: '#4c4f6e', raya: '#ffd23f' }],
    ['camino', { en: [0, 0.01, 0.35], gira: 90, largo: 90, ancho: 4.3, textura: 'hormigon', color: '#c7b8c8' }],
    ['camino', { en: [0, 0.03, 2.5], gira: 90, largo: 90, ancho: 0.22, textura: 'hormigon', color: '#f0e9d6' }],
    ['camino', { en: [0, 0.015, 0.1], gira: 90, largo: 90, ancho: 0.05, textura: 'hormigon', color: '#a89cb6' }],
    ['charco', { en: [-3.0, 0.05, 4.9], ancho: 2.6, fondo: 1.0, color: '#6fa8f0', borde: '#5b5f86' }],
    ['charco', { en: [4.4, 0.05, 7.0], ancho: 2.4, fondo: 1.0, color: '#6fa8f0', borde: '#5b5f86' }],
    ['paso_cebra', { en: [-6.5, 0.04, 6.0], ancho: 6.8, largo: 3, rayas: 5, color: '#f2efe0' }],

    // --- la parada ---
    ['parada_marquesina', { id: 'marquesina', en: [-0.3, 0, 0], ancho: 3.0 }],
    ['banco_calle', { id: 'asiento', en: [-0.3, 0, -0.25], largo: 1.8, color: '#8a5cc4', metal: '#2c2470' }],
    ['senal', { id: 'senal', en: [-2.3, 0, 0.7], tipo: 'cartel', texto: 'BUS 12', alto: 2.5, tam: 0.95 }],
    ['papelera', { en: [1.0, 0, 0.0], color: '#e8453c', escala: 1.4 }],
    ['parada_poste_reloj', { id: 'poste_reloj', en: [1.8, 0, -0.4], alto: 3.3, radioReloj: 0.55 }],
    ['reloj_pared', { id: 'reloj', en: [1.8, 3.3, -0.4], radio: 0.55, hora: 4.0, anda: false, color: '#fff9ea', marco: '#ffd23f' }],
    ['farola', { id: 'farola', en: [3.2, 0, 1.9], alto: 4.4, fuerza: 3.2, alcance: 14, colorLuz: '#ffc678' }],

    // --- la acera, más allá ---
    ['farola', { en: [-8, 0, 1.9], luz: false }],
    ['farola', { en: [10.5, 0, 1.9], luz: false }],
    ['semaforo', { en: [-5.6, 0, 2.2], estado: 'rojo' }],
    ['buzon', { en: [-4.4, 0, 1.0], gira: 12, color: '#2a8fd9' }],
    ['contenedor', { en: [-6.4, 0, -0.7], color: '#2fa866' }],
    ['kiosco', { en: [7.4, 0, -0.5], color: '#d9347a', toldo: '#ffd23f', texto: 'PRENSA' }],
    ['arbol', { en: [-8.0, 0, 0.3], alto: 5.2, color: '#3f9f6a', semilla: 3 }],
    ['arbol', { en: [5.4, 0, 0.0], alto: 4.6, color: '#7fae3a', semilla: 6 }],
    ['arbusto', { fila: { desde: [-9, 0, -1.55], hasta: [-2.4, 0, -1.55], n: 4 }, color: '#2f8f5a', flores: '#ff5d8f' }],
    ['arbusto', { fila: { desde: [2.2, 0, -1.55], hasta: [4.2, 0, -1.55], n: 2 }, color: '#4c9f3e', flores: '#ffd23f' }],
    ['valla', { en: [-7.2, 0, 2.1], largo: 3, tipo: 'obra' }],
    ['cartel', { tipo: 'dos_postes', en: [-4.4, 0, -0.95], texto: 'OFERTAS', ancho: 2.0, altoCartel: 0.8, alto: 1.5, fondo: '#e8453c', colorTexto: '#fff6a8' }],
    ['maquina_vending', { en: [4.5, 0, -1.3], color: '#2a57c9', texto: 'SNACKS' }],

    // --- fachada del edificio de detrás (su cara está en z = −3,2) ---
    ['cartel', { tipo: 'pared', en: [-2.6, 4.7, -3.17], texto: 'HOTEL', ancho: 2.2, altoCartel: 0.7, fondo: '#d6336c', colorTexto: '#fff6a8' }],
    ['cartel', { tipo: 'pared', en: [3.0, 4.2, -3.17], texto: 'CAFÉ 24H', ancho: 2.0, altoCartel: 0.6, fondo: '#1f6fd0', colorTexto: '#ffffff' }],
    ['aire_acondicionado', { en: [4.6, 5.6, -3.17] }],
    ['camara_seguridad', { en: [-1.5, 3.4, -3.17] }],
    ['banderines', { en: [-3.5, 3.9, -3.0], largo: 7, caida: 0.5 }],

    // --- los edificios de detrás ---
    ['edificio', { en: [-8.5, 0, -7], ancho: 9, fondo: 8, pisos: 5, color: '#8a6fc4', ventana: '#5aa0e6', encendidas: 0.3, colorLuz: '#ffd77a', semilla: 2, portal: false }],
    ['edificio', { en: [0.3, 0, -6.2], ancho: 8, fondo: 6, pisos: 2, color: '#2f8fb0', ventana: '#5aa0e6', encendidas: 0.3, colorLuz: '#ffe08a', semilla: 5, portal: false }],
    ['edificio', { en: [9.5, 0, -7], ancho: 10, fondo: 8, pisos: 6, color: '#3f9fa8', ventana: '#5aa0e6', encendidas: 0.35, colorLuz: '#ffd77a', semilla: 8, portal: false }],
    ['edificio', { en: [-19, 0, -9], ancho: 10, fondo: 8, pisos: 7, color: '#c4608a', encendidas: 0.3, semilla: 11, portal: false }],
    ['edificio', { en: [20, 0, -9], ancho: 10, fondo: 8, pisos: 8, color: '#6f7fd0', encendidas: 0.3, semilla: 12, portal: false }],
    ['rascacielos', { en: [-3.5, 0, -30], ancho: 12, fondo: 12, pisos: 22, color: '#5a5fc0', cristal: '#6fb8ee', encendidas: 0.3, semilla: 3 }],
    ['rascacielos', { en: [15, 0, -36], ancho: 12, fondo: 12, pisos: 28, color: '#7a4fb0', cristal: '#7fd0f0', encendidas: 0.3, semilla: 5 }],
  ],
  banco: {
    centro: [0.5, 1.5, 0.3],
    amplitud: 9,
    figurantes: [[0, 0, 0.6], [2.2, 0, 1.2]],
    camaras: [
      // plano 17: general de la calle
      { pos: [3.0, 2.0, 8.2], mira: [0.5, 1.2, 0], focal: 26 },
      // planos 17-18: medio de beto
      { pos: [0, 1.5, 3.4], mira: [0, 1.4, 0.6], focal: 40 },
      // plano 17: detalle del reloj
      { pos: [1.8, 3.3, 2.0], mira: [1.8, 3.3, -0.4], focal: 40 },
    ],
  },
};
