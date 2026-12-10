// MENTE: el vacío azul de la cabeza de Ruben, donde se toma una decisión (planos 15-19).
import '../piezas/mente-rejilla.js';
import '../piezas/mente-charco.js';
import '../piezas/mente-monolito.js';
import '../piezas/mente-flota.js';
import '../piezas/mente-neurona.js';

export default {
  luz: 'noche',
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'baldosa', color: '#14204a' }, y: 0 },
  fondos: [],
  marcas: {
    ruben: [-1.0, 0, 1.0],
    tito: [1.0, 0, 1.0],
    balanza_sitio: [0, 0, -2.4],
    torre_sitio: [0, 0, -1],
    centro: [0, 0, 0],
  },
  piezas: [
    // suelo con rejilla y escenario
    ['mente_rejilla', { en: [0, 0, 0] }],

    // charcos: cálido sobre Ruben; fríos en Tito, la balanza y los dos platos
    ['mente_charco', { en: [-1.0, 0, 1.0], radio: 1.15, nivel: 0, color: '#ffa63a', luz: '#ffc27a', fuerza: 2.8, alto: 3.0, alcance: 6 }],
    ['mente_charco', { en: [1.0, 0, 1.0], radio: 0.95, nivel: 0.004, color: '#4aa8ff', luz: '#7cc4ff', fuerza: 1.6, alto: 3.0, alcance: 6 }],
    ['mente_charco', { en: [0, 0, -2.4], radio: 1.3, nivel: 0.008, color: '#35d6ff', luz: '#6fe0ff', fuerza: 1.8, alto: 4.0, alcance: 8 }],
    ['mente_charco', { en: [-3.0, 0, -0.8], radio: 1.3, color: '#ff4f6a', luz: '#ff8a9a', fuerza: 1.4, alto: 3.0, alcance: 5 }],
    ['mente_charco', { en: [3.0, 0, -0.8], radio: 1.0, color: '#4fe08a', luz: '#8affb8', fuerza: 1.2, alto: 3.0, alcance: 5 }],

    // lo de la historia
    ['balanza', { en: 'balanza_sitio', escala: 2.6, id: 'balanza', oro: false }],
    ['cartel_precio', { en: [-1.85, 0, 0.1], escala: 1.35, texto: '−$19', color: '#e83f3f', colorTexto: '#fff6a8', id: 'c19' }],
    ['fajos', { en: [-3.0, 0, -0.9], n: 44, tam: 0.5, escala: 1.3, id: 'pila19' }],
    ['cartel_precio', { en: [1.85, 0, 0.1], escala: 1.35, texto: '−$1', color: '#2fa866', colorTexto: '#fff6a8', id: 'c1' }],
    ['billete', { en: [3.0, 0, -0.9], ancho: 1.1, valor: '1', id: 'pila1' }],

    // el vacío: losas al fondo (lo grande)
    ['mente_monolito', { en: [-6.5, 0, -7], alto: 9, ancho: 2.2, fondo: 1, color: '#3a58cf', luz: '#46d6ff' }],
    ['mente_monolito', { en: [-3.4, 0, -9.5], alto: 6, ancho: 1.6, color: '#5a3fc0', luz: '#ff6fd8', franjas: 4 }],
    ['mente_monolito', { en: [0.2, 0, -11], alto: 12, ancho: 2.6, fondo: 1.2, color: '#3550c4', luz: '#46d6ff' }],
    ['mente_monolito', { en: [3.8, 0, -9], alto: 7.5, ancho: 1.8, color: '#5a3fc0', luz: '#ffd23f', franjas: 3 }],
    ['mente_monolito', { en: [7, 0, -6.5], alto: 10, ancho: 2.2, fondo: 1, color: '#3a58cf', luz: '#ff6fd8' }],
    ['mente_monolito', { en: [-10.5, 0, -3], alto: 7, ancho: 1.6, color: '#3550c4', luz: '#ffd23f', gira: 25 }],
    ['mente_monolito', { en: [10.5, 0, -3], alto: 6, ancho: 1.6, color: '#3550c4', luz: '#46d6ff', gira: -25 }],

    // pensamientos flotando (lo mediano, en lo alto y a los lados; el centro queda libre para la torre)
    ['mente_flota', { en: [-4.6, 0, -4], y: 3.4, simbolo: '$', fase: 0 }],
    ['mente_flota', { en: [4.7, 0, -4.5], y: 4.2, simbolo: '?', color: '#ff6fb5', fondo: '#c93a86', fase: 1.7 }],
    ['mente_flota', { en: [-2.2, 0, -6], y: 5.2, simbolo: '%', color: '#4fe0ff', fondo: '#1f9ccc', fase: 3.1, radio: 0.5 }],
    ['mente_flota', { en: [2.6, 0, -6.5], y: 3.1, simbolo: '$', fase: 2.2, radio: 0.5 }],
    ['mente_flota', { en: [-5.6, 0, 0.5], y: 2.9, simbolo: '!', color: '#ffd23f', fondo: '#d98f10', fase: 4.4, radio: 0.32 }],
    ['mente_flota', { en: [5.4, 0, 0.8], y: 3.3, simbolo: '$', fase: 5.0, radio: 0.34 }],
    ['mente_neurona', { en: [-3.8, 0, -6], y: 6.5 }],
    ['mente_neurona', { en: [5.0, 0, -7], y: 7.5, color: '#4fe0ff' }],
    ['mente_neurona', { en: [-7.5, 0, -1.5], y: 5.0, color: '#ffd23f', radio: 0.35 }],

    // primer término y ritmo: monedas y fajos sueltos por el suelo, a los lados
    ['monedas', { en: [-4.2, 0, 0.9], tipo: 'monton', n: 14, radio: 0.12 }],
    ['monedas', { en: [4.3, 0, 1.3], tipo: 'pilas', n: 10, radio: 0.12 }],
    ['fajos', { en: [-5.0, 0, -2.2], n: 6, tam: 0.4, semilla: 3 }],
    ['saco_dinero', { en: [5.2, 0, -2.0], alto: 0.9 }],
    ['calculadora', { en: [-6.2, 0, -3.8], gira: 20, texto: '19 + 1', escala: 1.1 }],
    ['calculadora', { en: [6.4, 0, -4.2], gira: -22, texto: '21 − 1', escala: 1.1 }],
    ['caja', { en: [-7.0, 0, 1.5], tam: 0.8, tipo: 'carton', gira: 15 }],
    ['caja', { en: [7.0, 0, 0.5], tam: [0.8, 0.5, 0.8], tipo: 'madera', gira: -20 }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.0, -0.5],
    amplitud: 9,
    figurantes: [[-1.0, 0, 1.0], [1.0, 0, 1.0]],
    camaras: [
      { pos: [0, 2.6, 9.5], mira: [0, 1.0, 0], focal: 26 },                       // plano 15/18: general
      { pos: [-1.6, 1.5, 3.4], mira: [-0.4, 1.3, -1.2], focal: 32 },              // plano 16: medio Ruben + balanza
      { pos: [0, 1.6, 2.6], mira: [0, 1.4, -2.4], focal: 35 },                    // plano 17: balanza
      { pos: [0, 2.0, 5.2], mira: [0, 1.4, 0.5], focal: 30, balanceo: -4 },       // plano 18: Ruben y Tito
      { pos: [0, 2.2, 6.5], mira: [0, 2.0, -1], focal: 28 },                      // plano 19: la torre
    ],
  },
};
