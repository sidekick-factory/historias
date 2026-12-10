// Plató «parque»: parque de ciudad en una tarde soleada. Banco al centro-izquierda (ana y luis), pasillo libre de
// x -2..5, z -2..3 para que corra luis hacia pepe (al fondo a la derecha). Verde, flores, cielo azul con nubes.
export default {
  luz: { base: 'dia', sol: { az: 70, el: 36, color: [1, 0.93, 0.78], fuerza: 1.25 }, grado: { saturacion: 1.12, contraste: 1.08 } },
  cielo: { nubes: 9, semilla: 4 },
  suelo: { textura: 'hierba', y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#5fae52', color2: '#7cc468', semilla: 3, bruma: 0.35 },
    { tipo: 'ciudad', distancia: 190, alto: 40, base: -2, color: '#9db4d6', semilla: 8, bruma: 0.4 },
    { tipo: 'bosque', distancia: 110, alto: 20, base: -1, color: '#3f9a4a', semilla: 2 },
  ],
  marcas: {
    banco: [-1, 0, 0],
    ana: [-1.6, 0, 0.2],
    luis: [-0.6, 0, 0.2],
    pepe: [4.5, 0, -1.5],
    centro: [1.5, 0, 0],
  },
  piezas: [
    // caminos de adoquín (pegados al suelo): paseo delante del banco y ramal hacia el fondo-derecha
    ['camino', { en: [0, 0.015, 4.6], largo: 30, ancho: 2.4, gira: 90, textura: 'adoquin', color: '#e0c9a6' }],
    ['camino', { en: [8.5, 0.016, -2.0], largo: 14, ancho: 2.2, textura: 'adoquin', color: '#e0c9a6' }],
    ['camino', { en: [-6.5, 0.016, -2.5], largo: 11, ancho: 2.0, textura: 'adoquin', color: '#e0c9a6' }],

    // el banco de la historia
    ['banco_calle', { en: [-1, 0, 0], id: 'banco', color: '#c9622e' }],
    ['arbusto', { en: [-1.0, 0, -0.95], alto: 1.0, flores: '#ff5d73', semilla: 21, id: 'seto_banco' }],
    ['arbusto', { en: [-2.7, 0, -0.9], alto: 0.9, color: '#3f9a4a', semilla: 22 }],
    ['arbusto', { en: [0.8, 0, -1.0], alto: 0.9, flores: '#ffd23f', semilla: 23 }],

    // farola y cartel
    ['farola', { en: [-3.6, 0, -0.6], luz: false, color: '#2a3a52', id: 'farola' }],
    ['cartel', { en: [6.8, 0, 3.4], gira: -12, texto: 'CITY PARK', tipo: 'poste', ancho: 1.8, fondo: '#2a7f4f', colorTexto: '#fff6dc', id: 'cartel' }],

    // árboles redondos: grandes atrás, medianos a los lados
    ['arbol', { en: [-6.4, 0, -5.0], alto: 7.0, semilla: 2, color: '#3f9a4a', id: 'arbol_banco' }],
    ['arbol', { en: [7.6, 0, -4.4], alto: 6.6, semilla: 4, color: '#4faa3c' }],
    ['arbol', { en: [2.4, 0, -8.2], alto: 8.0, semilla: 7, color: '#58b43a' }],
    ['arbol', { en: [-10.5, 0, -7.0], alto: 7.6, semilla: 9, color: '#3f9a4a' }],
    ['arbol', { en: [12.4, 0, -8.5], alto: 7.8, semilla: 11, color: '#4faa3c', frutos: '#ff8a3d' }],
    ['arbol', { en: [-8.6, 0, 6.4], alto: 6.0, semilla: 13, color: '#58b43a' }],
    ['arbol', { en: [11.0, 0, 5.8], alto: 6.4, semilla: 15, color: '#3f9a4a' }],

    // valla del fondo y setos
    ['valla', { en: [-3.5, 0, -6.2], largo: 6, tipo: 'estacas', alto: 1.0 }],
    ['valla', { en: [2.5, 0, -6.2], largo: 6, tipo: 'estacas', alto: 1.0 }],
    ['valla', { en: [8.6, 0, -6.2], largo: 6, tipo: 'estacas', alto: 1.0 }],
    ['arbusto', { fila: { desde: [-8, 0, -5.4], hasta: [-1.5, 0, -5.4], n: 4 }, alto: 1.2, flores: '#ff8fb8', semilla: 31 }],
    ['arbusto', { fila: { desde: [3.5, 0, -5.4], hasta: [11, 0, -5.4], n: 4 }, alto: 1.2, flores: '#ffffff', semilla: 36 }],

    // macizos de flores
    ['flores', { en: [-3.2, 0.02, -2.6], ancho: 2.2, n: 20, semilla: 17, colores: ['#ff5d73', '#ffd23f', '#ffffff'] }],
    ['flores', { en: [-0.2, 0.02, -3.0], ancho: 2.0, n: 18, semilla: 18, colores: ['#b06cff', '#ff9a3c', '#ffffff'] }],
    ['flores', { en: [-4.2, 0.02, 1.8], ancho: 2.0, n: 18, semilla: 3 }],
    ['flores', { en: [-6.4, 0.02, 0.2], ancho: 1.8, n: 16, semilla: 8, colores: ['#ff5d73', '#ffd23f', '#ff9a3c'] }],
    ['flores', { en: [-8.4, 0.02, -1.4], ancho: 1.6, n: 14, semilla: 6, colores: ['#b06cff', '#ffffff', '#ff8fb8'] }],
    ['flores', { en: [2.8, 0.02, -4.6], ancho: 2.2, n: 20, semilla: 5 }],
    ['flores', { en: [6.2, 0.02, -3.0], ancho: 1.8, n: 16, semilla: 9, colores: ['#ffd23f', '#ffffff', '#ff5d73'] }],
    ['flores', { en: [9.4, 0.02, 1.2], ancho: 2.0, n: 18, semilla: 12, colores: ['#b06cff', '#ff5d73', '#ffd23f'] }],
    ['flores', { en: [7.8, 0.02, 6.4], ancho: 2.0, n: 16, semilla: 14 }],

    // contraluz: arbustos sueltos y papelera en los bordes, sin tocar el pasillo
    ['arbusto', { en: [-11, 0, 1.5], alto: 1.4, semilla: 41 }],
    ['arbusto', { en: [11.8, 0, -1.8], alto: 1.4, flores: '#ff5d73', semilla: 42 }],
    ['arbusto', { en: [-6.8, 0, 5.2], alto: 1.0, flores: '#ffd23f', semilla: 43 }],
    ['arbusto', { en: [5.6, 0, 7.0], alto: 1.0, semilla: 44 }],
    ['banco_calle', { en: [8.6, 0, -3.6], gira: -25, color: '#2fa8a0' }],
    ['banco_calle', { en: [-8.4, 0, -4.6], gira: 20, color: '#3a6fd0' }],
    ['farola', { en: [10.2, 0, -2.2], gira: 180, luz: false, color: '#2a3a52' }],
    ['arbusto', { dispersa: { n: 10, zona: [-18, -14, 18, -8], semilla: 7, escala: [0.9, 1.6], separa: 2.5 } }],
    ['arbol', { dispersa: { n: 6, zona: [-22, -18, 22, -12], semilla: 5, escala: [0.9, 1.3], separa: 5 } }],
  ],
  banco: {
    centro: [1.5, 0.8, 0],
    amplitud: 14,
    figurantes: [[-1.6, 0, 0.2], [-0.6, 0, 0.2]],
    camaras: [
      { a: [-1.1, 0.9, 0.2], plano: 'americano', lado: 12 },
      { a: [1.8, 0.9, -0.5], plano: 'general', lado: 28, altura: 6 },
      { a: [2.0, 0.9, 0], plano: 'gran_general', lado: 30, altura: 20 },
    ],
  },
};
