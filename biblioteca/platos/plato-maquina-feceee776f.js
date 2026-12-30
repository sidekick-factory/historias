// Plató maquina: el vacío azul de la explicación (sin época ni país), con una máquina de refrescos que se traga monedas: plataforma redonda flotando entre estrellas, un tarro de cristal que se llena y un cartel que cambia.
import '../piezas/maquina-plataforma.js';
import '../piezas/maquina-tarro.js';
import '../piezas/maquina-monedero.js';
import '../piezas/maquina-flota.js';
import '../piezas/maquina-soporte.js';

const MAQ = [0.42, 0, -1.14];   // la máquina, con su ranura de monedas en [0.95, 1.25, -0.45]

export default {
  luz: {
    base: 'noche',
    sol: { az: 28, el: 38, color: [0.78, 0.7, 1.0], fuerza: 1.05 },
    ambiente: { cielo: [0.3, 0.24, 0.62], suelo: [0.22, 0.15, 0.46] },
    cielo: { arriba: '#14073d', medio: '#35179a', horizonte: '#7a2dcc', disco: '#ffe8ff', tamDisco: 3.4, halo: 0.8, estrellas: 1 },
    niebla: { color: '#3a1d96', cerca: 40, lejos: 420 },
    tarjeta: { dir: 0.7, amb: 2.9 },
    puntuales: 1,
    letrero: '#ffffff',
    grado: { saturacion: 1.28, contraste: 1.1, vineta: 0.3, resplandor: 1.1 },
  },
  cielo: { nubes: 0 },
  suelo: false,
  marcas: {
    centro: [0, 0, -1],
    hiram: [-1.4, 0, 1.0],
    maquina: MAQ,
    ranura: [0.95, 1.25, -0.45],
    tarro: [-2.4, 0, -1.0],
    cartel: [-2.8, 1.6, -3],
  },
  piezas: [
    // el suelo del vacío
    ['maquina_plataforma', { en: [0, 0, -1], gira: 10 }],
    // la máquina de refrescos (el kit) con su monedero y su bandeja
    ['maquina_vending', { en: MAQ, escala: 1.6, texto: 'SODAS', color: '#e02a2a', luz: true, colorLuz: '#fff2d0', id: 'maquina' }],
    ['maquina_monedero', { en: MAQ, escala: 1.6, id: 'monedero' }],
    // el tarro de las monedas perdidas
    ['maquina_tarro', { en: [-2.4, 0, -1.0], id: 'tarro', nivel: 0.3 }],
    // el cartel (los dos en la misma marca: «LO ESCONDEN» queda delante)
    ['maquina_soporte', { en: [-2.8, 1.6, -3.0], id: 'soporte' }],
    ['cartel', { en: [-2.8, 1.6, -3.0], tipo: 'pared', texto: 'DOESN\'T EXIST', ancho: 2.0, altoCartel: 0.8, fondo: '#e0222c', colorTexto: '#fff6dc', id: 'cartel_no' }],
    ['cartel', { en: [-2.8, 1.6, -2.965], tipo: 'pared', texto: 'THEY\'RE HIDING IT', ancho: 2.0, altoCartel: 0.8, fondo: '#b04cff', colorTexto: '#fff6dc', id: 'cartel_oculto' }],
    // monedas perdidas en el suelo, junto a la máquina y por el plató
    ['monedas', { en: [1.65, 0, 0.35], tipo: 'monton', n: 14, radio: 0.09 }],
    ['monedas', { en: [-0.25, 0, 0.1], tipo: 'pilas', n: 10, radio: 0.08 }],
    ['monedas', { en: [2.5, 0, -2.4], tipo: 'monton', n: 10, radio: 0.09 }],
    ['monedas', { en: [-1.3, 0, -2.2], tipo: 'pilas', n: 8, radio: 0.08 }],
    ['monedas', { en: [0.7, 0, 1.9], tipo: 'monton', n: 12, radio: 0.09 }],
    ['monedas', { en: [-2.3, 0, 1.7], tipo: 'pilas', n: 9, radio: 0.08 }],
    ['monedas', { en: [3.0, 0, 0.9], tipo: 'pilas', n: 8, radio: 0.08 }],
    // cristales de luz clavados en la plataforma
    ['maquina_flota', { en: [-3.7, 0.02, -3.9], tipo: 'cristal', tam: 1.5, brillo: '#52e6ff', mece: 0 }],
    ['maquina_flota', { en: [-3.1, 0.02, -4.1], tipo: 'cristal', tam: 0.9, brillo: '#ff4fd8', mece: 0 }],
    ['maquina_flota', { en: [3.4, 0.02, -3.6], tipo: 'cristal', tam: 1.7, brillo: '#ff4fd8', mece: 0 }],
    ['maquina_flota', { en: [4.0, 0.02, -2.6], tipo: 'cristal', tam: 0.8, brillo: '#52e6ff', mece: 0 }],
    ['maquina_flota', { en: [1.6, 0.02, -4.7], tipo: 'cristal', tam: 1.1, brillo: '#52e6ff', mece: 0 }],
    ['maquina_flota', { en: [3.0, 0.02, 2.4], tipo: 'cristal', tam: 0.7, brillo: '#ffd23f', mece: 0 }],
    ['maquina_flota', { en: [-3.4, 0.02, 2.2], tipo: 'cristal', tam: 0.8, brillo: '#ff4fd8', mece: 0 }],
    // islotes que flotan alrededor
    ['maquina_flota', { en: [-7.5, 2.4, -6], tipo: 'isla', tam: 1.6, fase: 0.5, brillo: '#52e6ff' }],
    ['maquina_flota', { en: [8.0, 3.5, -7], tipo: 'isla', tam: 2.0, fase: 2.0, brillo: '#ff4fd8', color: '#5a2fa8' }],
    ['maquina_flota', { en: [-3.5, 6.2, -12], tipo: 'isla', tam: 2.4, fase: 3.1, brillo: '#ffd23f' }],
    ['maquina_flota', { en: [5.5, 7.5, -14], tipo: 'isla', tam: 1.4, fase: 4.2, brillo: '#52e6ff' }],
    ['maquina_flota', { en: [-10, -1.5, -3], tipo: 'isla', tam: 1.2, fase: 1.1, brillo: '#ff4fd8' }],
    ['maquina_flota', { en: [10.5, 0.2, -1], tipo: 'isla', tam: 1.3, fase: 5.0, brillo: '#52e6ff' }],
    ['maquina_flota', { en: [-6.5, 5.5, -3], tipo: 'isla', tam: 0.9, fase: 2.6, brillo: '#ffd23f' }],
    // monedas gigantes girando: lo que se ha perdido
    ['maquina_flota', { en: [-5, 3.0, -2.5], tipo: 'moneda', tam: 1.3, fase: 0.3 }],
    ['maquina_flota', { en: [5.6, 4.6, -3.5], tipo: 'moneda', tam: 1.6, fase: 1.7 }],
    ['maquina_flota', { en: [4.6, 5.2, -9], tipo: 'moneda', tam: 1.1, fase: 2.9 }],
    ['maquina_flota', { en: [-1.0, 5.2, -6], tipo: 'moneda', tam: 0.9, fase: 4.4 }],
    ['maquina_flota', { en: [-4.4, 1.6, 3.2], tipo: 'moneda', tam: 0.55, fase: 3.6 }],
    // destellos (en los primeros planos, desenfocados, hacen de bokeh)
    ['maquina_flota', { en: [-2.2, 3.4, -5.5], tipo: 'estrella', tam: 0.7, brillo: '#52e6ff', fase: 1 }],
    ['maquina_flota', { en: [2.8, 4.2, -6], tipo: 'estrella', tam: 0.9, brillo: '#ff4fd8', fase: 2 }],
    ['maquina_flota', { en: [6.5, 1.8, -4], tipo: 'estrella', tam: 0.7, brillo: '#ffd23f', fase: 3 }],
    ['maquina_flota', { en: [-6, 0.8, -5], tipo: 'estrella', tam: 0.8, brillo: '#ff4fd8', fase: 4 }],
    ['maquina_flota', { en: [0.2, 2.9, -8], tipo: 'estrella', tam: 1.0, brillo: '#52e6ff', fase: 5 }],
    // planetas al fondo
    ['maquina_flota', { en: [-17, 10, -48], tipo: 'planeta', tam: 6, color: '#ff8f5a', brillo: '#d63a8e', mece: 0 }],
    ['maquina_flota', { en: [26, 15, -62], tipo: 'planeta', tam: 3.4, color: '#4ad8e8', brillo: '#2e5fe0', mece: 0 }],
  ],
  banco: {
    centro: [0, 0.8, -0.5],
    amplitud: 9,
    figurantes: [[-1.4, 0, 1.0], [0.1, 0, -0.1]],
    camaras: [
      // 15: primer de Hiram
      { a: 'figurante1', plano: 'primer', focal: 50 },
      // 16: entero, lado -12 (Hiram y la máquina)
      { a: ['figurante1', 'figurante2'], plano: 'entero', lado: -12, altura: 3, focal: 40 },
      // 17: medio, junto a la máquina
      { a: 'figurante2', plano: 'medio', lado: 0, focal: 40 },
      // 18: americano, lado 10 (Hiram con el tarro y la máquina)
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 10, altura: 2, focal: 35 },
      // 19: medio, lado -10
      { a: 'figurante1', plano: 'medio', lado: -10, focal: 35 },
      // corte al cartel
      { pos: [0.8, 1.7, 0.8], mira: [-2.8, 1.55, -3], focal: 40 },
      // el tarro, de cerca
      { a: 'tarro', plano: 'americano', lado: 8, focal: 40 },
      // general, para ver el conjunto
      { a: [0, 1.3, -1], alto: 9, lado: 0, altura: 6, focal: 30 },
    ],
  },
};
