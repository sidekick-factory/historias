// Circo Máximo, Roma, 354 d. C.: pista de carreras con gradas, spina, obelisco, tarima y puerta de salida
import '../piezas/circo-grada.js';
import '../piezas/circo-spina.js';
import '../piezas/circo-pastel.js';
import '../piezas/circo-tiro.js';

// Geometría: la pista corre a lo largo de X (los carros van hacia +X); la cámara mira desde +Z.
// Gradas del fondo: frente en z = −13, 12 filas de 0,5 m de alto y 1 m de fondo sobre un podio de arcos de 3,5 m.
const GR = { z: -13, base: 3.5, filas: 12, esc: 0.5, dz: 1.0, z0: 0.8 };
const zFilas = GR.z - GR.z0 - (GR.filas * GR.dz) / 2;      // `en.z` de las multitudes (centro de la formación)

const ORO = '#f2c230';
const TOGAS = ['#f6f1e4', '#e23b6a', '#3d7fd9', '#8e4fe0', '#27b36a', '#ffffff', '#ff6fa8', '#2fc4e0', '#c0392b', '#f0e6ff'];
const publico = (cols, x, sem, accion = 'vitorea') => ({
  tipo: 'formacion', en: [x, GR.base, zFilas], filas: GR.filas, columnas: cols, separa: [0.9, GR.dz], escalon: GR.esc,
  accion, variantes: 8, semilla: sem, desorden: 0.2, tallas: 0.1,
  base: { ropa: { color: '#f6f1e4', patron: 'liso' }, sombrero: null, pelo: 'corto', variantes: { colores: TOGAS, pelos: ['corto', 'rizado', 'flequillo', 'largo', 'calvo', 'tupe'], sombreros: [null, null, null, 'gorro', 'corona'] } },
  estado: { expresion: 'risa' },
});

