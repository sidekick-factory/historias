// calle — calle de ladrillo frente a los dos bancos de una ciudad pequeña (Muncie, Indiana, EE. UU., 1920): a la izquierda el banco nuevo
// de piedra clara con columnas; a la derecha el edificio viejo, sucio y vacío, con su cartel; tiendas de ladrillo a los lados.
// Planos 3 y 4 con luz `dia`; plano 23 con `amanecer` (fachada vieja de frente). Todo mira a +Z; la cámara va en el lado +Z.
//   Línea de fachadas z = −0,7 · acera de z = −0,7 a 3,1 · bordillo z = 3,1 · calzada de ladrillo de z = 3,2 a 10.
import '../piezas/calle-fachada.js';
import '../piezas/calle-viejo.js';
import '../piezas/calle-letrero.js';
import '../piezas/calle-coche.js';
import '../piezas/calle-bordillo.js';
import '../piezas/calle-hidrante.js';
import '../piezas/calle-poste.js';
import '../piezas/calle-reloj.js';
import '../piezas/calle-bandera.js';

const FV = -0.7;          // línea de fachadas
const XV = 4.3;           // centro del edificio viejo (7,2 m de ancho: de 0,7 a 7,9)
const XB = -5;            // centro del banco nuevo
const ZB = -5.7;          // centro del banco (la escalinata llega a z = −0,35)

