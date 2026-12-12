// Campamento francés de invierno suave, Brünn (Moravia), 1805. Atardecer: fuego cálido, sombras violeta.
// Sin verde saturado (Napoleón es el único verde). Los enemigos llenan el fondo en z ≈ -26.
import '../piezas/campo-bandera.js';
import '../piezas/campo-caballete.js';

const AZUL = '#2a4db0', BLANCO = '#f3efe4';

export default {
  luz: { base: 'atardecer', grado: { vineta: 0.26 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'hierba', color: '#c4a85a' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 120, base: -6, color: '#8a7aa8', bruma: 0.35 },
    { tipo: 'colinas', distancia: 300, alto: 50, base: -3, color: '#b79a62', color2: '#9c7f6e', bruma: 0.2 },
    { tipo: 'bosque', distancia: 140, alto: 14, base: -1, color: '#4f6350', bruma: 0.3 },
  ],
  marcas: {
    napoleon: [0, 0, 2],
    mesa: [-2.5, 0, -1],
    hoguera: [0, 0, 1],
    fila_enemiga: [0, 0, -26],
    tienda_centro: [0, 0, -7],
  },
  piezas: [
    // camino de tierra pisada y claro del campamento
    ['camino', { en: [0, 0.015, -8], largo: 24, ancho: 3.2, textura: 'tierra', color: '#a98558' }],
    ['alfombra', { en: [0, 0.02, 0.5], ancho: 5.5, largo: 5, redonda: true, color: '#8e6b4a', borde: '#8e6b4a', motivo: '#8e6b4a' }],

    // tres tiendas de rayas azules y blancas en semicírculo (el centro se deja libre para ver al fondo)
    ['tienda', { en: [-6.6, 0, -4.2], gira: 25, radio: 2.0, alto: 3.4, color: BLANCO, color2: AZUL, id: 'tienda1' }],
    ['tienda', { en: [6.4, 0, -4.8], gira: -25, radio: 2.0, alto: 3.4, color: BLANCO, color2: AZUL, id: 'tienda2' }],
    ['tienda', { en: [-3.2, 0, -10.5], gira: 12, radio: 2.2, alto: 3.7, color: BLANCO, color2: AZUL, id: 'tienda3' }],
    ['tienda', { en: [11, 0, -9], gira: -35, radio: 1.7, alto: 3.0, color: BLANCO, color2: AZUL }],

    // la hoguera, la mesa del mapa y el atrezo
    ['hoguera', { en: [0, 0, 1], id: 'hoguera', fuerza: 3.2, alcance: 11 }],
    ['mesa', { en: [-2.5, 0, -1], gira: 8, largo: 1.9, ancho: 1.0, id: 'mesa' }],
    ['cuadro', { en: [-2.5, 0.8, -1], gira: [-90, 8, 0], ancho: 1.35, alto: 0.85, tipo: 'mapa', semilla: 5, marco: '#5b3a29' }],
    ['vela', { en: [-1.75, 0.78, -1.15], luz: false, alto: 0.25 }],
    ['jarra', { en: [-3.15, 0.78, -0.75], tipo: 'jarra' }],
    ['libros', { en: [-3.0, 0.78, -1.5], n: 3 }],
    ['taburete', { en: [-3.8, 0, -0.3], gira: 40 }],
    ['campo_caballete', { en: [-5.0, 0, -1.6], gira: 22, id: 'caballete' }],
    ['tocon', { en: [-1.9, 0, 1.8], alto: 0.42 }],
    ['tocon', { en: [2.0, 0, 2.3], alto: 0.46, radio: 0.34 }],
    ['tronco', { en: [2.2, 0, 0.1], gira: [0, 70, 0], largo: 2.0 }],

    // suministros: barriles, fardos, cajas
    ['barril', { en: [3.9, 0, -2.6], color: '#9a6535' }],
    ['barril', { en: [4.7, 0, -2.2], alto: 0.9, color: '#b3763f' }],
    ['barril', { en: [4.2, 0, -1.6], alto: 1.0, color: '#8a5a33' }],
    ['barril', { en: [-8.6, 0, -1.8], color: '#a9703c' }],
    ['fardo', { en: [3.2, 0, -3.4], n: 4, color: '#d9b98a', semilla: 2 }],
    ['fardo', { en: [-4.4, 0, -3.0], n: 3, color: '#cfa970', semilla: 4 }],
    ['fardo', { en: [8.0, 0, -2.0], n: 3, semilla: 7 }],
    ['caja', { en: [5.2, 0, -3.3], tam: [0.9, 0.7, 0.7], tipo: 'madera', gira: 15 }],
    ['caja', { en: [5.4, 0.7, -3.2], tam: 0.6, tipo: 'madera', gira: 30 }],
    ['carro', { en: [-9.6, 0, -4.2], carga: 'heno', largo: 2.6, gira: 14 }],
    ['canon', { en: [7.5, 0, -0.4], gira: -18 }],
    ['armero', { en: [-6.8, 0, -7.0], gira: 10 }],
    ['valla', { en: [-12, 0, -2.0], largo: 5, gira: [0, 12, 0] }],

    // bandera tricolor y estandartes
    ['campo_bandera', { en: [1.9, 0, -4.2], id: 'bandera_campo' }],
    ['antorcha', { en: [-4.0, 0, 1.6], pie: true, fuerza: 1.4, alcance: 6 }],
    ['antorcha', { en: [4.4, 0, 1.0], pie: true, fuerza: 1.4, alcance: 6 }],

    // hogueras de lejos (sin luz puntual) y roca
    ['hoguera', { en: [-13, 0, -14], luz: false, tam: 0.9 }],
    ['hoguera', { en: [14, 0, -17], luz: false, tam: 0.9 }],
    ['roca', { en: [-7.6, 0, 2.6], tam: 0.8, semilla: 3, color: '#9b92a8' }],
    ['roca', { en: [7.4, 0, 3.0], tam: 0.6, semilla: 5, color: '#a39aae' }],
    ['roca', { en: [10, 0, -6.8], tam: 1.2, semilla: 8, color: '#9b92a8' }],

    // pinos en los bordes y al fondo
    ['arbol', { dispersa: { n: 12, zona: [-34, -22, -12, 8], semilla: 4, separa: 5, escala: [0.9, 1.5] }, tipo: 'pino', color: '#4e6652' }],
    ['arbol', { dispersa: { n: 12, zona: [12, -22, 34, 8], semilla: 9, separa: 5, escala: [0.9, 1.5] }, tipo: 'pino', color: '#566a52' }],
    ['arbol', { dispersa: { n: 14, zona: [-40, -48, 40, -33], semilla: 11, separa: 4, escala: [1.0, 1.8] }, tipo: 'pino', color: '#465c4e' }],
    ['arbusto', { dispersa: { n: 8, zona: [-16, -16, 16, 6], semilla: 14, separa: 4, escala: [0.7, 1.1], libre: [[0, -3, 7]] }, color: '#8a7a45' }],
    ['hierba', { dispersa: { n: 16, zona: [-12, -12, 12, 6], semilla: 6, separa: 2.5, libre: [[0, 1, 4]] }, color: '#b3a04c' }],
  ],
  multitudes: {
    // el mar de soldados del fondo: marrón rojizo (rusos) y blanco (austriacos)
    enemigos: {
      tipo: 'formacion', en: [0, 0, -26], filas: 7, columnas: 30, separa: [0.62, 1.0], escalon: 0.22, desorden: 0.2, accion: 'quieto', variantes: 8, semilla: 5,
      base: { ropa: { color: '#8c3b2e' }, sombrero: 'casco', variantes: { sombreros: ['casco', 'casco', 'yelmo'], colores: ['#8c3b2e', '#e8e4d8', '#8c3b2e', '#e8e4d8'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
    // segunda masa detrás (para que el mar no tenga fin; sale con las demás si no se piden por nombre)
    enemigos_fondo: {
      tipo: 'formacion', en: [0, 0, -36], filas: 6, columnas: 44, separa: [0.7, 1.0], escalon: 0.3, desorden: 0.25, altura: 1.8, accion: 'quieto', variantes: 8, semilla: 12,
      base: { ropa: { color: '#e8e4d8' }, sombrero: 'casco', variantes: { sombreros: ['casco', 'yelmo'], colores: ['#8c3b2e', '#e8e4d8', '#e8e4d8', '#8c3b2e'] } },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
    // los pocos franceses, junto a la hoguera
    franceses_pocos: {
      tipo: 'formacion', en: [3.3, 0, -0.6], filas: 2, columnas: 4, separa: [0.85, 1.0], accion: 'quieto', variantes: 4, semilla: 2,
      base: { ropa: { color: '#233a8f' }, sombrero: 'casco', variantes: { colores: ['#233a8f', '#2b46a8'] } },
      estado: { pose: 'abajo', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, -4], amplitud: 18,
    figurantes: [[0, 0, 2], [6, 0, 3]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: 8, focal: 35 },
      { pos: [0, 1.9, 5], mira: [0, 1.6, -26], focal: 28 },
      { a: [0, 0, -26], plano: 'gran_general', focal: 35, altura: 2 },
      { a: 'figurante1', plano: 'primer', desplaza: [0, 0.12], focal: 35 },
      { a: [0, 2.2, -3], alto: 16, apunta: 0, lado: 30, altura: 10, focal: 30 },
    ],
  },
};
