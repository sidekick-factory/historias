// Plató «calle»: una calle de ciudad de los años 60, de noche (planos 1, 5, 8, 12) y con otra cabina muy lejos al amanecer (plano 9).
// La cabina A (id cabinaA, [-2.4,0,0]) está en la acera, delante de una pared de ventanas encendidas, con una farola al lado;
// el hacker actúa en la marca `hacker` delante de ella y llega andando por la acera desde `llegada` (a la izquierda).
// La cabina B (id cabinaB, [9,0,-9]) está lejos, en una plazoleta del fondo a la derecha, con su farola y un edificio detrás.
import '../piezas/calle-poste.js';
import '../piezas/calle-tienda.js';
import '../piezas/calle-suelo.js';

export default {
  luz: 'noche',
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'adoquin', color: '#6f6a86' }, y: 0 },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, semilla: 5, luces: true, encendidas: 0.55, color: '#4a4f86' },
    { tipo: 'ciudad', distancia: 95, alto: 24, base: -1, semilla: 9, luces: true, encendidas: 0.45, color: '#5a4a86' },
  ],
  marcas: {
    hacker: [-2.2, 0, 1.2],
    cabinaA: [-2.4, 0, 0],
    cabinaB: [9, 0, -9],
    llegada: [-9, 0, 1.2],
    calle: [0, 0, 3],
  },
  piezas: [
    // --- calzada y acera ---
    ['carretera', { en: [0, 0.01, 6.6], largo: 90, ancho: 7, aceras: false, color: '#3b3d52', raya: '#f0d46a' }],
    ['camino', { en: [0, 0.012, -1.0], gira: 90, largo: 60, ancho: 6.8, textura: 'hormigon', color: '#8d8aa6' }],
    ['camino', { en: [0, 0.03, 2.55], gira: 90, largo: 60, ancho: 0.3, textura: 'hormigon', color: '#b7b3c9' }],   // bordillo
    ['camino', { en: [9, 0.014, -9.6], largo: 7, ancho: 9, textura: 'baldosa', color: '#7d7a98' }],               // plazoleta de la cabina B
    ['camino', { en: [5.4, 0.011, -6.5], gira: 90, largo: 8, ancho: 7.5, textura: 'hormigon', color: '#8d8aa6' }],
    // --- fachadas al fondo (muro de ventanas encendidas) ---
    ['edificio', { en: [-18, 0, -9], ancho: 10, fondo: 9, pisos: 6, color: '#b5483a', ventana: '#7db3e6', encendidas: 0.5, semilla: 2 , portal: false }],
    ['edificio', { en: [-8, 0, -9], ancho: 9, fondo: 9, pisos: 5, color: '#d6a24a', ventana: '#7db3e6', encendidas: 0.55, semilla: 6 , portal: false }],
    ['edificio', { en: [1.0, 0, -9], ancho: 9, fondo: 9, pisos: 7, color: '#4f8f86', ventana: '#7db3e6', encendidas: 0.5, semilla: 4 , portal: false }],
    ['edificio', { en: [-26.5, 0, -9], ancho: 9, fondo: 9, pisos: 4, color: '#8a5a9a', ventana: '#7db3e6', encendidas: 0.5, semilla: 8 , portal: false }],
    ['edificio', { en: [14.5, 0, -17], ancho: 14, fondo: 9, pisos: 6, color: '#c26a3a', ventana: '#7db3e6', encendidas: 0.4, semilla: 3 , portal: false }],
    ['edificio', { en: [2, 0, -17], ancho: 8, fondo: 9, pisos: 8, color: '#3f5f9a', ventana: '#7db3e6', encendidas: 0.5, semilla: 7 , portal: false }],
    ['edificio', { en: [25, 0, -9], ancho: 12, fondo: 9, pisos: 5, color: '#a2b04a', ventana: '#7db3e6', encendidas: 0.5, semilla: 5 , portal: false }],
    // --- tiendas en las plantas bajas ---
    ['calle_tienda', { en: [-13.6, 0, -4.38], texto: 'BAR', toldo: '#d23b3b' }],
    ['calle_tienda', { en: [-8, 0, -4.38], texto: 'DINER', toldo: '#2a8fd6', rotulo: '#7a1f3a', colorTexto: '#ffd23f', luz: '#bfe8ff' }],
    ['calle_tienda', { en: [3.4, 0, -4.38], texto: 'HOTEL', toldo: '#e0a020', rotulo: '#1f5f3a', colorTexto: '#fff6a8' }],
    ['cartel', { tipo: 'pared', en: [-5.2, 3.9, -4.48], texto: 'HOTEL', ancho: 1.7, altoCartel: 0.6, fondo: '#e23b6a', colorTexto: '#ffffff' }],
    ['cartel', { tipo: 'pared', en: [-11, 4.6, -4.48], texto: 'BAR', ancho: 1.6, altoCartel: 0.6, fondo: '#25a8d6', colorTexto: '#fff6a8' }],
    ['cartel', { tipo: 'pared', en: [11.6, 4.2, -12.48], texto: 'COFFEE', ancho: 2.0, altoCartel: 0.7, fondo: '#d6392f', colorTexto: '#ffffff' }],
    ['puerta_interior', { en: [-4.9, 0, -4.4], color: '#2a3f7a', marco: '#f2e6c8' }],
    ['puerta_interior', { en: [-0.3, 0, -4.4], color: '#8a2a3a', marco: '#f2e6c8' }],
    ['puerta_interior', { en: [-16.6, 0, -4.4], color: '#1f6f4f', marco: '#f2e6c8' }],
    // --- cabina A y su rincón ---
    ['cabina', { texto: 'PHONE', id: 'cabinaA', en: [-2.4, 0, 0], luz: true }],
    ['farola', { id: 'farolaA', en: [-4.7, 0, 2.0], alto: 4.4, fuerza: 2.6, alcance: 11 }],
    ['farola', { en: [3.2, 0, 2.0], alto: 4.4, fuerza: 2.0, alcance: 10 }],
    ['farola', { en: [-12.2, 0, 2.0], alto: 4.4, fuerza: 1.8, alcance: 9 }],
    ['buzon', { en: [-6.4, 0, -1.6], color: '#2a5fd6' }],
    ['papelera', { en: [-0.4, 0, -2.4], color: '#d6a02a' }],
    ['banco_calle', { en: [1.3, 0, -3.3], color: '#3f8f6a' }],
    ['contenedor', { en: [-10.3, 0, -3.3], color: '#2fa866' }],
    ['kiosco', { en: [6.3, 0, -3.1], texto: 'NEWS', color: '#e0a020', toldo: '#2a8fd6' }],
    ['senal', { en: [-8.2, 0, 2.15], tipo: 'cartel', texto: 'P', tam: 0.55 }],
    ['calle_poste', { en: [-14.8, 0, -2.2], cable: 7 }],
    ['calle_poste', { en: [-5.3, 0, -2.3], gira: 0, cable: 7 }],
    ['charco', { en: [-1.4, 0.016, 3.1], ancho: 2.4, fondo: 1.1, color: '#3a5a9a', borde: '#46405f' }],
    ['charco', { en: [-8.6, 0.016, 3.5], ancho: 1.8, fondo: 0.9, color: '#3a5a9a', borde: '#46405f' }],
    ['valla', { en: [-12.5, 0, -2.8], largo: 3, tipo: 'obra' }],
    ['cubo', { en: [-9.7, 0, -3.1], color: '#9aa4b2', agua: null }],
    // --- calzada: coches ---
    ['coche', { en: [-16.5, 0, 4.3], color: '#3fa7a0', faros: true }],
    ['coche', { en: [8.8, 0, 4.4], color: '#c94a6a' }],
    ['coche', { en: [-24, 0, 8.2], gira: 180, color: '#e0a020', techo: 'taxi' }],
    ['calle_paso', { en: [-4.6, 0.011, 9.5], n: 5, largo: 6.8 }],
    ['calle_alcantarilla', { en: [-1.0, 0.012, 5.2] }],
    ['calle_alcantarilla', { en: [-7.8, 0.012, 7.4] }],
    ['semaforo', { en: [12.4, 0, 2.15], estado: 'rojo' }],
    // --- la plazoleta lejana: cabina B ---
    ['cabina', { texto: 'PHONE', id: 'cabinaB', en: [9, 0, -9], luz: true }],
    ['farola', { id: 'farolaB', en: [11.4, 0, -8.2], alto: 4.4, fuerza: 2.4, alcance: 10 }],
    ['buzon', { en: [6.6, 0, -9.2], color: '#e23b3b' }],
    ['banco_calle', { en: [12.8, 0, -11.2], color: '#3f8f6a' }],
    ['calle_poste', { en: [7.2, 0, -7.0], cable: 6 }],
    ['arbol', { en: [14.8, 0, -8.0], tipo: 'redondo', alto: 6, color: '#2f8f5a', semilla: 4 }],
    ['arbol', { en: [4.2, 0, -12.0], tipo: 'redondo', alto: 5.5, color: '#3f9f4a', semilla: 6 }],
    ['calle_tienda', { en: [14, 0, -12.38], texto: 'COFFEE', ancho: 3.6, toldo: '#d6392f' }],
    ['arbol', { fila: { desde: [-22, 0, 3.1], hasta: [-18, 0, 3.1], n: 2 }, tipo: 'redondo', alto: 5, color: '#2f8f5a', semilla: 2 }],
  ],
  banco: {
    centro: [-2.4, 1.2, 0],
    amplitud: 9,
    figurantes: [[-2.2, 0, 1.2], [-8.6, 0, 1.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 8, altura: 2, focal: 40 },                                              // plano 1: hacker junto a la cabina
      { a: 'figurante1', plano: 'general', lado: 6, altura: 3, focal: 28 },                                                         // plano 5: general, llega andando
      { a: 'cabinaA', plano: 'entero', focal: 35 },                                                                    // la cabina A
      { a: 'cabinaB', plano: 'americano', lado: 10, altura: -4, focal: 35 },                                           // plano 9: cabina B (probar con --luz amanecer)
      { a: 'figurante1', plano: 'americano', lado: -8, altura: -14, focal: 35, balanceo: 4 },                          // plano 12: desde abajo
    ],
  },
};
