// Plató «poker»: la mesa de póker de una taberna (Nueva Orleans, 1850). Interior pequeño, un solo charco de luz sobre el tapete.
import '../piezas/poker-cartas.js';
import '../piezas/poker-extras.js';

const MESA_Y = 0.77; // tapete

export default {
  luz: {
    base: 'interior_calido', puntuales: 2.0,
    sol: { az: 30, el: 55, color: [1.0, 0.8, 0.6], fuerza: 0.34 },
    ambiente: { cielo: [0.24, 0.17, 0.26], suelo: [0.14, 0.1, 0.2] },
    grado: { vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: 'tablones', y: -0.03 },
  sala: {
    ancho: 6, fondo: 6, alto: 3, pared: '#7d1a30', suelo: 'tablones', techo: '#3a2418',
    zocalo: '#5a3622', zocaloAlto: 0.95,
    huecos: [{ pared: 'fondo', x: 2.1, y: 0, ancho: 0.95, alto: 2.05 }],
  },
  fondos: [],
  marcas: {
    tahur: [-0.9, 0, 0.4], rival: [1.0, 0, -0.4], mesa: [0, 0, 0],
    fichas: [0.5, 0.76, 0], cartas: [-0.6, 0.78, 0.3],
  },
  piezas: [
    // alfombra y mesa
    ['alfombra', { en: [0, 0.015, 0], redonda: true, ancho: 3.6, largo: 3.6, color: '#25397a', borde: '#d9a23a', motivo: '#1a2a5e' }],
    ['mesa_simple', { en: [0, 0, 0], redonda: true, ancho: 1.9, alto: 0.75, mantel: '#1f7a46', color: '#6b4226', id: 'mesa' }],
    ['poker_tapete', { en: [0, 0, 0], radio: 0.88, y: 0.75, color: '#0c4a28' }],
    ['lampara', { en: [0, 3, 0], tipo: 'techo', alto: 1.1, color: '#d9a23a', fuerza: 3.7, alcance: 6.5, colorLuz: '#ffcf8a', id: 'lampara' }],
    // encima de la mesa
    ['monedas', { en: [0.5, MESA_Y, 0], tipo: 'monton', n: 46, radio: 0.05, semilla: 4, id: 'fichas' }],
    ['monedas', { en: [0.78, MESA_Y, -0.32], tipo: 'pilas', n: 18, radio: 0.05, semilla: 9 }],
    ['monedas', { en: [-0.22, MESA_Y, -0.45], tipo: 'pilas', n: 12, radio: 0.05, semilla: 2 }],
    ['fajos', { en: [0.12, MESA_Y, -0.55], n: 6, tam: 0.22, color: '#c9b98a', semilla: 2 }],
    ['fajos', { en: [-0.25, MESA_Y, 0.55], n: 3, tam: 0.2, color: '#d6c79a', semilla: 5, gira: 25 }],
    ['jarra', { en: [0.05, MESA_Y, 0.62], tipo: 'jarra', color: '#8a5a33', gira: 40 }],
    ['jarra', { en: [-0.95, MESA_Y, -0.1], tipo: 'copa', gira: 0 }],
    ['poker_cartas', { en: [-0.6, 0.78, 0.3], dx: 0.26, id: 'cartas' }],
    ['poker_cartas', { en: [0.28, MESA_Y + 0.0, 0.2], tumbada: true, alto: 0.2, abre: 8, gira: 20 }],
    // sillas alrededor
    ['silla', { en: [-1.75, 0, 0.15], gira: 80, color: '#7a4a2a' }],
    ['silla', { en: [1.8, 0, 0.55], gira: -78, color: '#7a4a2a' }],
    ['silla', { en: [0.25, 0, -1.5], gira: 6, color: '#7a4a2a' }],
    ['silla', { en: [-1.6, 0, 1.75], gira: 165, color: '#6b3d22' }],
    ['alfombra', { en: [0.1, 0.015, 2.25], ancho: 2.2, largo: 1.2, color: '#8a2a2a', borde: '#d9a23a', motivo: '#5a1a1a' }],
    ['cubo', { en: [-0.5, 0, 2.2], alto: 0.3, color: '#b8863a', agua: null }],
    ['saco', { en: [1.9, 0, 2.3], alto: 0.6, color: '#c9ab78' }],
    ['barril', { en: [1.75, 0, 1.9], alto: 0.8, gira: 20 }],
    // pared del fondo
    ['puerta_interior', { en: [2.1, 0, -3], color: '#4a2a18', marco: '#c9962f' }],
    ['cartel', { en: [2.1, 2.58, -2.97], tipo: 'pared', texto: 'SALOON', ancho: 1.3, altoCartel: 0.32, fondo: '#4a2a14', colorTexto: '#f2c230' }],
    ['poker_cuadro', { en: [-1.75, 1.85, -2.97], tipo: 'retrato', ancho: 0.8, alto: 1.0 }],
    ['poker_cuadro', { en: [-0.55, 2.2, -2.97], tipo: 'vapor', ancho: 0.62, alto: 0.46, marco: '#b87a2a' }],
    ['estante', { en: [0.55, 1.45, -2.97], ancho: 1.5, lleno: false }],
    ['poker_botellas', { en: [0.55, 1.45, -2.82], n: 7, sep: 0.2 }],
    ['estante', { en: [0.55, 1.95, -2.97], ancho: 1.5, lleno: false }],
    ['poker_botellas', { en: [0.45, 1.95, -2.82], n: 6, sep: 0.22 }],
    ['jarra', { en: [1.15, 1.95, -2.82], tipo: 'jarra', color: '#9a5a2a' }],
    ['espejo', { en: [-2.55, 1.7, -2.96], ancho: 0.6, alto: 0.9, marco: '#d9a23a' }],
    ['reloj_pared', { en: [1.05, 2.5, -2.96], radio: 0.22, hora: 11.9, anda: false, marco: '#5a3622' }],
    // pared izquierda: barra y barriles
    ['mesa', { en: [-2.6, 0, -1.1], gira: 90, largo: 2.4, ancho: 0.7, alto: 1.0, color: '#6b4226', mantel: '#a82f3a' }],
    ['poker_botellas', { en: [-2.6, 1.0, -0.4], n: 4, sep: 0.2 }],
    ['jarra', { en: [-2.6, 1.0, -1.3], tipo: 'anfora', color: '#b8663a', escala: 0.45 }],
    ['jarra', { en: [-2.6, 1.0, -1.75], tipo: 'copa' }],
    ['barril', { en: [-2.55, 0, -2.45], alto: 1.0 }],
    ['barril', { en: [-1.95, 0, -2.6], alto: 0.9, gira: 30 }],
    ['caja', { en: [-2.5, 0, 0.9], tam: 0.6, tipo: 'madera' }],
    ['poker_cuadro', { en: [-2.97, 1.9, -0.9], gira: 90, tipo: 'vapor', ancho: 0.8, alto: 0.6 }],
    // pared derecha
    ['cortina', { en: [2.97, 0, 0.2], gira: -90, ancho: 1.4, alto: 2.5, color: '#2a3f8a' }],
    ['taburete', { en: [2.6, 0, -1.4], color: '#6b4226' }],
    ['barril', { en: [2.6, 0, -2.4], alto: 0.95, gira: 60 }],
    ['candelabro', { en: [2.55, 0, 0.6], luz: false }],
    ['poker_vigas', {}],
    // humo
    ['poker_humo', { en: [0, 0, 0] }],
  ],
  banco: {
    centro: [0, 0.9, 0], amplitud: 5,
    figurantes: [[-0.9, 0, 0.4], [1.0, 0, -0.4]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -12, focal: 35 },
      { a: 'cartas', plano: 'detalle' },
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: 8 },
      { a: [0, 1.0, 0], alto: 4.5, lado: 28, altura: 12, focal: 30 },
    ],
  },
};
