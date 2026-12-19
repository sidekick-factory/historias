// tribunal — sala de juicios de Estados Unidos (Pittsburgh, EE. UU., 1981): paneles de madera, estrado del juez, banquillo con valla. NUEVO.
//
// Luz `amanecer` con el sol bajo entrando por dos ventanas altas de la pared derecha (sombra de sala activa): los charcos
// de luz caen sobre la alfombra y el banquillo. El centro queda libre para los personajes.
//
// MARCAS
//   juez         [0, 0.5, -3.3]     sobre el estrado (pies a la altura de la tarima, y = 0.5); tras la tribuna, que le llega a la cintura
//   presentador  [-1.0, 0, -0.6]    el banquillo; la valla baja queda delante (z = -0.1) y a sus lados
//   publico      [2.5, 0, 0.5]      los bancos de público (a la derecha, detrás de la barandilla)
//   centro       [0, 0, -1.2]       (también: balanza [-1.5, 1.28, -2.5], sello [0, 3.0, -4.47])
//
// IDS Y PARTES
//   estrado   (tarima, 5 × 2,8 m, alto 0,5)    tribuna (tribunal_tribuna)   balanza (balanza; partes.brazo gira en Z)
//   sello     (tribunal_sello)    banquillo (valla)    barandilla (valla)    reloj (reloj_pared)
import '../piezas/tribunal-estrado.js';
import reparto from '../reparto.js';

