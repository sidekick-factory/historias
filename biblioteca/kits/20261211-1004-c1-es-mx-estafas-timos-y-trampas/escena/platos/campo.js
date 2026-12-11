// campo — campo de tiro militar (Berlín, 1906). Luz de día; cámara general baja desde z≈9 mirando al fondo (−Z).
import '../piezas/campo-blanco.js';
import '../piezas/campo-caseta.js';

const D = [-3, -1, 1, 3];   // x de las cuatro dianas (z = −9)

export default {
  luz: { base: 'dia', sol: { az: 52, el: 30 } },
  cielo: { nubes: 14 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 330, alto: 90, base: -6, color: '#8fa8d8', bruma: 0.5 },
    { tipo: 'colinas', distancia: 120, alto: 24, base: -2, color: '#5aa83c', color2: '#7ec04a', semilla: 3 },
    { tipo: 'bosque', distancia: 62, alto: 14, base: -1, color: '#2f7f3a', color2: '#3f9a45', semilla: 5 },
  ],
  marcas: {
    linea: [0, 0, 0],
    zapa: [4.5, 0, 1.8],
    sargento: [-4.5, 0, 1],
    diana1: [-3, 0, -9], diana2: [-1, 0, -9], diana3: [1, 0, -9], diana4: [3, 0, -9],
    caseta: [5.7, 0, -6.2],
    centro: [0, 0, -3],
  },
  piezas: [
    // --- terraplén de tierra detrás de las dianas, con sacos en la cresta
    ['colina', { en: [0, 0, -16], escala: [2.4, 0.9, 0.55], radio: 8, alto: 2.5, color: '#b08a4a', fondo: 1 }],
    ['colina', { en: [-15, 0, -11], escala: [1.2, 0.5, 0.6], radio: 8, alto: 2.5, color: '#6fb542' }],
    ['colina', { en: [16, 0, -12], escala: [1.4, 0.6, 0.6], radio: 8, alto: 2.5, color: '#6fb542' }],
    ['fardo', { fila: { desde: [-6.5, 0, -11.4], hasta: [6.5, 0, -11.4], n: 7 }, n: 3, semilla: 2 }],
    ['fardo', { fila: { desde: [-6, 0.8, -11.5], hasta: [6, 0.8, -11.5], n: 6 }, n: 3, semilla: 6 }],
    // --- dianas (ids para moverlas o encuadrarlas)
    ['campo_blanco', { en: [D[0], 0, -9], id: 'diana1', escala: 1.25, semilla: 1, agujeros: 7 }],
    ['campo_blanco', { en: [D[1], 0, -9], id: 'diana2', escala: 1.25, semilla: 2, agujeros: 5 }],
    ['campo_blanco', { en: [D[2], 0, -9], id: 'diana3', escala: 1.25, semilla: 3, agujeros: 8 }],
    ['campo_blanco', { en: [D[3], 0, -9], id: 'diana4', escala: 1.25, semilla: 4, agujeros: 6 }],
    // montículos de tierra levantada al pie de cada diana
    ...D.map((x, i) => ['roca', { en: [x + (i % 2 ? 0.4 : -0.4), 0, -8.5], tam: 0.35, color: '#a58552', semilla: i + 2 }]),
    // --- camino de tierra pisada: la línea de tiro y la senda hacia las dianas
    ['camino', { en: [0, 0.02, 1.0], gira: 90, largo: 20, ancho: 5.6, textura: 'tierra' }],
    ['camino', { en: [0, 0.02, -7.6], largo: 15, ancho: 1.1, textura: 'tierra' }],
    // --- línea de tiro: sacos de arena por los flancos (el centro queda libre para los seis tiradores)
    ['fardo', { en: [-5.6, 0, 1.4], n: 4, semilla: 3, gira: 20 }],
    ['fardo', { en: [-6.6, 0, 0.2], n: 3, semilla: 5, gira: -15 }],
    ['fardo', { en: [5.8, 0, 0.6], n: 4, semilla: 7, gira: -10 }],
    ['fardo', { en: [6.8, 0, 1.8], n: 3, semilla: 8, gira: 25 }],
    ['fardo', { en: [-2, 0, -3.4], n: 2, semilla: 11, gira: 8 }],
    ['fardo', { en: [2.4, 0, -4.2], n: 3, semilla: 12, gira: -20 }],
    // --- barandilla de seguridad (rayas rojas y blancas) a ambos lados del carril
    ['valla', { en: [-8.2, 0, -5.8], largo: 6, tipo: 'obra' }],
    ['valla', { en: [-12.8, 0, -5.8], largo: 4, tipo: 'obra' }],
    ['valla', { en: [8.2, 0, -5.8], largo: 6, tipo: 'obra' }],
    ['valla', { en: [12.8, 0, -5.8], largo: 4, tipo: 'obra' }],
    ['valla', { en: [-14, 0, 2], largo: 8, tipo: 'madera', gira: 90 }],
    ['valla', { en: [-17, 0, -5], largo: 6, tipo: 'madera', gira: 90 }],
    ['valla', { en: [14, 0, 2], largo: 8, tipo: 'madera', gira: 90 }],
    // --- caseta de madera del tiro (a la derecha), con su letrero y mesa de municiones
    ['campo_caseta', { en: [5.7, 0, -6.2], id: 'caseta', gira: -8 }],
    ['mesa', { en: [4.3, 0, -4.4], largo: 1.6, gira: -12 }],
    ['caja', { en: [4.3, 0.78, -4.4], tam: [0.5, 0.3, 0.3], tipo: 'madera', color: '#6e5a3a' }],
    // --- bandera roja de tiro (izquierda)
    ['estandarte', { en: [-5.4, 0, -6.8], mastil: true, ancho: 2.2, alto: 1.5, color: '#d6261f', color2: '#ffffff', emblema: 'rombo', id: 'bandera' }],
    ['roca', { en: [-5.2, 0, -6.4], tam: 0.5, color: '#9a98a6', semilla: 4 }],
    // --- tienda de campaña y carro con sacos al fondo
    ['tienda', { en: [-11, 0, -8], radio: 2.0, alto: 3.4, color: '#f3e8cf', color2: '#c0392b', gira: 15 }],
    ['carro', { en: [11, 0, -9.5], carga: 'sacos', gira: -12 }],
    ['barril', { en: [9.2, 0, -1.4], color: '#b0713a' }],
    ['barril', { en: [9.9, 0, -2.0], color: '#9a6535' }],
    ['caja', { en: [-9.5, 0, -2], tam: 0.8, tipo: 'madera' }],
    ['caja', { en: [-9.5, 0.8, -2.1], tam: 0.6, tipo: 'madera', gira: 30 }],
    // --- cartel indicador
    ['cartel', { en: [-6.4, 0, -3.8], texto: 'SCHIESSPLATZ', tipo: 'poste', ancho: 1.8, altoCartel: 0.5, alto: 1.9, fondo: '#2a57c9', gira: 8 }],
    ['cartel', { en: [6.4, 0, -1.8], texto: '100 M', tipo: 'poste', ancho: 1.0, altoCartel: 0.45, alto: 1.4, fondo: '#f2c230', colorTexto: '#2b2f3c', gira: -10 }],
    // --- primer término: sacos, banco y rocas
    ['banco_madera', { en: [4.6, 0, 2.6], largo: 1.8, gira: -10 }],
    ['hierba', { dispersa: { n: 12, zona: [-3, 5, 3, 8], semilla: 21, escala: [0.8, 1.3], libre: [[0, 6.2, 0.4]], separa: 0.5 } }],
    ['flores', { en: [-1.5, 0, 6.2], n: 14, semilla: 5 }],
    ['flores', { en: [1.7, 0, 5.4], n: 14, semilla: 8, colores: ['#ffffff', '#ffd23f', '#ff7a45'] }],
    ['flores', { en: [-0.3, 0, 7.4], n: 12, semilla: 9 }],
    ['arbol', { en: [-10, 0, -11.5], alto: 12, tipo: 'pino', semilla: 8 }],
    ['arbol', { en: [9, 0, -12], alto: 13, tipo: 'pino', semilla: 9 }],
    ['arbol', { en: [-3.5, 0, -14], alto: 10, tipo: 'redondo', semilla: 10 }],
    // --- árboles y arbustos que enmarcan
    ['arbol', { en: [-14, 0, -14], alto: 8, tipo: 'redondo', semilla: 2 }],
    ['arbol', { en: [15, 0, -15], alto: 9, tipo: 'redondo', semilla: 4 }],
    ['arbol', { en: [-19, 0, -3], alto: 7, tipo: 'pino', semilla: 3 }],
    ['arbol', { en: [19, 0, -6], alto: 7.5, tipo: 'pino', semilla: 5 }],
    ['arbol', { dispersa: { n: 14, zona: [-40, -34, 40, -18], semilla: 7, escala: [0.9, 1.5], libre: [[0, -20, 5]], separa: 5 } }],
    ['arbusto', { fila: { desde: [-13, 0, -9], hasta: [-7, 0, -10], n: 4 }, flores: '#ffd23f' }],
    ['arbusto', { fila: { desde: [8, 0, -12], hasta: [14, 0, -11], n: 4 }, flores: '#ff6f91', color: '#3f8f3a' }],
    // --- primer término: hierba alta y flores en los bordes
    ['hierba', { dispersa: { n: 10, zona: [-8, 4.5, 8, 8], semilla: 3, escala: [0.8, 1.4], libre: [[0, 5, 1.2]] } }],
    ['hierba', { dispersa: { n: 24, zona: [-14, -8, 14, 3], semilla: 9, escala: [0.8, 1.6], libre: [[0, 0, 5]], separa: 1.2 } }],
    ['flores', { fila: { desde: [-4.5, 0, 6.5], hasta: [-7.5, 0, 4], n: 3 }, n: 14, semilla: 4 }],
    ['flores', { fila: { desde: [4.5, 0, 6.8], hasta: [8, 0, 4.5], n: 3 }, n: 14, semilla: 6, colores: ['#ffffff', '#ffd23f', '#ff7a45'] }],
  ].filter((p) => p[1]),
  multitudes: {},
  banco: {
    centro: [0, 0, -3],
    amplitud: 16,
    figurantes: [[-3, 0, 0], [3, 0, 0]],
    camaras: [
      // 1 · plano 8: general bajo desde z≈9 (los seis tiradores en la línea, dianas al fondo)
      { pos: [0, 1.5, 8.5], mira: [0, 0.2, -9], focal: 24 },
      // 2 · lo mismo, desde un lado y más alto, para comprobar bordes y fondos
      { pos: [-9, 2.2, 10], mira: [1.5, 1.2, -4], focal: 28 },
      // 3 · primer de un soldado (marca linea desplazada) mirando de frente
      { a: 'figurante2', plano: 'primer', lado: 0, focal: 50 },
    ],
  },
};
