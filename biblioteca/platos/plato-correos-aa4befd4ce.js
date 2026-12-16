// correos — la oficina de la Deutsche Bundespost (Bonn, Alemania Occidental, 1984)
import '../piezas/correos-cartel.js';

// Sala amarilla de funcionario: escritorio con monitor, pantalla de pagos «BTX», cartel «100 % SEGURO» (dos mitades),
// papelera, archivadores, buzón de Correos y ventana. El fondo está en z = -2.9; la cámara mira desde +Z.
export default {
  luz: 'dia',
  cielo: { nubes: 4 },
  sala: {
    ancho: 9, fondo: 5.8, alto: 5.6,
    pared: '#e9c45a', suelo: { textura: 'baldosa', color: '#8c9aa3' }, techo: '#d9d4c4', zocalo: '#6f7885', zocaloAlto: 0.22,
    huecos: [{ pared: 'fondo', x: 3.55, y: 1.0, ancho: 1.3, alto: 1.5 }],
  },
  marcas: {
    centro: [0, 0, -1.2],
    funcionario: [0, 0, -1.2],
    papelera: [1.5, 0, -1.0],
    cartel: [-1.9, 1.8, -2.9],
    monitor: [1.6, 1.2, -2.9],
    escritorio: [0, 0, -0.65],
    carta: [0.45, 0.78, -0.65],
    buzon: [3.3, 0, -1.4],
  },
  piezas: [
    // fondo: pared con el cartel, la pantalla de pagos y la ventana
    ['correos_cartel', { en: [-1.9, 1.8, -2.9], id: 'cartel' }],
    ['monitor_pared', { en: [1.6, 1.2, -2.9], id: 'monitor', ancho: 1.9, pantalla: 'texto', texto: 'BTX', acento: '#ffd23f', fondo: '#10236e', luz: true, colorLuz: '#ffe08a', fuerza: 1.2 }],
    ['cartel', { tipo: 'pared', en: [1.6, 2.85, -2.9], texto: 'DEUTSCHE BUNDESPOST', ancho: 1.9, altoCartel: 0.3, fondo: '#c8321f', colorTexto: '#ffd23f' }],
    ['ventana', { en: [3.55, 1.0, -2.9], ancho: 1.3, alto: 1.5, cortinas: '#c8321f' }],
    ['reloj_pared', { en: [0, 2.55, -2.88], radio: 0.3, hora: 8.1, anda: false, id: 'reloj' }],
    ['cartel', { tipo: 'pared', en: [0, 3.7, -2.88], texto: 'POSTAMT 1 · BONN', ancho: 2.6, altoCartel: 0.45, fondo: '#6f7885', colorTexto: '#fff6dc' }],
    ['lampara', { tipo: 'techo', en: [-1.2, 5.6, -1.3], alto: 1.4, color: '#c8321f', luz: false }],
    ['lampara', { tipo: 'techo', en: [1.5, 5.6, -1.3], alto: 1.4, color: '#c8321f', luz: false }],
    ['cuadro', { en: [-3.85, 2.6, -2.88], tipo: 'mapa', ancho: 0.9, alto: 0.7, id: 'mapa' }],
    ['cartel', { tipo: 'pared', en: [-1.9, 2.7, -2.9], texto: 'BTX · BILDSCHIRMTEXT', ancho: 1.7, altoCartel: 0.22, fondo: '#6f7885', colorTexto: '#fff6dc' }],

    // alfombra y mobiliario del funcionario
    ['alfombra', { en: [0, 0, -0.5], ancho: 3.2, largo: 2.4, color: '#7a2c3c', borde: '#c9962f', motivo: '#5a1c2c' }],
    ['escritorio', { en: [0, 0, -0.65], id: 'escritorio', ancho: 2.0, fondo: 0.8, color: '#b8864f' }],
    ['ordenador', { torre: false, en: [-1.65, 0.75, -0.7], pantalla: 'texto', texto: 'BTX', acento: '#5cf2c2', fondo: '#0f1b3d', luz: true, fuerza: 0.9 }],
    ['lampara_flexo', { en: [0.7, 0.75, -0.85], color: '#2e3140', luz: false }],
    ['telefono', { en: [0.2, 0.75, -0.55], tumbado: true, alto: 0.3, color: '#cfc9b4', pantalla: 'texto', texto: '' }],
    ['libros', { en: [-0.95, 0.75, -0.45], n: 4, apilados: true, semilla: 3 }],
    ['silla_oficina', { en: [0, 0, -1.8], color: '#2b3f8c' }],
    ['silla', { en: [-3.4, 0, 0.5], gira: 25, color: '#8a5a33' }],

    // papelera (id para la carta) y correo
    ['papelera', { en: [1.5, 0, -1.0], id: 'papelera', escala: 1.5, papeles: 5, color: '#3a4258', semilla: 4 }],
    ['buzon', { en: [3.3, 0, -1.4], id: 'buzon', color: '#f2c230', texto: 'POST' }],
    ['saco', { en: [3.9, 0, -0.5], tumbado: true, color: '#b9a98a' }],
    ['saco', { en: [3.7, 0, -2.2], color: '#c2b394' }],
    ['caja', { en: [-3.3, 0, -1.4], tam: [0.8, 0.5, 0.6], tipo: 'carton' }],
    ['caja', { en: [-3.25, 0.5, -1.4], tam: [0.6, 0.4, 0.5], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-3.8, 0, -1.8], tam: 0.7, tipo: 'carton' }],

    // archivadores, plantas, extras
    ['archivador', { en: [2.5, 0, -2.6], color: '#8aa3b8' }],
    ['archivador', { en: [3.05, 0, -2.6], color: '#8aa3b8' }],
    ['archivador', { en: [-3.65, 0, -2.6], color: '#9aa3b2' }],
    ['impresora', { en: [-3.65, 1.32, -2.6] }],
    ['planta', { en: [-4.1, 0, -1.2], alto: 1.4, semilla: 2 }],
    ['planta', { en: [4.0, 0, -0.2], alto: 1.2, semilla: 5, maceta: '#3d7fd9' }],
    ['puerta_oficina', { en: [-4.5, 0, -0.8], gira: 90, color: '#6f7885' }],
    ['cartel', { tipo: 'pared', en: [-4.46, 2.3, -0.8], gira: 90, texto: 'PRIVAT', ancho: 0.6, altoCartel: 0.2, fondo: '#2b3f8c', colorTexto: '#fff6dc' }],
  ],
  banco: {
    centro: [0, 1.0, -1.2],
    amplitud: 6,
    figurantes: [[-0.9, 0, -1.2], [0.4, 0, -1.2]],
    camaras: [
      // plano 4: general de la oficina entera (barrido desde el banco)
      { a: [0.4, 2.2, -1.5], alto: 6.5, apunta: 0, lado: -4, altura: 2, focal: 28 },
      // plano 5: medio bajo del funcionario con el cartel detras
      { a: [-1.5, 1.6, -1.8], alto: 4.4, apunta: 0, lado: 0, altura: -6, focal: 35 },
      // planos 7 y 21: primer plano de cara (con el cartel a un lado)
      { a: [-1.2, 1.5, -1.2], alto: 2.1, apunta: 0, lado: 10, focal: 40 },
      // plano 8: americano hacia la papelera
      { a: [0.5, 1.1, -1.1], alto: 4.0, apunta: 0, lado: 0, focal: 35 },
      // plano 22: medio hacia la papelera
      { a: [0.9, 1.0, -1.1], alto: 3.2, apunta: 0, lado: 8, focal: 40 },
      // plano 23: entero con el cartel detras
      { a: [-1.3, 1.7, -2.0], alto: 4.8, apunta: 0, lado: 0, focal: 30 },
    ],
  },
};
