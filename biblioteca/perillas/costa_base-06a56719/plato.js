// Costa tropical de Honduras, 1823: playa sucia, pantano, selva oscura. Sin construcciones.
export default {
  luz: {
    base: 'dia',
    niebla: { color: [0.52, 0.6, 0.52], cerca: 14, lejos: 150 },
    grado: { saturacion: 0.9, vineta: 0.3 },
  },
  cielo: { nubes: 8 },
  suelo: { textura: { tipo: 'tierra', color: '#a89468' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 130, base: -8, color: '#2f5a4a', bruma: 0.6 },
    { tipo: 'bosque', distancia: 120, alto: 40, base: -2, color: '#1f4a2a', color2: '#2d6a35', bruma: 0.3 },
  ],
  marcas: {
    orilla: [-4.2, 0, 4],
    playa: [-1.6, 0, 2],
    pantano: [3.2, 0, 1.5],
    selva: [0.6, 0, -4],
    centro: [0.8, 0, 0.5],
  },
  piezas: [
    // Mar al frente-izquierda
    ['mar', { en: [-10, 0, 40], id: 'mar' }],
    // Pantano a la derecha
    ['charco', { en: [5.5, 0.02, 0.5], ancho: 8, fondo: 7, id: 'pantano' }],
    ['juncos', { dispersa: { n: 14, zona: [2, -3, 9, 4], semilla: 3, libre: [[3.2, 1.5, 0.9]], separa: 1.1, escala: [0.9, 1.5] } }],
    ['nenufar', { en: [5, 0.03, 0.2] }],
    ['nenufar', { en: [6.5, 0.03, 1.8] }],
    ['tronco', { en: [-1, 0, -1.5], id: 'tronco' }],
    ['roca', { en: [-5.5, 0, 0.5], tam: 1.2, semilla: 2 }],
    ['roca', { en: [-2.8, 0, 3.2], tam: 0.7, semilla: 5 }],
    // Selva densa detrás
    ['arbol', { dispersa: { n: 22, zona: [-30, -22, 30, -7], semilla: 7, separa: 3.5, escala: [1.3, 2.4] }, tipo: 'redondo', color: '#1f5a2a' }],
    ['arbol', { dispersa: { n: 9, zona: [-24, -14, 24, -6], semilla: 11, separa: 4, escala: [1.2, 2] }, tipo: 'palmera', id: 'palmeras' }],
    ['arbol', { en: [-9, 0, -4], tipo: 'palmera', alto: 8, id: 'palmera' }],
    ['arbusto', { dispersa: { n: 12, zona: [-14, -9, 14, -3], semilla: 4, separa: 2, escala: [1.2, 2] }, }],
    ['hierba', { dispersa: { n: 14, zona: [-8, -2, 3, 6], semilla: 9, libre: [[-4.2, 4, 1], [-1.6, 2, 1], [0.8, 0.5, 1]], separa: 1.5 } }],
    ['arbol', { en: [11, 0, -2], tipo: 'redondo', alto: 8, color: '#2b6a2f', id: 'selva' }],
  ],
  banco: { centro: [0, 0, -2], amplitud: 14 },
};