export default {
  luz: { base: 'dia', sol: { az: 62, el: 40 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'tierra', color: '#f2d9a4' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 70, base: -4, color: '#5bbd47', color2: '#3f9e5a', bruma: 0.2 },
    { tipo: 'ciudad', distancia: 250, alto: 38, base: -2, color: '#f0c9a0', color2: '#c8573a', luces: true, encendidas: 0.4, semilla: 4 },
  ],
  marcas: {
    centro: [0, 0, 0],
    tarima: [0, 0.6, 4.5],          // donde está de pie el personaje (sobre la tarima)
    pastel: [1.5, 0.6, 4.3],        // base de la mesa con el pastel
    carros: [-24, 0, 0.4],          // los tres carros arrancan escalonados (carro1 −16, carro2 −24, carro3 −32) rumbo a +X
    carro1: [-16, 0, -1.1], carro2: [-24, 0, 0.4], carro3: [-32, 0, 1.9],
    salida: [0, 0, -13.4],          // bajo el arco de la puerta del fondo
    puerta: [0, 0, -13.0],
    pista: [0, 0, 1.0],
    spina: [0, 1.06, -4],
  },
  piezas: [
    // ---- fondo: gradas, podio de arcos, puerta de salida ----
    ['circo_grada', { en: [0, 0, GR.z], ancho: 100, filas: GR.filas, esc: GR.esc, dz: GR.dz, base: GR.base, z0: GR.z0, id: 'gradas' }],
    ['circo_arcos', { en: [-27.5, 0, GR.z - 0.4], ancho: 45, alto: 3.1, n: 11, anchoArco: 2.1, altoArco: 2.3 }],
    ['circo_arcos', { en: [27.5, 0, GR.z - 0.4], ancho: 45, alto: 3.1, n: 11, anchoArco: 2.1, altoArco: 2.3 }],
    ['circo_arcos', { en: [0, 0, GR.z - 0.4], ancho: 10, alto: 3.1, n: 1, anchoArco: 3.2, altoArco: 2.8, panos: false, marco: true, id: 'arcoSalida' }],
    ['puerta', { en: [0, 0, GR.z - 0.5], ancho: 3.2, alto: 2.8, abierta: 100, color: '#7a3fc4', herraje: ORO, id: 'puertaSalida' }],
    ['brasero', { en: [-4.2, 0, GR.z + 1.0], luz: true, fuerza: 2.4, alcance: 11 }],
    ['brasero', { en: [4.2, 0, GR.z + 1.0], luz: true, fuerza: 2.4, alcance: 11 }],
    ['valla', { fila: { desde: [-18, 0, GR.z + 0.6], hasta: [-6.5, 0, GR.z + 0.6], n: 3 }, largo: 4, tipo: 'obra' }],
    ['valla', { fila: { desde: [6.5, 0, GR.z + 0.6], hasta: [18, 0, GR.z + 0.6], n: 3 }, largo: 4, tipo: 'obra' }],
    // banderines largos a lo largo del frente de las gradas
    ['banderines', { en: [-20, 5.2, GR.z + 0.5], largo: 20, n: 26, caida: 0.9 }],
    ['banderines', { en: [20, 5.2, GR.z + 0.5], largo: 20, n: 26, caida: 0.9 }],
    // extremos de la pista: fachada de las cárceres (arcos) y torres en las esquinas
    ['circo_arcos', { en: [-50.6, 0, -1], gira: 90, ancho: 26, alto: 6, grosor: 1.2, n: 6, anchoArco: 2.6, altoArco: 3.6, marco: true }],
    ['circo_arcos', { en: [50.6, 0, -1], gira: -90, ancho: 26, alto: 6, grosor: 1.2, n: 6, anchoArco: 2.6, altoArco: 3.6, marco: true }],
    ['torre', { en: [-50.6, 0, -13.5], cuadrada: true, radio: 3, alto: 14, tejado: '#d8264f', color: '#fff0d8', bandera: '#2456c8' }],
    ['torre', { en: [50.6, 0, -13.5], cuadrada: true, radio: 3, alto: 14, tejado: '#d8264f', color: '#fff0d8', bandera: '#2456c8' }],
    ['torre', { en: [-50.6, 0, 11.5], cuadrada: true, radio: 3, alto: 14, tejado: '#d8264f', color: '#fff0d8', bandera: '#1f9d55' }],
    ['torre', { en: [50.6, 0, 11.5], cuadrada: true, radio: 3, alto: 14, tejado: '#d8264f', color: '#fff0d8', bandera: '#1f9d55' }],
    // braseros del paso hacia la puerta
    ['brasero', { en: [-2.4, 0, -6.2], luz: true, fuerza: 2.4, alcance: 11 }],
    ['brasero', { en: [2.4, 0, -6.2], luz: true, fuerza: 2.4, alcance: 11 }],
    // florecillas sueltas por la arena
    ['flores', { dispersa: { n: 16, zona: [-40, 6.5, 40, 10], semilla: 11, libre: [[0, 8, 5]], separa: 3 }, ancho: 0.9, n: 7, colores: ['#ff3d7f', '#ffffff', '#b06cff', '#2fc4e0'] }],

    // ---- la spina (dos mitades con un paso en medio, por donde se sale a la puerta) ----
    ['circo_spina', { en: [-12.5, 0, -4], largo: 19, metas: 'izq', huevos: true, id: 'spinaIzq' }],
    ['circo_spina', { en: [12.5, 0, -4], largo: 19, metas: 'der', huevos: false, id: 'spinaDer' }],
    ['obelisco', { en: [6.3, 1.06, -4], alto: 11, color: '#e7a96b', id: 'obelisco' }],
    ['columna', { en: [-6.5, 1.06, -4], alto: 5.2, color: '#fff0d8' }],
    ['columna', { en: [11.5, 1.06, -4], alto: 5.2, color: '#fff0d8' }],
    ['estatua', { en: [-14, 1.06, -4], color: ORO, alto: 3.0 }],
    ['estatua', { en: [15.5, 1.06, -4], color: ORO, alto: 3.0 }],
    ['columna', { en: [-19.5, 1.06, -3.3], alto: 4.2, color: '#fff0d8' }],

    // ---- estandartes gigantes del sol y cuerdas de banderines ----
    ['estandarte', { en: [-4.6, 0, -2.4], mastil: true, escala: 3, ancho: 1.4, alto: 2.6, color: '#4b2bb0', color2: '#ffd23f', emblema: 'sol', id: 'estandarte' }],
    ['estandarte', { en: [9.6, 0, -2.4], mastil: true, escala: 3, ancho: 1.4, alto: 2.6, color: '#d8264f', color2: '#ffd23f', emblema: 'sol', id: 'estandarte2' }],
    ['estandarte', { en: [-24, 0, -2.4], mastil: true, escala: 2.4, ancho: 1.4, alto: 2.6, color: '#1f9d55', color2: '#ffd23f', emblema: 'sol' }],
    ['estandarte', { en: [25, 0, -2.4], mastil: true, escala: 2.4, ancho: 1.4, alto: 2.6, color: '#2456c8', color2: '#ffd23f', emblema: 'sol' }],
    ['banderines', { en: [2.5, 11.4, -2.3], largo: 14.2, n: 22, caida: 1.1 }],
    ['banderines', { en: [-14.3, 7.4, -2.3], largo: 19.4, n: 26, caida: 0.9 }],

    // ---- la tarima de la fiesta y el pastel ----
    ['tarima', { en: [0, 0, 4.5], escala: 1.2, color: '#7a3fc4', faldon: '#d8264f', id: 'estrado' }],
    ['alfombra', { en: [0, 0.62, 4.5], ancho: 3.6, largo: 2.6, color: '#d8264f', borde: ORO, motivo: '#6b2fb8' }],
    ['circo_pastel', { en: [1.5, 0.6, 4.3], id: 'pastel', escala: 1.1 }],
    ['cartel', { tipo: 'pared', texto: 'NACIMIENTO DEL SOL INVICTO', ancho: 4.6, altoCartel: 0.46, fondo: '#6b2fb8', colorTexto: '#ffe88a', en: [-0.2, 0.3, 6.35] }],
    ['brasero', { en: [-3.6, 0, 6.9], luz: true, fuerza: 2.6, alcance: 12 }],
    ['brasero', { en: [3.6, 0, 6.9], luz: true, fuerza: 2.6, alcance: 12 }],
    ['jarra', { en: [-2.2, 0.6, 5.2], tipo: 'anfora', color: '#d8264f' }],
    ['jarra', { en: [-2.5, 0.6, 3.6], tipo: 'anfora', color: '#2456c8' }],
    ['flores', { en: [-2.4, 0, 7.8], ancho: 1.8, n: 14, colores: ['#ff3d7f', '#ffffff', '#b06cff', '#2fc4e0'] }],
    ['flores', { en: [2.6, 0, 7.8], ancho: 1.8, n: 14, colores: ['#ff3d7f', '#ffffff', '#b06cff', '#2fc4e0'] }],

    // ---- los tres carros con sus caballos (los mueve la historia: tiro = carro + 3,7 en X) ----
    ['carro', { en: [-16, 0, -1.1], color: '#d8264f', id: 'carro1' }],
    ['circo_tiro', { en: [-12.3, 0, -1.1], color: '#f5efe2', color2: '#7a3b1e', arnes: '#d8264f', id: 'tiro1' }],
    ['carro', { en: [-24, 0, 0.4], color: '#2456c8', id: 'carro2' }],
    ['circo_tiro', { en: [-20.3, 0, 0.4], color: '#2a2030', color2: '#f5efe2', arnes: '#2456c8', id: 'tiro2' }],
    ['carro', { en: [-32, 0, 1.9], color: '#1f9d55', id: 'carro3' }],
    ['circo_tiro', { en: [-28.3, 0, 1.9], color: '#7a3b1e', color2: '#f5efe2', arnes: '#1f9d55', id: 'tiro3' }],

    // ---- fuera del circo: césped, casas de vecindad, templos y cipreses detrás de las gradas ----
    ['camino', { en: [0, 0.02, 49], gira: 90, largo: 260, ancho: 62, textura: 'hierba', color: '#58c040' }],
    ['camino', { en: [0, 0.03, 17.6], gira: 90, largo: 260, ancho: 1.6, textura: 'adoquin', color: '#e8a0c0' }],
    ['camino', { en: [0, 0.02, -1.1], gira: 90, largo: 100, ancho: 1.5, textura: 'tierra', color: '#e8b36a' }],
    ['camino', { en: [0, 0.02, 0.5], gira: 90, largo: 100, ancho: 1.5, textura: 'tierra', color: '#e8b36a' }],
    ['camino', { en: [0, 0.02, 2.1], gira: 90, largo: 100, ancho: 1.5, textura: 'tierra', color: '#e8b36a' }],
    ['camino', { en: [0, 0.03, 8.2], gira: 90, largo: 100, ancho: 0.3, textura: 'baldosa', color: '#ffffff' }],
    ['camino', { en: [0, 0.03, -7.2], gira: 90, largo: 100, ancho: 0.3, textura: 'baldosa', color: '#ffffff' }],
    ['camino', { en: [-8, 0.03, 0.5], largo: 19, ancho: 0.35, textura: 'baldosa', color: '#ffffff' }],
    ['flores', { fila: { desde: [-4.2, 0, 8.2], hasta: [-4.2, 0, 16.2], n: 4 }, ancho: 1.3, n: 10, colores: ['#ff3d7f', '#ffffff', '#b06cff', '#2fc4e0'] }],
    ['flores', { fila: { desde: [4.2, 0, 8.2], hasta: [4.2, 0, 16.2], n: 4 }, ancho: 1.3, n: 10, colores: ['#ff3d7f', '#ffffff', '#b06cff', '#2fc4e0'] }],
    ['camino', { en: [0, 0.02, -62], gira: 90, largo: 260, ancho: 70, textura: 'hierba', color: '#58c040' }],
    ['camino', { en: [-86, 0.02, -2], largo: 90, ancho: 70, textura: 'hierba', color: '#58c040' }],
    ['camino', { en: [86, 0.02, -2], largo: 90, ancho: 70, textura: 'hierba', color: '#58c040' }],
    ['edificio', { en: [-38, 0, -48], ancho: 16, fondo: 10, pisos: 6, color: '#f2a46f', ventana: '#5a2d6e', semilla: 2 }],
    ['edificio', { en: [-20, 0, -52], ancho: 14, fondo: 10, pisos: 7, color: '#ffd27a', ventana: '#7a2d3e', semilla: 5 }],
    ['templo', { en: [-4, 0, -60], escala: 2.4, color: '#fff0d8', tejado: '#d8264f' }],
    ['edificio', { en: [16, 0, -50], ancho: 15, fondo: 10, pisos: 6, color: '#f58aa6', ventana: '#5a2d6e', semilla: 8 }],
    ['edificio', { en: [34, 0, -47], ancho: 14, fondo: 10, pisos: 5, color: '#e9d26a', ventana: '#7a2d3e', semilla: 3 }],
    ['templo', { en: [48, 0, -58], escala: 2.0, color: '#fff0d8', tejado: '#2456c8' }],
    ['arbol', { fila: { desde: [-46, 0, -33], hasta: [46, 0, -33], n: 13 }, tipo: 'pino', alto: 14 }],
    ['arbol', { dispersa: { n: 10, zona: [-70, 30, 70, 50], semilla: 3, escala: [0.9, 1.4] }, tipo: 'palmera', alto: 8 }],
  ],
  multitudes: {
    publico: publico(54, 0, 7),
    publicoIzq: publico(28, -37.25, 8),
    publicoDer: publico(28, 37.25, 9),
  },
  banco: {
    centro: [0, 3, -2],
    amplitud: 20,
    figurantes: [[-0.5, 0.6, 4.4], [-8, 0, -13.4]],
    camaras: [
      { a: 'tarima', plano: 'gran_general', altura: 8, apunta: 0.5, focal: 35 },
      { a: 'tarima', plano: 'general', altura: 6, lado: 14, apunta: 0.7, focal: 35 },
      { pos: [-8, 0.9, 7], mira: [-17, 1.4, 0.4], focal: 28 },
      { a: [0, 2, -4], alto: 24, altura: 10, focal: 30 },
    ],
  },
};
