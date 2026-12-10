// Plató cuarto: la guarida del timador. Cuarto pequeño y desordenado de noche (6 × 5 × 3 m), paredes azul petróleo,
// mesa al fondo con el monitor gigante del email, ventana a la ciudad de noche a la izquierda, silla del colega a la derecha.
// Ficha en planos.md (planos 1, 2, 6, 7, 8, 12, 13, 14, 15, 16, 24).
import '../piezas/sobre.js';
import '../piezas/cuarto-pantalla.js';
import '../piezas/cuarto-papeles.js';
import '../piezas/cuarto-pizza.js';
import '../piezas/cuarto-basura.js';

const VER_OCULTAS = false;   // solo para el banco: enseña la calculadora y los fajos

const MESA = [0, 0, -1.55];          // escritorio (tablero a 0,75)
const TAB = 0.75;
const PANT = [0, TAB, -1.75];        // pie del monitor; centro de la pantalla en y = 1,51, cara en z = −1,713

export default {
  luz: 'interior_frio',
  cielo: { nubes: 0 },
  sala: {
    ancho: 6, fondo: 5, alto: 3,
    pared: '#2d6f8a', suelo: 'tablones', techo: '#1c4558',
    zocalo: '#e9e2cf', zocaloAlto: 0.14,
    huecos: [{ pared: 'fondo', x: -1.85, y: 1.0, ancho: 1.4, alto: 1.3 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 34, base: -6, luces: true, encendidas: 0.55, semilla: 4 },
    { tipo: 'ciudad', distancia: 40, alto: 18, base: -4, luces: true, encendidas: 0.45, semilla: 9 },
  ],
  marcas: {
    centro: [0, 0, -0.8],
    timador: [-1.2, 0, -0.95],
    colega: [1.25, 0, -0.5],
    suelo_colega: [1.3, 0, 0.55],
    pantalla: [0, 1.51, -1.71],
    pantalla_mony: [0.12, 1.2, -1.71],
    mesa: [0, TAB, -1.55],
    teclado: [0, 0.79, -1.33],
    calculadora: [-0.68, TAB, -1.42],
    papeles: [1.35, 0, -1.75],
  },
  piezas: [
    // ---- la pared del fondo ----
    ['ventana', { en: [-1.85, 1.0, -2.5], ancho: 1.4, alto: 1.3, cortinas: '#e0a030' }],
    ['reloj_pared', { en: [0, 2.48, -2.47], radio: 0.24, hora: 2.7, anda: true, velocidad: 1, id: 'reloj' }],
    ['cartel', { tipo: 'pared', en: [1.2, 1.95, -2.48], texto: 'GET\nRICH!', ancho: 0.62, altoCartel: 0.8, fondo: '#f2c230', colorTexto: '#c0392b', dosCaras: false }],
    ['estanteria', { en: [2.4, 0, -2.32], ancho: 1, alto: 2, semilla: 3 }],
    ['lampara', { tipo: 'pie', en: [-2.6, 0, -2.15], color: '#e23b3b', fuerza: 1.3, alcance: 4.5 }],
    ['planta', { en: [-0.95, 0, -2.25], alto: 0.9, color: '#8fa23a', semilla: 2 }],

    // ---- la mesa y lo que hay encima ----
    ['escritorio', { id: 'mesa', en: MESA, ancho: 2, color: '#c79a66' }],
    ['cuarto-pantalla', { id: 'pantalla', en: PANT }],
    ['lampara_flexo', { en: [0.88, TAB, -1.82], gira: -25, color: '#e23b3b', fuerza: 0.8, alcance: 3 }],
    ['telefono', { id: 'telefono', en: [0.74, TAB + 0.005, -1.26], gira: -25, tumbado: true, alto: 0.32, texto: 'MOM' }],
    ['calculadora', { id: 'calculadora', en: [-0.68, TAB, -1.42], gira: 12, texto: '$0.00' }],
    ['fajos', { id: 'dinero', en: [0.55, TAB, -1.58], n: 10, tam: 0.26 }],

    // ---- suelo, a la izquierda (la zona del timador) ----
    ['papelera', { en: [-1.62, 0, -1.55], papeles: 6, color: '#3d8f5a', semilla: 2 }],
    ['cuarto-basura', { en: [-1.6, 0, -1.0], ancho: 0.9, fondo: 0.7, bolas: 5, latas: 2, semilla: 2 }],
    ['caja', { en: [-2.45, 0, -1.95], tam: [0.7, 0.55, 0.6], tipo: 'carton' }],
    ['caja', { en: [-2.45, 0.55, -1.95], tam: [0.5, 0.42, 0.45], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-2.2, 0, -1.2], tam: [0.45, 0.05, 0.45], tipo: 'carton', color: '#d9a75f', gira: 8 }],
    ['caja', { en: [-2.2, 0.05, -1.2], tam: [0.45, 0.05, 0.45], tipo: 'carton', color: '#e3b46a', gira: -6 }],
    ['caja', { en: [-2.2, 0.1, -1.2], tam: [0.45, 0.05, 0.45], tipo: 'carton', color: '#d9a75f', gira: 15 }],
    ['caja', { en: [-2.2, 0.15, -1.2], tam: [0.45, 0.05, 0.45], tipo: 'carton', color: '#e3b46a', gira: 2 }],
    ['cuarto-pizza', { en: [-2.15, 0.2, -1.2], gira: 20 }],
    ['cuadro', { en: [-2.99, 1.75, -0.9], gira: 90, tipo: 'mapa', ancho: 0.9, alto: 0.7, semilla: 3 }],

    // ---- suelo, a la derecha (la zona del colega) ----
    ['cuarto-papeles', { id: 'papeles', en: [1.35, 0.01, -1.75], gira: -8 }],
    ['silla_oficina', { id: 'silla', en: [1.65, 0, -0.75], gira: -35, color: '#2f9a8a' }],
    ['caja', { en: [2.55, 0, -1.4], tam: [0.6, 0.5, 0.55], tipo: 'carton', gira: -10 }],
    ['impresora', { en: [2.55, 0.5, -1.4], gira: -30 }],
    ['cuarto-basura', { en: [2.1, 0, -0.2], ancho: 1.0, fondo: 0.9, bolas: 4, latas: 3, semilla: 5 }],
    ['cuarto-pizza', { en: [2.3, 0, 0.5], gira: -35 }],
    ['libros', { en: [2.6, 0, 0.0], n: 5, semilla: 4 }],
    ['cuadro', { en: [2.99, 1.7, -0.6], gira: -90, tipo: 'abstracto', ancho: 0.8, alto: 0.6, semilla: 5 }],
    ['maceta', { en: [2.65, 0, 1.2], alto: 0.8, tipo: 'cactus', semilla: 1 }],

    // ---- centro y primer término ----
    ['alfombra', { en: [0.3, 0.012, 0.1], ancho: 1.5, largo: 1.9, color: '#c0392b', borde: '#f2c230', motivo: '#7b1a2c' }],
    ['cuarto-pizza', { en: [-1.05, 0, 0.85], gira: 25 }],
    ['caja', { en: [-2.35, 0, 0.4], tam: [0.6, 0.45, 0.5], tipo: 'carton', gira: 20 }],
    ['saco', { en: [-2.3, 0.45, 0.4], alto: 0.5, color: '#3a8fd8', tumbado: true, parche: false }],
    ['libros', { en: [0.95, 0, 1.25], n: 4, semilla: 7 }],
    ['lampara', { tipo: 'techo', en: [0.3, 3, -0.6], alto: 0.35, color: '#f2c230', luz: false }],
    ['regleta', { en: [0.35, 0.012, -1.15], cable: 0.9 }],
    ['router', { en: [-0.4, 0.012, -1.15], gira: 15 }],
    ['cuarto-basura', { en: [-0.6, 0, 1.0], ancho: 1.4, fondo: 0.8, bolas: 4, latas: 2, semilla: 8 }],
  ],
  montar(plato) {
    if (!VER_OCULTAS) {
      plato.piezas.calculadora.visible = false;
      plato.piezas.dinero.visible = false;
    }
  },
  banco: {
    centro: [0, 0, -0.8],
    amplitud: 6,
    figurantes: [[-1.2, 0, -0.95], [1.25, 0, -0.5]],
    camaras: [
      // 1, 8: medio de la pantalla y el timador
      { pos: [-0.35, 1.55, 2.3], mira: [-0.35, 1.3, -1.2], focal: 30 },
      // 6: entero del colega con la silla
      { a: 'figurante2', plano: 'entero', lado: -15, focal: 35 },
      // 7, 14: conjunto de los dos con la pantalla
      { pos: [0.25, 1.6, 4.2], mira: [0.25, 1.05, -1.0], focal: 26 },
      // 7, 12: detalle de la pantalla
      { pos: [0, 1.55, 0.6], mira: [0, 1.2, -1.71], focal: 35 },
      // 15: detalle de la calculadora
      { pos: [-0.45, 1.35, 0.3], mira: [-0.68, 1.15, -1.42], focal: 40 },
      // 13: entero con la lluvia de billetes
      { pos: [-0.4, 1.3, 3.0], mira: [-0.4, 1.0, -1.0], focal: 28 },
      // 24: medio recostado del timador
      { a: 'figurante1', plano: 'medio', lado: 20, focal: 40 },
    ],
  },
};
