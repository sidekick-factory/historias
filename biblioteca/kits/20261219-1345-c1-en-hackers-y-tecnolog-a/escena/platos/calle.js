// Calle romana, Roma, 354 d. C.: callejón de casas de ladrillo con la casa de un senador
// Calle de 8 m de ancho en adoquín entre fachadas ocre y terracota (insulas con tiendas) y la domus del senador (rojo pompeyano,
// pórtico de mármol, puerta con cortina púrpura). Banderines cruzando la calle y, para el plano de la fiesta, el cartel «DEC 25».
// Luces: dia | atardecer. El fondo (z = −4) queda a unos 3 m de los actores: con planos medios y primeros se desenfoca solo.
import '../piezas/calle-fachada.js';
import '../piezas/calle-extras.js';

const ZF = -4; // z de las fachadas del fondo
export default {
  luz: 'dia',
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#d9b084' } },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 60, base: -3, color: '#a39a4a', color2: '#7f8f45', bruma: 0.25, semilla: 4 },
    { tipo: 'ciudad', distancia: 220, alto: 40, base: -2, color: '#e2a56a', color2: '#c9764a', bruma: 0.35, semilla: 3 },
  ],
  marcas: {
    centro: [0, 0, -1.2],
    sen: [-1.1, 0, -1.2],
    vec: [1.1, 0, -1.2],
    puerta: [-2.2, 0.3, -2.9],
    cartel: [1.0, 3.0, -3.9],
    puesto: [4.4, 0, -2.8],
  },
  piezas: [
    // --- fila del fondo: la domus del senador en el centro-izquierda, insulas a los lados
    ['calle_domus', { en: [-2.2, 0, ZF], id: 'domus', ancho: 8, fondo: 6, abierta: 62 }],
    ['calle_insula', { en: [-8.8, 0, ZF], ancho: 5.2, pisos: 3, color: '#eaa63a', ladrillo: '#c24a28', tejado: '#d6552c', toldo1: '#f2a900', toldo2: '#7b2d8e', semilla: 3, id: 'insulaA' }],
    ['calle_insula', { en: [4.6, 0, ZF], ancho: 5.6, pisos: 2, color: '#e5733c', ladrillo: '#b8421f', tejado: '#c8452a', toldo1: '#d92b2b', toldo2: '#f6e7b8', postigos: '#7b2d8e', semilla: 7, id: 'insulaB' }],
    ['calle_insula', { en: [12.0, 0, ZF], ancho: 5.4, pisos: 3, color: '#f0b94a', ladrillo: '#c24a28', tejado: '#d6552c', toldo1: '#ff7a1a', toldo2: '#f6e7b8', semilla: 11 }],
    ['calle_insula', { en: [-14.7, 0, ZF], ancho: 5.6, pisos: 2, color: '#d9693a', ladrillo: '#b8421f', tejado: '#c8452a', toldo1: '#f2a900', toldo2: '#d92b2b', semilla: 13 }],
    // --- segunda fila, más alta, que asoma por encima de los tejados
    ['calle_insula', { en: [-6, 0, -11], ancho: 6, pisos: 4, color: '#f2c46a', ladrillo: '#c24a28', tejado: '#c8452a', ropa: false, semilla: 21 }],
    ['calle_insula', { en: [3.5, 0, -12], ancho: 6.4, pisos: 4, color: '#e8894a', ladrillo: '#b8421f', tejado: '#d6552c', ropa: false, semilla: 23 }],
    ['calle_insula', { en: [13, 0, -13], ancho: 6, pisos: 5, color: '#f0b94a', ladrillo: '#c24a28', tejado: '#c8452a', ropa: false, semilla: 25 }],
    ['calle_insula', { en: [-16, 0, -12], ancho: 6, pisos: 4, color: '#f2c46a', ladrillo: '#c24a28', tejado: '#d6552c', ropa: false, semilla: 27 }],
    // --- lejos: templo, acueducto y cipreses por el hueco entre casas
    ['templo', { en: [18, 0, -30], ancho: 9, fondo: 12, alto: 5, columnas: 6, color: '#fff0d6', tejado: '#d6552c' }],
    ['calle_acueducto', { en: [-5, 0, -60], largo: 70, color: '#e8c58a' }],
    ['arbol', { en: [8.4, 0, -7], tipo: 'pino', alto: 9, color: '#3d8a3a', semilla: 2 }],
    ['arbol', { en: [9.6, 0, -9], tipo: 'pino', alto: 7, color: '#4c9f3e', semilla: 3 }],
    ['arbol', { en: [-12.5, 0, -8.5], tipo: 'pino', alto: 8, color: '#3d8a3a', semilla: 4 }],
    // --- acera de piedra al pie de las fachadas
    ['camino', { en: [-1, 0.02, ZF + 0.55], gira: 90, largo: 38, ancho: 1.1, textura: 'baldosa', color: '#f0d9a8', id: 'acera' }],
    // --- atrezo de la domus: antorchas, macetas, arbustos
    ['antorcha', { en: [-5.6, 0, -2.0], pie: true, fuerza: 2.4 }],
    ['antorcha', { en: [2.7, 0, -2.0], pie: true, fuerza: 2.4 }],
    ['maceta', { en: [-3.7, 0.3, -3.2], alto: 1.3, color: '#3f9d3a', tiesto: '#d6552c' }],
    ['maceta', { en: [-0.7, 0.3, -3.2], alto: 1.3, color: '#3f9d3a', tiesto: '#d6552c' }],
    ['arbusto', { en: [-6.4, 0, -3.3], alto: 1.2, flores: '#ff4d6d', semilla: 4 }],
    ['arbusto', { en: [2.2, 0, -3.3], alto: 1.2, flores: '#ffd23f', semilla: 5 }],
    ['estatua', { en: [-6.9, 0, -2.6], color: '#f1e4c6', alto: 3.2, espada: false }],
    // --- mercado de la derecha
    ['puesto', { en: [4.4, 0, -2.9], genero: 'fruta', color: '#d92b2b', color2: '#f6e7b8', id: 'puesto', semilla: 2 }],
    ['puesto', { en: [8.0, 0, -3.0], genero: 'telas', color: '#f2a900', color2: '#7b2d8e', semilla: 3 }],
    ['puesto', { en: [-9.0, 0, -2.9], genero: 'pan', color: '#7b2d8e', color2: '#f2c230', semilla: 4 }],
    ['barril', { en: [6.1, 0, -2.6], alto: 1, color: '#a9703c' }],
    ['barril', { en: [6.7, 0, -2.4], alto: 0.9, color: '#8a5a33' }],
    ['jarra', { en: [3.0, 0, -3.1], tipo: 'anfora', color: '#d6552c' }],
    ['jarra', { en: [3.5, 0, -3.3], tipo: 'anfora', color: '#e8894a' }],
    ['jarra', { en: [-7.7, 0, -3.3], tipo: 'anfora', color: '#d6552c' }],
    ['saco', { en: [5.9, 0, -3.1], alto: 0.8 }],
    ['caja', { en: [7.1, 0, -2.2], tam: 0.7, tipo: 'madera' }],
    ['banco_madera', { en: [-11.0, 0, -3.1], largo: 1.8 }],
    ['carro', { en: [-5.2, 0, -0.2], carga: 'heno', largo: 2.6 }],
    ['calle_fuente', { en: [9.5, 0, -0.5] }],
    ['enredadera', { en: [-10.3, 0, ZF + 0.02], ancho: 2.2, alto: 3.6, semilla: 2 }],
    ['hierba', { en: [-9.9, 0, -3.5], n: 20 }],
    ['charco', { en: [3.2, 0.015, -0.2], ancho: 1.2, fondo: 0.7 }],
    ['charco', { en: [-4.2, 0.015, 0.4], ancho: 1.1, fondo: 0.6 }],
    // --- banderines: una guirnalda entre dos mástiles al frente y dos que cruzan hasta las fachadas
    ['calle_mastil', { en: [-5.6, 0, 0.8], alto: 4.95 }],
    ['calle_mastil', { en: [5.0, 0, 0.8], alto: 4.95 }],
    ['banderines', { en: [-0.3, 4.75, 0.8], largo: 10.6, n: 24, caida: 0.75, id: 'banderines' }],
    ['banderines', { en: [-5.6, 4.75, -1.5], gira: 90, largo: 4.6, n: 10, caida: 0.5, colores: ['#f2c230', '#d92b2b', '#7b2d8e', '#ff7a1a', '#ffffff'] }],
    ['banderines', { en: [5.0, 4.75, -1.5], gira: 90, largo: 4.6, n: 10, caida: 0.5, colores: ['#d92b2b', '#f2c230', '#ff7a1a', '#7b2d8e', '#ffffff'] }],
    // --- cartel de fiesta: oculto en reposo (userData.reposo); el plano 23 lo enseña con piezas.cartelDic.visible = true
    ['calle_cartelfiesta', { en: [1.0, 3.0, -3.9], texto: 'DEC 25', ancho: 1.6, alto: 0.85, oculto: true, id: 'cartelDic' }],
  ],
  banco: {
    centro: [0, 1.2, -1.2], amplitud: 12,
    figurantes: [[-1.1, 0, -1.2], [1.1, 0, -1.2]],
    camaras: [
      { a: [0, 0.9, -1.2], plano: 'conjunto', lado: 0, altura: 4, focal: 32 },
      { a: 'figurante1', plano: 'primer', lado: -8, focal: 50 },
      { a: 'figurante2', plano: 'medio', lado: 6, focal: 50 },
      { a: 'figurante1', plano: 'medio', lado: -10, focal: 50 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0, focal: 40 },
      { a: [0, 1.6, -1.2], plano: 'conjunto', lado: 6, altura: 6, apunta: 0.5, focal: 28 },
      { a: ['figurante1', 'figurante2'], plano: 'medio', lado: -4, focal: 40 },
      { a: [0, 2.5, -2], alto: 14, lado: 20, altura: 6, focal: 28 },
      { a: [3, 2.0, -2], alto: 9, lado: -22, altura: 4, focal: 28 },
    ],
  },
};