export default {
  luz: { base: 'amanecer', sol: { az: 62, el: 15, color: [1.0, 0.72, 0.42], fuerza: 1.5 } },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'tablones', color: '#8a4a1e' }, y: -0.03 },
  sala: {
    ancho: 10, fondo: 9, alto: 4.2, sombra: true,
    pared: { tipo: 'tablones', color: '#a8561f' }, suelo: { tipo: 'tablones', color: '#8f4a1c' }, techo: '#f0d9a8',
    zocalo: '#4e210d', zocaloAlto: 1.15,
    huecos: [
      { pared: 'fondo', x: 3.3, y: 1.7, ancho: 1.2, alto: 1.9, arco: true },
      { pared: 'der', x: 1.2, y: 1.9, ancho: 1.3, alto: 1.9, arco: true },
      { pared: 'der', x: 3.6, y: 1.9, ancho: 1.3, alto: 1.9, arco: true },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 28, base: -1, color: '#8a6aa8', bruma: 0.5 },
    { tipo: 'colinas', distancia: 180, alto: 34, base: -2, color: '#7a6aa8', bruma: 0.5 },
  ],
  marcas: {
    juez: [0, 0.5, -3.3],
    presentador: [-1.0, 0, -0.6],
    publico: [2.5, 0, 0.5],
    centro: [0, 0, -1.2],
    balanza: [-1.5, 1.28, -2.5],
    sello: [0, 3.0, -4.47],
  },
  piezas: [
    // --- pared del fondo: el estrado y lo que cuelga detrás ---
    ['tarima', { en: [0, 0, -3.1], ancho: 5.2, fondo: 2.8, alto: 0.5, color: '#9a5524', faldon: '#7b1a2c', id: 'estrado' }],
    ['tribunal_tribuna', { en: [0, 0.5, -2.2], largo: 3.6, id: 'tribuna' }],
    ['balanza', { en: [-1.5, 1.28, -2.5], alto: 0.72, id: 'balanza' }],
    ['libros', { en: [1.2, 1.28, -2.45], n: 4, semilla: 6 }],
    ['lampara', { tipo: 'mesa', en: [1.65, 1.28, -2.5], color: '#1f7d5b', fuerza: 0.9, alcance: 3 }],
    ['silla', { en: [0, 0.5, -4.0], escala: 1.35, color: '#7b1a2c' }],
    ['tribunal_sello', { en: 'sello', id: 'sello' }],
    ['cartel', { tipo: 'pared', en: [0, 3.75, -4.46], texto: 'JUSTICIA', ancho: 2.2, altoCartel: 0.36, fondo: '#1f3f9a', colorTexto: '#ffe9a8' }],
    ['estandarte', { en: [-2.2, 0.5, -4.0], mastil: true, ancho: 1.2, alto: 1.5, color: '#1f3f9a', color2: '#ffffff', emblema: 'estrella' }],
    ['estandarte', { en: [2.2, 0.5, -4.0], mastil: true, ancho: 1.2, alto: 1.5, color: '#c0392b', color2: '#ffffff', emblema: 'estrella' }],
    ['columna', { en: [-4.45, 0, -4.1], alto: 4.2, radio: 0.34, color: '#f1e6cf' }],
    ['columna', { en: [4.45, 0, -4.1], alto: 4.2, radio: 0.34, color: '#f1e6cf' }],
    ['cuadro', { en: [-3.4, 2.5, -4.46], ancho: 1.0, alto: 1.3, tipo: 'retrato', marco: '#f2c230', semilla: 4 }],
    ['ventana', { en: [3.3, 1.7, -4.49], ancho: 1.2, alto: 1.9, marco: '#f3e2b8', cortinas: '#c0392b' }],
    ['lampara', { tipo: 'techo', en: [-3.0, 4.2, -1.6], alto: 0.9, color: '#1f7d5b', fuerza: 1.4, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [3.0, 4.2, -1.6], alto: 0.9, color: '#1f7d5b', fuerza: 1.4, alcance: 6 }],

    // --- el banquillo del acusado: valla baja delante y a los lados ---
    ['alfombra', { en: [-0.3, 0.015, -1.2], ancho: 5.2, largo: 2.8, color: '#7a1f2e', borde: '#f2c230', motivo: '#4e1220' }],
    ['valla', { en: [-1.0, 0, -0.1], largo: 2.2, alto: 0.95, tipo: 'madera', color: '#c9783a', id: 'banquillo' }],
    ['valla', { en: [-2.1, 0, -0.75], gira: 90, largo: 1.4, alto: 0.95, tipo: 'madera', color: '#c9783a' }],
    ['valla', { en: [0.1, 0, -0.75], gira: 90, largo: 1.4, alto: 0.95, tipo: 'madera', color: '#c9783a' }],
    ['silla', { en: [-1.0, 0, -1.15], color: '#b5651d' }],

    // --- barandilla y público (a la derecha) ---
    ['valla', { en: [3.0, 0, -0.1], largo: 3.8, alto: 1.0, tipo: 'madera', color: '#c9783a', id: 'barandilla' }],
    ['banco_madera', { en: [1.9, 0, 0.7], largo: 1.8, color: '#b0642c' }],
    ['banco_madera', { en: [3.9, 0, 0.7], largo: 1.8, color: '#b0642c' }],
    ['banco_madera', { en: [1.9, 0, 1.9], largo: 1.8, color: '#b0642c' }],
    ['banco_madera', { en: [3.9, 0, 1.9], largo: 1.8, color: '#b0642c' }],
    ['reloj_pared', { en: [4.97, 3.7, -2.2], gira: -90, hora: 9.0, anda: false, radio: 0.34, color: '#fff9ea', marco: '#1f3f9a', id: 'reloj' }],
    ['ventana', { en: [4.98, 1.9, 1.2], gira: -90, ancho: 1.3, alto: 1.9, marco: '#f3e2b8', cortinas: '#c0392b' }],
    ['ventana', { en: [4.98, 1.9, 3.6], gira: -90, ancho: 1.3, alto: 1.9, marco: '#f3e2b8', cortinas: '#c0392b' }],

    // --- el lado izquierdo: mesa de la defensa y jurado ---
    ['mesa', { en: [-3.0, 0, -1.4], gira: 90, largo: 2.2, ancho: 0.8, color: '#a8561f' }],
    ['silla', { en: [-3.8, 0, -1.4], gira: 90, color: '#1f3f9a' }],
    ['silla', { en: [-3.8, 0, -2.1], gira: 90, color: '#1f3f9a' }],
    ['libros', { en: [-3.0, 0.78, -1.0], n: 5, semilla: 3 }],
    ['maletin', { en: [-3.1, 0.78, -1.8], color: '#5b2a10' }],
    ['banco_madera', { en: [-4.45, 0, 0.5], gira: 90, largo: 2.0, color: '#b0642c' }],
    ['banco_madera', { en: [-4.45, 0, 2.2], gira: 90, largo: 2.0, color: '#b0642c' }],
    ['estandarte', { en: [-4.2, 0, 3.4], mastil: true, ancho: 1.0, alto: 1.4, color: '#1f3f9a', color2: '#ffffff', emblema: 'estrella' }],
    ['planta', { en: [-4.5, 0, -3.5], alto: 1.5, semilla: 3 }],
    ['planta', { en: [4.5, 0, -3.4], alto: 1.4, semilla: 5 }],
  ],
  banco: {
    centro: [0, 0, -1.5], amplitud: 8,
    camaras: [
      // plano 24, medio del juez con el martillo, de frente
      { a: 'juez', plano: 'medio', lado: 0, focal: 40 },
      // plano 24, ráfaga al presentador en el banquillo (la valla delante)
      { a: 'presentador', plano: 'primer', lado: 8, focal: 40 },
      // general de la sala
      { a: [0, 1.5, -1.8], alto: 8.2, apunta: 0, lado: 0, altura: 5, focal: 30 },
    ],
    corto: {
      reparto,
      planos: [0, 1, 2].map((i) => ({
        plato: 'banco', de: i, desenfoque: 0,
        camara: [
          { a: 'juez', plano: 'medio', lado: 0, focal: 40, empuje: 0 },
          { a: 'presentador', plano: 'primer', lado: 8, focal: 40, empuje: 0 },
          { a: [0, 1.5, -1.8], alto: 8.2, apunta: 0, lado: 0, altura: 5, focal: 30, empuje: 0 },
        ][i],
        actores: {
          juez: { en: 'juez', pose: 'sostener', expresion: 'serio', objeto: 'martillo' },
          presentador: { en: 'presentador', pose: 'cruzados', expresion: 'triste' },
        },
      })),
    },
  },
};