export default {
  luz: 'dia',
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'ladrillo', color: '#c0583a', junta: '#6b3028', filas: 12, columnas: 5, metros: 2.4 } },
  fondos: [
    { tipo: 'ciudad', distancia: 260, alto: 60, color: '#9aa6c4', semilla: 3 },
    { tipo: 'ciudad', distancia: 150, alto: 38, color: '#b98874', semilla: 8 },
  ],
  marcas: {
    banco_nuevo: [XB, 0, 0.15],       // al pie de la escalinata del banco nuevo
    banco_viejo: [XV, 0, 0.05],       // ante la puerta del edificio viejo
    furgoneta: [-8.5, 0, 4.5],          // la furgoneta aparcada junto al bordillo, delante del banco nuevo
    acera: [0, 0, 1.5],               // centro de la acera
    casero: [5.7, 0, 0.35],           // junto a la puerta vieja, a su derecha
    estafador: [-1, 0, 1.5],          // primer término, en la acera
    salida: [XV, 0, 0.45],            // por donde sale el millonario del edificio viejo
  },
  piezas: [
    // --- el suelo: acera de cemento, bordillos, charcos ---
    ['camino', { en: [0, 0.015, 1.2], gira: 90, largo: 110, ancho: 3.8, textura: 'hormigon', color: '#e0d2ae' }],
    ['calle_bordillo', { en: [0, 0, 3.1], largo: 110, color: '#d4ccb6', cuneta: '#4a2f3a' }],
    ['calle_bordillo', { en: [0, 0, 10.2], gira: 180, largo: 110, color: '#d4ccb6', cuneta: '#4a2f3a' }],
    ['charco', { en: [3.4, 0.03, 6.4], ancho: 2.8, fondo: 1.1, color: '#6fb6ee', borde: '#7a3a30' }],
    ['charco', { en: [-14, 0.03, 8.2], ancho: 2.0, fondo: 0.9, color: '#6fb6ee', borde: '#7a3a30' }],

    // --- el banco nuevo: piedra clara, columnas, rótulo, bandera ---
    ['banco', { id: 'banco_nuevo', en: [XB, 0, ZB], ancho: 9, alto: 6.2, fondo: 7, columnas: 4, escalones: 3, color: '#f6edd2', texto: '', tejado: '#2d7a58', puerta: '#7a3418' }],
    ['cartel', { id: 'rotulo_banco', tipo: 'pared', en: [XB, 7.44, ZB + 3.74], texto: 'MERCHANTS NATIONAL BANK', ancho: 8.2, altoCartel: 0.74, fondo: '#1f3f8f', colorTexto: '#ffd45a' }],
    ['calle_bandera', { en: [-0.2, 0, 0.5], gira: 180, alto: 6 }],
    ['maceta', { en: [-10.9, 0, 0.1], alto: 1.5, color: '#2fb04e', tiesto: '#d9683a', semilla: 2 }],
    ['arbusto', { en: [-9.4, 0, -0.1], alto: 0.9, color: '#2f9a3e', flores: '#ff5d73', semilla: 3 }],
    ['arbusto', { en: [-0.6, 0, -0.1], alto: 0.9, color: '#2f9a3e', flores: '#ffd23f', semilla: 4 }],
    ['calle_reloj', { en: [-11.8, 0, 2.9], color: '#1f6a4e' }],

    // --- el edificio viejo: sucio, con su tablilla y los dos carteles ---
    ['calle_viejo', { id: 'fachada_vieja', en: [XV, 0, FV], ancho: 7.2, pisos: 1 }],
    ['cartel', { id: 'cartel_viejo', tipo: 'pared', en: [XV, 3.95, FV + 0.2], gira: [0, 0, -3], texto: 'SE RENTA', ancho: 3.2, altoCartel: 0.8, fondo: '#f6d13a', colorTexto: '#c0261f' }],
    ['calle_letrero', { id: 'cartel_banco', en: [XV, 4.08, FV + 0.19], texto: 'BANCO', ancho: 5.5, alto: 1.1, fondo: '#8a1f2c', colorTexto: '#ffd45a' }],
    ['caja', { en: [XV + 3.9, 0, FV + 0.5], tam: 0.8, tipo: 'madera' }],
    ['barril', { en: [XV + 4.6, 0, FV + 0.45], alto: 0.9, color: '#7a5030' }],
    ['banco_calle', { en: [2.2, 0, 0.0], color: '#b8854f' }],
    // pared medianera entre los dos edificios
    ['caja', { en: [0.35, 0, FV - 5.5], tam: [1.2, 8.4, 5.8], tipo: 'madera', color: '#7a3a2c' }],

    // --- tiendas de ladrillo a los lados (línea de fachadas) ---
    ['calle_fachada', { en: [-15.4, 0, FV], tipo: 'tienda', ancho: 9.2, pisos: 2, color: '#b5452f', texto: 'DRUGS', rotulo: '#1f6f8b', toldo: '#e23b3b', vitrina: '#ffd27a', encendidas: 0.1, semilla: 7, luz: false }],
    ['calle_fachada', { en: [-25.1, 0, FV], tipo: 'tienda', ancho: 9.6, pisos: 3, color: '#c97a3a', texto: 'HARDWARE', rotulo: '#2456c8', toldo: '#f2c230', vitrina: '#bff0a8', escalera: true, encendidas: 0.1, semilla: 11, luz: false }],
    ['calle_fachada', { en: [-34.4, 0, FV], tipo: 'tienda', ancho: 9, pisos: 2, color: '#a63a2c', texto: 'CAFE', rotulo: '#e23b3b', toldo: '#2a9d8f', vitrina: '#ffb86a', encendidas: 0.1, semilla: 13, luz: false }],
    ['calle_fachada', { en: [-44, 0, FV], tipo: 'tienda', ancho: 10, pisos: 3, color: '#b9552f', texto: 'SHOES', rotulo: '#7a1f9a', toldo: '#f2c230', vitrina: '#ffe6a0', encendidas: 0.1, semilla: 17, luz: false }],
    ['calle_fachada', { en: [12.6, 0, FV], tipo: 'tienda', ancho: 8.6, pisos: 3, color: '#c4602f', texto: 'DRY GOODS', rotulo: '#1f5fa8', toldo: '#2a9d8f', vitrina: '#ffd27a', escalera: true, encendidas: 0.1, semilla: 19, luz: true, fuerza: 1.2 }],
    ['calle_fachada', { en: [21.7, 0, FV], tipo: 'tienda', ancho: 9.4, pisos: 2, color: '#d9a05a', texto: 'LUNCH', rotulo: '#d8322c', toldo: '#e23b3b', vitrina: '#ffb86a', encendidas: 0.1, semilla: 23, luz: false }],
    ['calle_fachada', { en: [30.9, 0, FV], tipo: 'tienda', ancho: 8.6, pisos: 3, color: '#a8503a', texto: 'BARBER', rotulo: '#2456c8', toldo: '#f2c230', vitrina: '#bff0a8', encendidas: 0.1, semilla: 29, luz: false }],
    ['calle_fachada', { en: [40.4, 0, FV], tipo: 'tienda', ancho: 10, pisos: 2, color: '#b04632', texto: 'HOTEL', rotulo: '#7a1f28', toldo: '#2a9d8f', vitrina: '#ffcf7a', encendidas: 0.1, semilla: 31, luz: false }],

    // --- detrás: bloques de ladrillo, la torre de la iglesia y el depósito de agua ---
    ['edificio', { en: [-24, 0, -16], ancho: 12, fondo: 10, pisos: 5, color: '#b8503a', ventana: '#3c5a8c', semilla: 21, portal: false }],
    ['edificio', { en: [20, 0, -15], ancho: 12, fondo: 10, pisos: 6, color: '#d29a58', ventana: '#3c5a8c', semilla: 22, portal: false }],
    ['edificio', { en: [-38, 0, -22], ancho: 14, fondo: 12, pisos: 7, color: '#a8503a', ventana: '#3c5a8c', semilla: 24, portal: false }],
    ['edificio', { en: [40, 0, -22], ancho: 14, fondo: 12, pisos: 5, color: '#c0503a', ventana: '#3c5a8c', semilla: 25, portal: false }],
    ['torre', { en: [-1, 0, -30], cuadrada: true, radio: 2.8, alto: 24, color: '#d98a58', tejado: '#2d7a58', ventanas: 3, bandera: '#d02a2f' }],
    ['torre', { en: [30, 0, -26], radio: 3.2, alto: 15, color: '#c9c2b0', tejado: '#8a3a2a', ventanas: 0 }],

    // --- la calle: farolas, postes, hidrante, buzón, kiosco, árboles ---
    ['farola', { en: [-14.8, 0, 2.7], gira: 180, brazo: 1.3, alto: 4.4, color: '#1f3a2e', colorLuz: '#ffe3a0', fuerza: 1.0, alcance: 8 }],
    ['farola', { en: [8.9, 0, 2.7], gira: 180, brazo: 1.3, alto: 4.4, color: '#1f3a2e', colorLuz: '#ffe3a0', fuerza: 1.0, alcance: 8 }],
    ['calle_poste', { en: [11.2, 0, 2.95], cables: 1, largo: 28 }],
    ['calle_poste', { en: [-19.5, 0, 2.95], cables: -1, largo: 28 }],
    ['calle_hidrante', { en: [2.4, 0, 2.85] }],
    ['buzon', { en: [-3.7, 0, 2.7], color: '#2f62c8', texto: 'U.S. MAIL' }],
    ['kiosco', { en: [18.4, 0, 0.9], color: '#2a8f6f', toldo: '#f2c230', texto: 'NEWS' }],
    ['arbol', { en: [-17.6, 0, 2.9], alto: 5.6, tipo: 'redondo', color: '#3fae3c', semilla: 3 }],
    ['arbol', { en: [15.4, 0, 2.9], alto: 5.4, tipo: 'redondo', color: '#4faa3c', semilla: 5 }],
    ['arbol', { en: [27, 0, 2.9], alto: 5.8, tipo: 'redondo', color: '#2f9a3e', semilla: 7 }],
    ['arbol', { en: [-30, 0, 2.9], alto: 5.8, tipo: 'redondo', color: '#4faa3c', semilla: 9 }],

    // --- la mudanza del banco: muebles, cajas y la caja fuerte junto al bordillo ---
    ['caja_fuerte', { id: 'caja_fuerte', en: [-9.6, 0, 1.9], gira: 14, color: '#4a6aa8', oro: false }],
    ['caja', { en: [-8.2, 0, 2.2], tam: 0.85, tipo: 'madera' }],
    ['caja', { en: [-8.2, 0.85, 2.2], gira: 12, tam: 0.6, tipo: 'carton' }],
    ['caja', { en: [-7.2, 0, 2.5], tam: [0.9, 0.6, 0.7], tipo: 'carton' }],
    ['silla', { en: [-3.7, 0, 2.2], gira: -35, color: '#9a4a2a' }],
    ['saco', { en: [-4.5, 0, 2.5], alto: 0.7 }],

    // --- la calzada: la furgoneta de mudanza y coches de 1920 ---
    ['furgoneta', { id: 'furgoneta', en: [-8.5, 0, 4.5], color: '#d63a2a', rotulo: 'MUDANZAS', colorRotulo: '#1f4f9a' }],
    ['calle_coche', { en: [-17.5, 0, 4.4], color: '#2457b8' }],
    ['calle_coche', { en: [19, 0, 8.3], gira: 180, color: '#1c8a5e' }],
    ['calle_coche', { en: [-26, 0, 8.3], gira: 180, color: '#f2b82a' }],
  ],
  multitudes: {
    paseantes: {
      tipo: 'grupo', en: [-22, 0, 1.4], n: 4, zona: [5, 1.6], separa: 1.1, accion: 'quieto', mira: 'mezcla', semilla: 5, variantes: 4,
      base: { ropa: { color: '#3d6fb0', patron: 'traje' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'boina', 'gorra'], colores: ['#3d6fb0', '#c8642e', '#2f8f6a', '#9a3b32', '#d9b45a'] } },
    },
  },
  montar(plato) {
    // el cartel BANCO empieza oculto: el plano 23 lo muestra (y esconde SE RENTA con `piezas.cartel_viejo.visible = false`)
    const b = plato.piezas.cartel_banco;
    if (b) b.visible = false;
  },
  banco: {
    centro: [0, 0, 1.5],
    amplitud: 16,
    figurantes: [[-1, 0, 1.5], [5.7, 0, 0.35]],
    camaras: [
      // plano 3: medio-americano del estafador, con el banco y la furgoneta detrás
      { a: 'figurante1', plano: 'americano', lado: 42, focal: 28 },
      { pos: [1.4, 1.5, 4.6], mira: [-1.8, 1.7, 1.5], focal: 30 },
      // plano 3, ráfaga a la furgoneta (p26)
      { pos: [4.5, 1.3, 12.5], mira: [-8.2, 1.9, 3.5], focal: 36 },
      // plano 4: barrido al edificio viejo
      { pos: [-1.5, 1.7, 8.0], mira: [4.3, 2.6, -0.7], focal: 26 },
      // plano 4: americano con el casero ante la puerta
      { a: 'figurante2', plano: 'americano', lado: -8, focal: 36 },
      // plano 23: general de la fachada vieja de frente, con el letrero
      { pos: [4.3, 4.6, 12.8], mira: [4.3, 4.6, -0.7], focal: 35 },
    ],
  },
};
