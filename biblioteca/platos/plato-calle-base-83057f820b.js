// boston — una calle de Boston de día, 1920: fachadas de ladrillo rojo, tranvía y farolas de gas. Planos 11, 12, 13, 14 y 18.
// La acera va de la línea de fachadas (z = −4,2) al bordillo (z = 1,1); la calzada, de z = 1,1 a 8,1.
import '../piezas/chicago-fachada.js';
import '../piezas/chicago-coche.js';
import '../piezas/chicago-hidrante.js';
import '../piezas/chicago-bordillo.js';
import '../piezas/chicago-vias.js';
import '../piezas/tranvia.js';

const FACHADA = -4.2;

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'baldosa', color: '#b9b4a8', color2: '#aaa598', junta: '#7d786c', n: 4, metros: 3 } },
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 70, color: '#8a9ab8', semilla: 3 },
    { tipo: 'ciudad', distancia: 190, alto: 46, color: '#9a7a6c', semilla: 8 },
  ],
  marcas: {
    centro: [0, 0, -0.5],
    entrada: [-5.7, 0, -0.3],       // por donde llega (fuera de cuadro a la izquierda en los planos cerrados)
    farola: [0.6, 0, 0.35],         // al pie de la farola
    sheriff: [-1.2, 0, -0.4],       // a la izquierda del centro
    coche: [4.6, 0, 2.0],
    puerta: [0, 0, FACHADA],        // la puerta del hotel
    derecha: [1.9, 0, -0.5],
  },
  piezas: [
    // --- la calle: calzada, bordillos, vías del tranvía, charcos ---
    ['carretera', { en: [0, 0, 4.6], largo: 90, ancho: 7, aceras: false, color: '#6a6e78', raya: '#e9dfb8' }],
    ['chicago_bordillo', { en: [0, 0, 1.1], gira: 180, largo: 90 }],
    ['chicago_bordillo', { en: [0, 0, 8.1], largo: 90 }],
    ['chicago_vias', { en: [0, 0, 5.9], largo: 90 }],
    ['charco', { en: [-2.4, 0.035, 3.3], ancho: 2.4, fondo: 1.0, color: '#8fc2ee', borde: '#5a5a60' }],
    ['charco', { en: [1.2, 0.04, 6.6], ancho: 1.8, fondo: 0.8, color: '#8fc2ee', borde: '#5a5a60' }],

    // --- la línea de fachadas de ladrillo rojo (frente en z = −4,2) ---
    ['chicago_fachada', { id: 'hotel', en: [0, 0, FACHADA], tipo: 'hotel', ancho: 11, pisos: 3, color: '#c0392b', base: '#3f7f8a', encendidas: 0.1, fuerza: 0.5, semilla: 4, nombre: 'BOSTON HOTEL', bandera: 'HOTEL', vestibulo: 'LOBBY' }],
    ['chicago_fachada', { en: [-10.3, 0, FACHADA], tipo: 'tienda', ancho: 9.6, pisos: 2, color: '#b5452f', texto: 'LUNCH', rotulo: '#e23b3b', toldo: '#e23b3b', vitrina: '#ffd27a', escalera: true, encendidas: 0.1, semilla: 7 }],
    ['chicago_fachada', { en: [10.0, 0, FACHADA], tipo: 'tienda', ancho: 9, pisos: 4, color: '#c4502f', texto: 'LOANS', rotulo: '#1f5fa8', toldo: '#2a9d8f', vitrina: '#bff0a8', escalera: true, encendidas: 0.1, semilla: 11 }],
    ['chicago_fachada', { en: [-20.4, 0, FACHADA], tipo: 'tienda', ancho: 10.6, pisos: 4, color: '#a63a2c', texto: 'BARBER', rotulo: '#2456c8', toldo: '#f2c230', vitrina: '#ffe6a0', luz: false, encendidas: 0.1, semilla: 13 }],
    ['chicago_fachada', { en: [19.8, 0, FACHADA], tipo: 'tienda', ancho: 10.6, pisos: 2, color: '#b04632', texto: 'TAVERN', rotulo: '#d8322c', toldo: '#2a9d8f', vitrina: '#ffb86a', luz: false, encendidas: 0.1, semilla: 17 }],
    ['edificio', { en: [-31, 0, FACHADA - 6], ancho: 11.6, fondo: 12, pisos: 5, color: '#c0503a', ventana: '#3c5a8c', encendidas: 0.1, portal: false, semilla: 21 }],
    ['edificio', { en: [30.6, 0, FACHADA - 6], ancho: 11.6, fondo: 12, pisos: 6, color: '#a8503a', ventana: '#3c5a8c', encendidas: 0.1, portal: false, semilla: 22 }],

    // --- detrás: bloques de ladrillo de ocho a diez pisos ---
    ['edificio', { en: [-9, 0, -22], ancho: 14, pisos: 7, color: '#b84a34', ventana: '#3c5a8c', encendidas: 0.1, semilla: 3 }],
    ['edificio', { en: [9, 0, -24], ancho: 13, pisos: 8, color: '#c9a77a', ventana: '#3c5a8c', encendidas: 0.1, semilla: 5 }],
    ['edificio', { en: [-26, 0, -20], ancho: 12, pisos: 6, color: '#a8503a', ventana: '#3c5a8c', encendidas: 0.1, semilla: 6 }],
    ['edificio', { en: [26, 0, -21], ancho: 12, pisos: 7, color: '#c0503a', ventana: '#3c5a8c', encendidas: 0.1, semilla: 8 }],
    ['edificio', { en: [-14, 0, -40], ancho: 15, pisos: 9, color: '#b84a34', ventana: '#3c5a8c', encendidas: 0.1, semilla: 2 }],
    ['edificio', { en: [14, 0, -46], ancho: 16, pisos: 10, color: '#a8503a', ventana: '#3c5a8c', encendidas: 0.1, semilla: 4 }],

    // --- la acera: farolas de gas y atrezo ---
    ['farola', { id: 'farola', en: [2.1, 0, 0.35], gira: 180, brazo: 1.4, alto: 4.3, color: '#1f3a2e', colorLuz: '#ffe3a0', fuerza: 1.0, alcance: 8 }],
    ['farola', { en: [-9.5, 0, 0.35], gira: 180, alto: 4.3, color: '#1f3a2e', colorLuz: '#ffe3a0', fuerza: 0.8, alcance: 8 }],
    ['farola', { en: [12, 0, 0.35], gira: 180, alto: 4.3, color: '#1f3a2e', colorLuz: '#ffe3a0', fuerza: 0.8, alcance: 8 }],
    ['alfombra', { en: [0, 0.015, -2.75], ancho: 1.6, largo: 2.9, color: '#b3202c', borde: '#f2b83a', motivo: '#7a1f28' }],
    ['maceta', { en: [-1.85, 0, -3.75], alto: 1.4, color: '#3fae5a', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [1.85, 0, -3.75], alto: 1.4, color: '#3fae5a', tiesto: '#c9683f', semilla: 3 }],
    ['banco_calle', { en: [-3.6, 0, -3.55], color: '#b8854f' }],
    ['kiosco', { en: [-7.2, 0, -2.6], color: '#2a8f6f', toldo: '#f2c230', texto: 'NEWS' }],
    ['buzon', { en: [3.9, 0, -0.2], color: '#2f62c8', texto: 'U.S. MAIL' }],
    ['chicago_hidrante', { en: [-2.7, 0, 0.55] }],
    ['caja', { en: [7.0, 0, -3.5], tam: 0.8, tipo: 'madera' }],
    ['saco', { en: [7.9, 0, -3.3], alto: 0.75 }],
    ['cartel', { en: [-4.1, 2.7, FACHADA + 0.35], tipo: 'pared', texto: 'LAW OFFICE', ancho: 1.6, altoCartel: 0.55, fondo: '#f2c230', colorTexto: '#7a1f28' }],
    ['cartel', { en: [4.3, 2.7, FACHADA + 0.35], tipo: 'pared', texto: 'ROOMS', ancho: 1.4, altoCartel: 0.5, fondo: '#f6eedb', colorTexto: '#b3202c' }],
    ['barril', { en: [14.6, 0, -3.4], alto: 0.9, color: '#5d6a80' }],

    // --- tranvía en las vías y coches aparcados junto al bordillo ---
    ['tranvia', { id: 'tranvia', en: [-13, 0, 5.9] }],
    ['chicago_coche', { id: 'coche', en: [4.6, 0, 2.0], color: '#1c8a72' }],
    ['chicago_coche', { en: [-9.8, 0, 2.0], color: '#f2c230' }],
    ['chicago_coche', { en: [16, 0, 2.0], color: '#c23a2e' }],
  ],
  multitudes: {
    paseantes: {
      tipo: 'grupo', en: [-14, 0, -1.4], n: 4, zona: [4, 1.6], separa: 1.1, accion: 'quieto', mira: 'mezcla', semilla: 5, variantes: 4,
      base: { ropa: { color: '#3d6fb0', patron: 'traje' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'boina', 'gorra'], colores: ['#3d6fb0', '#c8642e', '#2f8f6a', '#9a3b32', '#d9b45a'] } },
    },
    esquina: {
      tipo: 'grupo', en: [13.5, 0, -1.2], n: 3, zona: [3, 1.4], separa: 1.1, accion: 'quieto', mira: 'mezcla', semilla: 9, variantes: 3,
      base: { ropa: { color: '#c8642e', patron: 'traje' }, sombrero: 'boina', variantes: { sombreros: ['sombrero', 'boina', 'gorra'], colores: ['#c8642e', '#2f8f6a', '#3d6fb0', '#d9b45a'] } },
    },
  },
  banco: {
    centro: [0, 0, -0.5],
    amplitud: 16,
    figurantes: [[-1.2, 0, -0.4], [0.3, 0, -0.4]],
    camaras: [
      { pos: [3.8, 2.2, 7.6], mira: [-1.2, 3.0, -2.0], focal: 22 },
      { a: 'figurante1', plano: 'medio', lado: 15, focal: 45 },
      { a: 'figurante2', plano: 'primer', lado: -12, focal: 50 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', focal: 40 },
      { a: [0.3, 1.2, -0.6], alto: 4.2, apunta: 0, focal: 35 },
    ],
  },
};
