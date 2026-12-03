// chicago — una calle de Chicago de noche, años veinte. Planos 11 (general), 12, 13, 14 (bajo la farola) y 18 (los tres
// timadores). La acera va de la línea de fachadas (z = −4,2) al bordillo (z = 1,1); la calzada, de z = 1,1 a 8,1.
// El Conde está bajo la farola, delante de la puerta del hotel; el sheriff llega corriendo desde la izquierda.
import '../piezas/chicago-fachada.js';
import '../piezas/chicago-coche.js';
import '../piezas/chicago-hidrante.js';
import '../piezas/chicago-bordillo.js';
import '../piezas/chicago-vias.js';

const FACHADA = -4.2;

export default {
  luz: {
    base: 'noche',
    sol: { az: 150, el: 40, color: [0.5, 0.66, 1.0], fuerza: 0.75 },
    ambiente: { cielo: [0.16, 0.24, 0.5], suelo: [0.12, 0.14, 0.3] },
    cielo: { arriba: '#081847', medio: '#15388a', horizonte: '#2f6cc0', estrellas: 1 },
    niebla: { color: '#22468c', cerca: 30, lejos: 230 },
    fondo: { tinte: '#3f6cc2', bruma: 0.35 },
    tarjeta: { dir: 0.6, amb: 2.9 },
    letrero: '#f3e6d6',
    grado: { exposicion: 1.12, saturacion: 1.2, contraste: 1.08, vineta: 0.22, resplandor: 1.0 },
  },
  cielo: { nubes: 5 },
  suelo: { textura: { tipo: 'baldosa', color: '#7c8398', color2: '#737a8f', junta: '#474a5c', n: 4, metros: 3 } },
  fondos: [
    { tipo: 'ciudad', distancia: 300, alto: 80, color: '#2b4c94', luces: true, encendidas: 0.4, semilla: 3 },
    { tipo: 'ciudad', distancia: 190, alto: 52, color: '#35589e', luces: true, encendidas: 0.45, semilla: 8 },
  ],
  marcas: {
    conde: [0.3, 0, -0.4],          // bajo la farola, delante de la puerta del hotel
    sheriff: [-1.2, 0, -0.4],       // frente al Conde, a 1,5 m, a su izquierda en pantalla
    entrada: [-5.7, 0, -0.3],       // por donde llega corriendo (fuera de cuadro a la izquierda en los planos cerrados)
    timador1: [-0.65, 0, -0.7],     // a la izquierda del Conde
    timador2: [1.25, 0, -0.7],      // a la derecha del Conde
    farola: [0.6, 0, 0.35],         // al pie de la luz (la cabeza está a 4,2 m)
    hotel: [0, 0, FACHADA],         // la puerta del hotel
    coche: [4.6, 0, 2.0],
    centro: [0, 0, -0.5],
  },
  piezas: [
    // --- la calle: calzada, bordillos, charcos ---
    ['carretera', { en: [0, 0, 4.6], largo: 90, ancho: 7, aceras: false, color: '#3f4357', raya: '#e9dfb8' }],
    ['chicago_bordillo', { en: [0, 0, 1.1], gira: 180, largo: 90 }],
    ['chicago_bordillo', { en: [0, 0, 8.1], largo: 90 }],
    ['chicago_vias', { en: [0, 0, 5.9], largo: 90 }],
    ['charco', { en: [-2.4, 0.035, 3.3], ancho: 2.4, fondo: 1.0, color: '#5f8fe0', borde: '#353a50' }],
    ['charco', { en: [1.2, 0.04, 6.6], ancho: 1.8, fondo: 0.8, color: '#5f8fe0', borde: '#353a50' }],
    ['charco', { en: [-3.0, 0.012, -1.9], ancho: 1.4, fondo: 0.6, color: '#7aa0e6', borde: '#7d7c80' }],

    // --- la línea de fachadas (frente en z = −4,2) ---
    ['chicago_fachada', { id: 'hotel', en: [0, 0, FACHADA], tipo: 'hotel', ancho: 11, pisos: 3, color: '#b0452f', base: '#3f7f8a', encendidas: 0.55, fuerza: 1.2, semilla: 4 }],
    ['chicago_fachada', { en: [-10.3, 0, FACHADA], tipo: 'tienda', ancho: 9.6, pisos: 2, color: '#3f7a6e', texto: 'DINER', rotulo: '#e23b3b', toldo: '#e23b3b', vitrina: '#ffd27a', escalera: true, encendidas: 0.5, semilla: 7 }],
    ['chicago_fachada', { en: [10.0, 0, FACHADA], tipo: 'tienda', ancho: 9, pisos: 4, color: '#c98a3a', texto: 'PAWN SHOP', rotulo: '#1f5fa8', toldo: '#2a9d8f', vitrina: '#bff0a8', escalera: true, encendidas: 0.4, semilla: 11 }],
    ['chicago_fachada', { en: [-20.4, 0, FACHADA], tipo: 'tienda', ancho: 10.6, pisos: 4, color: '#8f3a2c', texto: 'BARBER', rotulo: '#2456c8', toldo: '#f2c230', vitrina: '#ffe6a0', luz: false, encendidas: 0.5, semilla: 13 }],
    ['chicago_fachada', { en: [19.8, 0, FACHADA], tipo: 'tienda', ancho: 10.6, pisos: 2, color: '#2f6f8f', texto: 'JAZZ CLUB', rotulo: '#d8322c', toldo: '#e23b3b', vitrina: '#ffb86a', luz: false, encendidas: 0.6, semilla: 17 }],
    ['edificio', { en: [-31, 0, FACHADA - 6], ancho: 11.6, fondo: 12, pisos: 5, color: '#c7a271', ventana: '#2a3f78', encendidas: 0.45, portal: false, semilla: 21 }],
    ['edificio', { en: [30.6, 0, FACHADA - 6], ancho: 11.6, fondo: 12, pisos: 6, color: '#9f5a3a', ventana: '#2a3f78', encendidas: 0.45, portal: false, semilla: 22 }],

    // --- detrás: edificios medianos y rascacielos de los años veinte ---
    ['edificio', { en: [-9, 0, -22], ancho: 14, pisos: 9, color: '#d9b06a', ventana: '#26386e', encendidas: 0.4, semilla: 3 }],
    ['edificio', { en: [9, 0, -24], ancho: 13, pisos: 11, color: '#7f97b3', ventana: '#26386e', encendidas: 0.4, semilla: 5 }],
    ['edificio', { en: [-26, 0, -20], ancho: 12, pisos: 8, color: '#b4673f', ventana: '#26386e', encendidas: 0.35, semilla: 6 }],
    ['edificio', { en: [26, 0, -21], ancho: 12, pisos: 10, color: '#d4c3a0', ventana: '#26386e', encendidas: 0.35, semilla: 8 }],
    ['rascacielos', { en: [-13, 0, -42], ancho: 15, pisos: 30, color: '#e3d3ae', cristal: '#2b3e78', encendidas: 0.35, colorLuz: '#ffe08a', aguja: false, semilla: 2 }],
    ['rascacielos', { en: [14, 0, -56], ancho: 16, pisos: 32, color: '#c9733f', cristal: '#2b3e78', encendidas: 0.3, colorLuz: '#ffe08a', semilla: 4 }],
    ['rascacielos', { en: [-2, 0, -82], ancho: 18, pisos: 36, color: '#f0e6cf', cristal: '#2b3e78', encendidas: 0.3, colorLuz: '#fff2b8', semilla: 6 }],
    ['rascacielos', { en: [-44, 0, -70], ancho: 16, pisos: 24, color: '#4f9a95', cristal: '#24386e', encendidas: 0.3, colorLuz: '#ffe08a', aguja: false, semilla: 7 }],
    ['rascacielos', { en: [42, 0, -66], ancho: 15, pisos: 28, color: '#dab56a', cristal: '#24386e', encendidas: 0.3, colorLuz: '#ffe08a', semilla: 9 }],

    // --- la acera: la farola de la escena y lo que hay alrededor ---
    ['farola', { id: 'farola', en: [2.1, 0, 0.35], gira: 180, brazo: 1.4, alto: 4.3, color: '#22273a', colorLuz: '#ffcf7a', fuerza: 3.0, alcance: 11 }],
    ['farola', { en: [-9.5, 0, 0.35], gira: 180, alto: 4.3, color: '#22273a', colorLuz: '#ffcf7a', fuerza: 2.4, alcance: 10 }],
    ['farola', { en: [12, 0, 0.35], gira: 180, alto: 4.3, color: '#22273a', colorLuz: '#ffcf7a', fuerza: 2.2, alcance: 10 }],
    ['alfombra', { en: [0, 0.015, -2.75], ancho: 1.6, largo: 2.9, color: '#b3202c', borde: '#f2b83a', motivo: '#7a1f28' }],
    ['maceta', { en: [-1.85, 0, -3.75], alto: 1.4, color: '#3fae5a', tiesto: '#c9683f', semilla: 2 }],
    ['maceta', { en: [1.85, 0, -3.75], alto: 1.4, color: '#3fae5a', tiesto: '#c9683f', semilla: 3 }],
    ['banco_calle', { en: [-3.6, 0, -3.55], color: '#b8854f' }],
    ['kiosco', { en: [-7.2, 0, -2.6], color: '#2a8f6f', toldo: '#f2c230', texto: 'NEWS' }],
    ['fardo', { en: [-5.8, 0, -1.9], n: 2, color: '#efe6cf', semilla: 3 }],
    ['buzon', { en: [3.9, 0, -0.2], color: '#2f62c8', texto: 'U.S. MAIL' }],
    ['chicago_hidrante', { en: [-2.7, 0, 0.55] }],
    ['caja', { en: [7.0, 0, -3.5], tam: 0.8, tipo: 'madera' }],
    ['caja', { en: [7.15, 0.8, -3.45], tam: 0.6, tipo: 'madera', gira: 14 }],
    ['saco', { en: [7.9, 0, -3.3], alto: 0.75 }],
    ['cartel', { en: [-4.1, 2.7, FACHADA + 0.35], tipo: 'pared', texto: 'JAZZ TONIGHT', ancho: 1.6, altoCartel: 0.55, fondo: '#f2c230', colorTexto: '#7a1f28' }],
    ['cartel', { en: [4.3, 2.7, FACHADA + 0.35], tipo: 'pared', texto: 'ROOMS $2', ancho: 1.4, altoCartel: 0.5, fondo: '#f6eedb', colorTexto: '#b3202c' }],
    ['barril', { en: [14.6, 0, -3.4], alto: 0.9, color: '#5d6a80' }],

    // --- los coches aparcados junto al bordillo ---
    ['chicago_coche', { id: 'coche', en: [4.6, 0, 2.0], color: '#1c8a72' }],
    ['chicago_coche', { en: [-9.8, 0, 2.0], color: '#f2c230', taxi: true }],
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
    figurantes: [[-1.2, 0, -0.4], [0.3, 0, -0.4]],   // figurante1 = el sheriff, figurante2 = el Conde
    camaras: [
      { pos: [3.8, 2.2, 7.6], mira: [-1.2, 3.0, -2.0], focal: 22 },                           // 11: general de la calle
      { a: 'figurante1', plano: 'medio', lado: 15, focal: 45 },                                // 12: medio al sheriff
      { a: 'figurante2', plano: 'primer', lado: -12, focal: 50 },                              // 13: primer plano del Conde
      { a: ['figurante1', 'figurante2'], plano: 'americano', focal: 40 },                      // 14: americano a dos
      { a: [0.3, 1.2, -0.6], alto: 4.2, apunta: 0, focal: 35 },                               // 18: americano a tres
    ],
  },
};
