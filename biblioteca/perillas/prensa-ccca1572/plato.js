// prensa — la sala de una rueda de prensa (Hamburgo, Alemania Occidental, 1984)
import '../piezas/prensa-camara.js';

const marcas = {
  atril: [0, 0.5, -1.5],
  reportera: [1.5, 0, -0.3],
  tarima: [-0.6, 0, -1.6],
};

export default {
  luz: 'amanecer',
  cielo: { nubes: 4 },
  suelo: false,
  fondos: [{ tipo: 'ciudad', distancia: 140, alto: 40, base: -2, color: '#9aa6c9', bruma: 0.5, semilla: 3 }],
  sala: {
    ancho: 11, fondo: 8, alto: 3.6,
    pared: '#e0d6bc', suelo: { tipo: 'tablones', color: '#a8896a' }, techo: '#e4dfd2', zocalo: '#6d5a48', zocaloAlto: 0.18,
    huecos: [
      { pared: 'fondo', x: -3.9, y: 0.9, ancho: 1.7, alto: 2.1 },
      { pared: 'fondo', x: 4.0, y: 0.9, ancho: 1.7, alto: 2.1 },
    ],
    sombra: true,
  },
  marcas,
  piezas: [
    // tarima, pancarta y atril
    ['tarima', { en: marcas.tarima, ancho: 4, fondo: 2.4, faldon: '#2d3a5c', id: 'tarima' }],
    ['pancarta', { en: [-0.6, 0, -3.3], ancho: 4.2, alto: 3, texto: 'PRESSE', fondo: '#2d3a5c', colorTexto: '#f3ead7', id: 'pancarta' }],
    ['atril', { en: marcas.atril, id: 'atril' }],
    // ventanales
    ['ventana', { en: [-3.9, 0.9, -4], ancho: 1.7, alto: 2.1, cortinas: '#8a5a44', id: 'ventana_izq' }],
    ['ventana', { en: [4.0, 0.9, -4], ancho: 1.7, alto: 2.1, cortinas: '#8a5a44', id: 'ventana_der' }],
    // televisor con el recibo
    ['mesa_simple', { en: [-1.5, 0.5, -2.3], ancho: 1.1, fondo: 0.6, alto: 0.5, color: '#7a5a3c', gira: 10 }],
    ['televisor', { en: [-1.5, 1.0, -2.3], gira: 10, ancho: 1.1, pantalla: 'texto', texto: '134.634 DM', acento: '#ffd23f', fondo: '#10204a', luz: true, id: 'tele' }],
    // cámaras de televisión flanqueando la tarima, apuntando al atril
    ['prensa-camara', { en: [3.2, 0, 0.6], gira: -35, id: 'cam_der' }],
    ['prensa-camara', { en: [-3.7, 0, 0.9], gira: 38, id: 'cam_izq', color: '#5a4a4a' }],
    ['prensa-camara', { en: [2.3, 0, 2.4], gira: -18, id: 'cam_der2' }],
    ['prensa-camara', { en: [1.9, 0, -2.0], gira: -20, id: 'cam_escena' }],
    ['planta', { en: [4.9, 0, -3.5], alto: 1.4 }],
    // sillas del público, en filas, mirando a la tarima (de espaldas a la cámara)
    ['silla', { rejilla: { origen: [-2.5, 0, 1.2], nx: 5, nz: 3, dx: 1.1, dz: 1.1 }, gira: 180, color: '#4a5878' }],
  ],
  multitudes: {
    publico: { tipo: 'formacion', en: [0.05, 0, 1.45], filas: 3, columnas: 5, separa: [1.1, 1.1], espaldas: true, accion: 'quieto', variantes: 6, semilla: 4,
      base: { ropa: { color: '#6b7a8f' }, variantes: { colores: ['#6b7a8f', '#a85a4a', '#4f7a5a', '#8a7a52', '#5a4f7a', '#b0a89a'] } },
      estado: { agachado: true, objeto: 'libro' } },
    de_pie: { tipo: 'grupo', en: [3.0, 0, -2.6], n: 9, zona: [2.8, 2.2], mira: 'izq', variantes: 6, semilla: 9,
      base: { ropa: { color: '#7a6b5a' }, variantes: { colores: ['#7a6b5a', '#486a7a', '#8a4a4a', '#6a7a4a', '#9a8a6a'] } },
      estado: { pose: 'sostener', expresion: 'serio' } },
  },
  banco: {
    centro: [0, 1, -1.5], amplitud: 9, figurantes: [[0, 0.5, -1.75], [1.5, 0, -0.3]],
    camaras: [
      { a: [0, 1.15, -1.75], plano: 'medio', lado: -55, altura: 4, focal: 40 },
      { a: [0, 1.1, -1.75], plano: 'medio', lado: 28, altura: 3, focal: 35 },
      { a: [0, 1.4, -1.5], plano: 'general', lado: -25, altura: 8, focal: 28 },
    ],
  },
};
