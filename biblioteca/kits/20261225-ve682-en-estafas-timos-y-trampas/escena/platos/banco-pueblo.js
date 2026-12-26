// banco-pueblo: la calle principal de un pueblo de Ohio (Oberlin, EE. UU., 1904) con el banco de ladrillo claro y pórtico, tiendas de fachada falsa y casas de madera.
import '../piezas/banco-pueblo-banco.js';
import '../piezas/banco-pueblo-casa.js';
import '../piezas/banco-pueblo-tienda.js';
import '../piezas/banco-pueblo-poste.js';
import '../piezas/banco-pueblo-abrevadero.js';
import '../piezas/banco-pueblo-iglesia.js';

export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: { textura: 'hierba' },
  fondos: [
    { tipo: 'colinas', distancia: 260, alto: 40, base: -2, color: '#6fae52', bruma: 0.35 },
    { tipo: 'bosque', distancia: 150, alto: 26, base: -1, bruma: 0.2 },
    { tipo: 'pueblo', distancia: 95, alto: 15, base: -0.5, luces: true, encendidas: 0.3 },
  ],
  marcas: {
    centro: [0, 0, -3],
    puerta_banco: [0, 0, -3.8],     // pie de la escalinata, delante de la puerta (la puerta queda 3,2 m más atrás, a y = 0,6)
    presidente: [-0.9, 0, -2.4],
    cassie: [1.2, 0, -1.4],
    calle: [0, 0, 2.5],
  },
  piezas: [
    // ---- suelo de la calle: acera, bordillo, calzada de tierra ----
    ['camino', { en: [0, 0.02, -3.7], gira: 90, largo: 110, ancho: 6.6, textura: 'sillares', color: '#e6d9bd' }],
    ['camino', { en: [0, 0.03, -0.55], gira: 90, largo: 110, ancho: 0.5, textura: 'sillares', color: '#a49b8d' }],
    ['camino', { en: [0, 0.02, 4.0], gira: 90, largo: 110, ancho: 8.0, textura: 'tierra', color: '#c49a62' }],
    ['camino', { en: [-6, 0.03, 4.0], gira: 90, largo: 10, ancho: 6, textura: 'tierra', color: '#a9794a' }],     // rodadas
    ['camino', { en: [0, 0.03, -7.8], gira: 90, largo: 110, ancho: 1.8, textura: 'tierra', color: '#a9bd78' }],

    // ---- el banco, con id ----
    ['pueblo_banco', { id: 'banco', en: [0, 0, -3.8] }],
    ['estandarte', { en: [5.9, 0, -2.2], mastil: true, ancho: 1.3, alto: 1.1, color: '#2456c8', color2: '#e23b3b', emblema: 'estrella' }],

    // ---- fila izquierda ----
    ['pueblo_tienda', { en: [-9.0, 0, -7.0], ancho: 6.4, alto: 6.2, color: '#4aa6a0', rotulo: '#7a1f2b', texto: 'GENERAL STORE', toldo: '#c8553d', semilla: 2 }],
    ['pueblo_casa', { en: [-17.0, 0, -9.2], ancho: 5.6, pisos: 2, color: '#e8b84a', postigos: '#2f6f5e', tejado: '#8a3b34', semilla: 3 }],
    ['pueblo_tienda', { en: [-24.4, 0, -7.0], ancho: 6.0, alto: 5.6, color: '#c9568a', rotulo: '#2b3558', texto: 'DRUGS', letras: '#fff2a8', toldo: '#2a9d8f', semilla: 4 }],
    ['pueblo_casa', { en: [-32.5, 0, -9.5], ancho: 5.2, pisos: 1, color: '#9cc46b', postigos: '#b5473a', tejado: '#5b6f95', porche: true, semilla: 5 }],

    // ---- fila derecha ----
    ['pueblo_casa', { en: [10.2, 0, -9.6], ancho: 5.8, pisos: 2, color: '#d9604d', postigos: '#fbf3df', tejado: '#4b5a7a', semilla: 6 }],
    ['pueblo_tienda', { en: [18.4, 0, -7.0], ancho: 6.6, alto: 6.0, color: '#4b74b8', rotulo: '#f2c230', texto: 'HARDWARE', letras: '#2b1f1a', toldo: '#e8b84a', semilla: 7 }],
    ['pueblo_casa', { en: [26.4, 0, -9.0], ancho: 5.4, pisos: 2, color: '#f0e2b6', postigos: '#3d7fd9', tejado: '#8a3b34', semilla: 8 }],
    ['pueblo_tienda', { en: [34.0, 0, -7.0], ancho: 6.0, alto: 5.8, color: '#8f4fb0', rotulo: '#fbf3df', texto: 'BAKERY', letras: '#7a1f2b', toldo: '#e23b3b', semilla: 9 }],

    // ---- segunda fila al fondo ----
    ['pueblo_casa', { en: [-9.5, 0, -22], ancho: 5.6, pisos: 2, color: '#f0c0a0', postigos: '#3f8f5a', tejado: '#6b4a5c', semilla: 11 }],
    ['pueblo_casa', { en: [12.5, 0, -23], ancho: 6.0, pisos: 2, color: '#a8cfe8', postigos: '#b5473a', tejado: '#7a3b2e', semilla: 12 }],
    ['pueblo_casa', { en: [0.5, 0, -26], ancho: 5.4, pisos: 1, color: '#ffe08a', postigos: '#2f6f5e', tejado: '#8a3b34', semilla: 13 }],

    ['pueblo_iglesia', { en: [4, 0, -27] }],

    // ---- árboles: bordillo, patios y fondo ----
    ['arbol', { en: [-5.6, 0, -1.2], alto: 7.5, color: '#4faa3c', semilla: 3 }],
    ['arbol', { en: [6.4, 0, -1.2], alto: 8, color: '#e8873a', semilla: 5 }],
    ['arbol', { en: [-13.5, 0, -1.2], alto: 7, color: '#6bb83c', semilla: 8 }],
    ['arbol', { en: [14.0, 0, -1.2], alto: 7.5, color: '#3f9a4a', semilla: 2 }],
    ['arbol', { en: [-21.5, 0, -1.2], alto: 7.5, color: '#f0b030', semilla: 4 }],
    ['arbol', { en: [22.5, 0, -1.2], alto: 7, color: '#4faa3c', semilla: 6 }],
    ['arbol', { en: [-4.5, 0, -15], alto: 9, color: '#3f9a4a', semilla: 7 }],
    ['arbol', { en: [5.5, 0, -16], alto: 10, color: '#6bb83c', semilla: 9 }],
    ['arbol', { en: [-14, 0, -18], alto: 9, color: '#e8873a', semilla: 10 }],
    ['arbol', { en: [19, 0, -18], alto: 9.5, color: '#4faa3c', semilla: 11 }],
    ['arbol', { en: [-26, 0, -17], alto: 9, color: '#3f9a4a', semilla: 12 }],

    // ---- farolas (charcos de luz) ----
    ['farola', { en: [-4.5, 0, -0.9], gira: 0 }],
    ['farola', { en: [4.7, 0, -0.9], gira: 180 }],
    ['farola', { en: [-11.2, 0, -0.9], gira: 0 }],
    ['farola', { en: [11.8, 0, -0.9], gira: 180 }],

    // ---- postes de telégrafo con hilos ----
    ['pueblo_poste', { en: [-27, 0, 0.2], vano: 18 }],
    ['pueblo_poste', { en: [-9, 0, 0.2], vano: 0 }],
    ['pueblo_poste', { en: [9, 0, 0.2], vano: 18 }],
    ['pueblo_poste', { en: [27, 0, 0.2], vano: 0 }],

    // ---- mobiliario de la acera y de la calle ----
    ['banco_calle', { en: [14.6, 0, -5.0], largo: 1.8 }],
    ['banco_calle', { en: [-3.1, 0, -0.9], largo: 1.6 }],
    ['buzon', { en: [3.2, 0, -1.0], texto: 'US MAIL' }],
    ['cartel', { en: [-8.2, 0, -0.35], gira: 0, tipo: 'poste', texto: 'FIRST ST', ancho: 1.1, altoCartel: 0.38, alto: 2.4, fondo: '#2a57c9' }],
    ['pueblo_abrevadero', { en: [-14.5, 0, 0.1] }],
    ['barril', { en: [-11.6, 0.15, -5.6], alto: 0.9 }],
    ['barril', { en: [-12.3, 0.15, -5.4], alto: 0.8 }],
    ['caja', { en: [-12.0, 0.15, -4.7], tam: 0.6, tipo: 'madera' }],
    ['saco', { en: [20.6, 0.15, -5.4] }],
    ['saco', { en: [21.2, 0.15, -5.0], tumbado: true }],
    ['caja', { en: [16.0, 0.15, -5.4], tam: [0.8, 0.6, 0.6], tipo: 'madera' }],
    ['carro', { en: [-7.4, 0, 5.2], carga: 'heno', largo: 2.6 }],
    ['carro', { en: [17, 0, 6.2], carga: 'barriles', largo: 2.4, color: '#7a4a2a' }],
    ['tocon', { en: [-9.4, 0, -11.6], alto: 0.5 }],

    // ---- patios: vallas, arbustos, flores ----
    ['valla', { en: [-16.4, 0, -7.9], tipo: 'estacas', largo: 8 }],
    ['valla', { en: [-33.0, 0, -7.9], tipo: 'estacas', largo: 8 }],
    ['valla', { en: [10.2, 0, -7.9], tipo: 'estacas', largo: 8 }],
    ['valla', { en: [26.4, 0, -7.9], tipo: 'estacas', largo: 8 }],
    ['arbusto', { en: [-19.6, 0, -8.6], flores: '#ff5d73', semilla: 3 }],
    ['arbusto', { en: [-14.2, 0, -8.6], flores: '#ffd23f', semilla: 4 }],
    ['arbusto', { en: [7.3, 0, -8.5], flores: '#ffffff', semilla: 5 }],
    ['arbusto', { en: [13.6, 0, -8.6], flores: '#b06cff', semilla: 6 }],
    ['arbusto', { en: [-4.2, 0, -7.6], semilla: 7, alto: 1.2 }],
    ['arbusto', { en: [4.2, 0, -7.6], semilla: 8, alto: 1.2 }],
    ['flores', { en: [-2.9, 0, -4.6], ancho: 1.1 }],
    ['flores', { en: [3.0, 0, -4.6], ancho: 1.1, colores: ['#ff8a3d', '#ffd23f', '#ffffff'] }],
    ['flores', { en: [-17.5, 0, -8.4], ancho: 1.4 }],
    ['flores', { en: [11.6, 0, -8.3], ancho: 1.4, colores: ['#ff5d73', '#ffffff'] }],
    ['hierba', { dispersa: { n: 40, zona: [-30, 8.5, 30, 9.5], semilla: 3, escala: [1.3, 2.2] } }],
    ['hierba', { dispersa: { n: 30, zona: [-30, -12.5, 30, -10], semilla: 5, escala: [1, 1.8], libre: [[0, -11, 5]] } }],
    ['arbusto', { dispersa: { n: 8, zona: [-34, 9, 34, 15], semilla: 4, escala: [1, 1.7] } }],
    ['arbol', { dispersa: { n: 7, zona: [-40, 12, 40, 22], semilla: 2, escala: [0.9, 1.4], separa: 7 } }],
  ],
  multitudes: {
    // la gente que huye en el plano 17: `desde` = segundo global en que arranca el plano; hasta entonces se queda quieta en su sitio.
    gente: { tipo: 'grupo', en: [-10.5, 0, -1.8], n: 11, zona: [8, 3.4], accion: 'marcha', mira: 'der', variantes: 8, semilla: 4,
      mueve: { vel: [3.6, 0, 0.5], desde: 37.2 },
      base: { ropa: { color: '#d9604d' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'gorra', 'boina', 'chistera', null], colores: ['#d9604d', '#3d7fd9', '#f0b030', '#6bb83c', '#8f4fb0', '#e8e2d0'] } },
      estado: { expresion: 'miedo', pose: 'arriba' } },
    gente2: { tipo: 'grupo', en: [10.5, 0, -1.9], n: 9, zona: [8, 3.2], accion: 'marcha', mira: 'izq', variantes: 8, semilla: 9,
      mueve: { vel: [-3.6, 0, 0.5], desde: 37.2 },
      base: { ropa: { color: '#3d7fd9' }, sombrero: 'gorra', variantes: { sombreros: ['sombrero', 'gorra', 'boina', 'chistera', null], colores: ['#e8b84a', '#d9604d', '#2a9d8f', '#f2f2f2', '#c9568a'] } },
      estado: { expresion: 'grito', pose: 'arriba' } },
  },
  banco: {
    centro: [0, 2.5, -5], amplitud: 14,
    figurantes: [[-0.9, 0, -2.4], [1.2, 0, -1.4]],
    camaras: [
      { a: [0, 3.0, -4.5], alto: 13, lado: 0, altura: 12, apunta: 0.5, focal: 30 },                 // general frontal (plano 13 al empezar)
      { a: [0.15, 1.2, -1.9], alto: 3.1, lado: 8, altura: 3, focal: 35 },                          // americano de presidente y cassie (plano 13 p106)
      { a: [0, 3.5, -6], alto: 13, lado: -12, altura: -9, apunta: 0.5, focal: 28 },                // general bajo (plano 17)
      { a: [0, 3, -8], alto: 24, lado: 28, altura: 8, focal: 30 },                                 // vista abierta oblicua: la calle
    ],
  },
};
