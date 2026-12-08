// MENTE: el escenario abstracto de la explicación (planos 15, 16 y 19). Balanza gigante a la izquierda, ratonera a la derecha.
// Para conservar el violeta, los planos NO deben pasar `luz: 'noche'` (la luz del plató ya es noche violeta).
import '../piezas/mente-escenario.js';
import '../piezas/mente-ratonera.js';
import '../piezas/mente-montana.js';

export default {
  luz: {
    base: 'noche',
    sol: { az: 150, el: 40, color: [0.66, 0.52, 1.0], fuerza: 0.95, luna: true },
    ambiente: { cielo: [0.3, 0.19, 0.56], suelo: [0.24, 0.13, 0.46] },
    cielo: { arriba: '#16083f', medio: '#3a1782', horizonte: '#5b36b8', disco: '#f6ecff', estrellas: 1 },
    niebla: { color: '#2f1773', cerca: 34, lejos: 230 },
    fondo: { tinte: '#5b36b8', bruma: 0.3 },
    grado: { saturacion: 1.22, contraste: 1.08, vineta: 0.28, resplandor: 1.0 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'baldosa', color: '#4c2394' }, y: 0 },
  fondos: [],
  marcas: {
    beto: [-2.6, 0, 1],
    balanza: [0, 0, -0.5],
    ratonera: [8, 0, -0.5],
    beto_trampa: [6.4, 0, 1.2],
    lupe_trampa: [9.6, 0, 1.2],
    centro: [4, 0, 0],
  },
  piezas: [
    ['mente_suelo', { anillos: [[-1, -0.5, 4.1], [8, -0.5, 3.6]] }],

    // charcos: cálido sobre cada zona, acentos de color alrededor
    ['mente_charco', { en: [-1, 0, -0.2], radio: 3.2, color: '#ff9f45', luz: '#ffc27a', fuerza: 3.4, alto: 6.5, alcance: 14 }],
    ['mente_charco', { en: [8, 0, -0.2], radio: 2.9, color: '#ffb64d', luz: '#ffd08a', fuerza: 3.2, alto: 6, alcance: 13 }],
    ['mente_charco', { en: [-6.4, 0, -2.8], radio: 1.3, color: '#ff4fa8', luz: '#ff7fc4', fuerza: 1.5, alto: 3, alcance: 6, brillo: 0.6 }],
    ['mente_charco', { en: [3.9, 0, -2.6], radio: 1.2, color: '#4fd6ff', luz: '#7fe3ff', fuerza: 1.4, alto: 3, alcance: 6, brillo: 0.6 }],
    ['mente_charco', { en: [12.6, 0, -2.6], radio: 1.2, color: '#b07bff', luz: '#c9a3ff', fuerza: 1.4, alto: 3, alcance: 6, brillo: 0.6 }],

    // lo de la historia
    ['balanza', { en: 'balanza', alto: 3.6, oro: false, id: 'balanza' }],
    ['moneda_gigante', { en: [-1.8, 1.56, -0.5], simbolo: '$1', id: 'moneda1' }],
    ['mente_montana', { en: [1.8, 1.56, -0.5], id: 'montana' }],
    ['mente_ratonera', { en: 'ratonera', id: 'ratonera' }],
    ['billete', { en: [7.55, 0.14, -0.5], ancho: 0.9, color: '#6fd37a', valor: '20', id: 'cebo' }],

    // lo grande al fondo: monolitos de neón
    ['mente_monolito', { en: [-15, 0, -11], alto: 10, ancho: 2.4, fondo: 1.2, color: '#3b2aa8', luz: '#4fd6ff', semilla: 2 }],
    ['mente_monolito', { en: [-9.5, 0, -9], alto: 7.5, ancho: 1.8, color: '#5a2bb0', luz: '#ff5fd0', semilla: 3 }],
    ['mente_monolito', { en: [-4.5, 0, -12], alto: 13, ancho: 2.8, fondo: 1.4, color: '#4128a0', luz: '#ffd23f', semilla: 4 }],
    ['mente_monolito', { en: [0.5, 0, -9.5], alto: 6.5, ancho: 1.7, color: '#6a2fb8', luz: '#ff5fd0', semilla: 5 }],
    ['mente_monolito', { en: [4.6, 0, -11.5], alto: 11, ancho: 2.4, fondo: 1.2, color: '#3b2aa8', luz: '#4fd6ff', semilla: 6 }],
    ['mente_monolito', { en: [8.8, 0, -9], alto: 8, ancho: 2, color: '#5a2bb0', luz: '#ffd23f', semilla: 7 }],
    ['mente_monolito', { en: [13, 0, -12], alto: 12.5, ancho: 2.8, fondo: 1.4, color: '#4128a0', luz: '#ff5fd0', semilla: 8 }],
    ['mente_monolito', { en: [17.5, 0, -9.5], alto: 7, ancho: 1.8, color: '#6a2fb8', luz: '#4fd6ff', semilla: 9 }],
    ['mente_monolito', { en: [-12.5, 0, -4], alto: 5, ancho: 1.4, color: '#5a2bb0', luz: '#ffd23f', semilla: 10, gira: 22 }],
    ['mente_monolito', { en: [15.5, 0, -4], alto: 5.5, ancho: 1.4, color: '#5a2bb0', luz: '#ff5fd0', semilla: 11, gira: -22 }],

    // pensamientos flotando y estrellas cercanas
    ['mente_flota', { en: [-5.4, 0, -4.5], y: 5.6, simbolo: '$', fase: 0 }],
    ['mente_flota', { en: [3.8, 0, -4.5], y: 6.1, simbolo: '?', color: '#ff7fd0', fondo: '#c93a86', fase: 1.7 }],
    ['mente_flota', { en: [-1.0, 0, -6], y: 7.4, simbolo: '%', color: '#6fe6ff', fondo: '#1f9ccc', fase: 3.1, radio: 0.7 }],
    ['mente_flota', { en: [11.8, 0, -5], y: 6.4, simbolo: '$', fase: 2.2, radio: 0.65 }],
    ['mente_flota', { en: [6, 0, -5.5], y: 8, simbolo: '!', color: '#ffd23f', fondo: '#d98f10', fase: 4.4, radio: 0.6 }],
    ['mente_flota', { en: [-8, 0, -3], y: 4.2, simbolo: '?', color: '#ff7fd0', fondo: '#c93a86', fase: 5.0, radio: 0.5 }],
    ['mente_flota', { en: [15, 0, -3.5], y: 5.2, simbolo: '%', color: '#6fe6ff', fondo: '#1f9ccc', fase: 0.9, radio: 0.55 }],
    ['mente_chispas', { n: 70, zona: [-16, -12, 20, -1.5], alto: [0.8, 12], semilla: 1 }],
    ['mente_chispas', { n: 24, zona: [-8, 1.5, 14, 6], alto: [0.5, 6], semilla: 7, tam: 0.05 }],

    // primer término y medio: dinero suelto, a los lados y entre las dos zonas
    ['monedas', { en: [-5.0, 0, 0.8], tipo: 'monton', n: 16, radio: 0.12, semilla: 2 }],
    ['monedas', { en: [4.6, 0, 1.4], tipo: 'pilas', n: 12, radio: 0.12 }],
    ['fajos', { en: [-5.2, 0, -1.4], n: 14, tam: 0.4, semilla: 3 }],
    ['fajos', { en: [12, 0, -1.0], n: 10, tam: 0.4, semilla: 5, gira: 20 }],
    ['saco_dinero', { en: [4.4, 0, -1.2], alto: 1.0 }],
    ['saco_dinero', { en: [11.3, 0, 0.8], alto: 0.8, abierto: true }],
    ['lingotes', { en: [5.4, 0, -2.2], n: 10, tam: 0.45 }],
    ['calculadora', { en: [-6.6, 0, -2.6], gira: 22, texto: '19 + 1', escala: 1.3 }],
    ['calculadora', { en: [13.6, 0, -1.6], gira: -25, texto: '21 − 1', escala: 1.3 }],
    ['hucha', { en: [-3.9, 0, -2.4], tam: 0.8 }],
    ['tarjeta', { en: [3.2, 0, -3.6], gira: -15, ancho: 1.5 }],
    ['cartel_precio', { en: [-4.2, 0, 2.2], texto: '+$1', color: '#2fa866', colorTexto: '#fff6a8', escala: 1.2 }],
    ['cartel_precio', { en: [12.8, 0, 2.2], texto: '-$20', color: '#e83f3f', colorTexto: '#fff6a8', escala: 1.2 }],
    ['diamante', { en: [10.4, 0, -3.4], tam: 0.7 }],
    ['caja', { en: [-7.2, 0, 1.4], tam: 0.8, tipo: 'carton', gira: 15 }],
    ['caja', { en: [14.2, 0, 0.6], tam: [0.8, 0.5, 0.8], tipo: 'madera', gira: -20 }],
    // primer término bajo (z 3 a 5): pilas de dinero que enmarcan sin tapar a los personajes
    ['monedas', { en: [-4.0, 0, 3.6], tipo: 'pilas', n: 14, radio: 0.13, semilla: 4 }],
    ['monedas', { en: [1.6, 0, 4.2], tipo: 'fila', n: 8, radio: 0.12, semilla: 5 }],
    ['fajos', { en: [-6.6, 0, 3.4], n: 8, tam: 0.45, semilla: 8, gira: -25 }],
    ['monedas', { en: [5.0, 0, 3.4], tipo: 'monton', n: 14, radio: 0.12, semilla: 6 }],
    ['fajos', { en: [11.6, 0, 3.6], n: 12, tam: 0.45, semilla: 9, gira: 30 }],
    ['saco_dinero', { en: [14.6, 0, 2.6], alto: 1.1 }],
    ['monedas', { en: [8.0, 0, 4.6], tipo: 'pilas', n: 10, radio: 0.12, semilla: 7 }],
    ['saco_dinero', { en: [-7.4, 0, 4.0], alto: 0.9, abierto: true }],
    ['billete', { en: [-1.6, 0, 4.4], tumbado: true, ancho: 1.2, gira: 20, valor: '1', color: '#7ccf7a' }],
    ['billete', { en: [2.8, 0, 3.6], tumbado: true, ancho: 1.2, gira: -35, valor: '20', color: '#6fd37a' }],
    ['billete', { en: [6.6, 0, 3.9], tumbado: true, ancho: 1.2, gira: 12, valor: '20', color: '#6fd37a' }],
    ['billete', { en: [9.8, 0, 4.3], tumbado: true, ancho: 1.2, gira: -18, valor: '1', color: '#7ccf7a' }],
    ['monedas', { en: [-2.6, 0, 3.9], tipo: 'fila', n: 6, radio: 0.12, semilla: 3 }],
  ],
  multitudes: {},
  // la montaña de fajos está oculta en reposo: el plano 16 la hace visible (piezas.montana.visible = true) y la hace caer
  montar(plato) { plato.piezas.montana.visible = false; },
  banco: {
    centro: [4, 2, 0],
    amplitud: 14,
    figurantes: [[-2.6, 0, 1], [6.4, 0, 1.2]],
    camaras: [
      { pos: [-0.8, 1.9, 8.2], mira: [-0.6, 1.8, 0], focal: 26, empuje: 0 },                 // plano 15: entero de beto + balanza
      { a: 'balanza', plano: 'conjunto', altura: 6, focal: 32, empuje: 0 },                     // plano 16: conjunto de la balanza
      { a: 'ratonera', alto: 9, altura: 12, focal: 30, empuje: 0 },                     // plano 19: general de la ratonera
      { pos: [9.2, 1.0, 1.8], mira: [7.9, 0.4, -0.5], focal: 34, empuje: 0 },     // plano 19: detalle del arco
    ],
  },
};
