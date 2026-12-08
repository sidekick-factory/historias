// Plató «guarida»: el cuarto oscuro del intruso en Hannover, de noche (planos 11, 12, 15, 16, 24, 25).
// Cuarto de 6,8 × 5,4 × 3,6 m, pared violeta oscuro. Contra el fondo: mesa larga con tres ordenadores (pc1..pc3) y la pantalla
// de búsqueda (monitor_busca); sobre ellos, el monitor grande con mapas militares (monitor_mil) y el reloj (reloj_g). A la
// derecha, ventana con la ciudad nocturna sobre un sofá. Neones violeta y cian, latas, cajas de pizza, cables.
// El centro (intruso, soviético, maletín) queda libre; sobre el intruso no hay nada hasta el techo (cae la moneda).
// Adaptado de la estructura de la biblioteca (plato-guarida-e78a5f3814: sala + ventana + mesa con pantallas + pizza + cables).
import '../piezas/guarida-monitor.js';
import '../piezas/guarida-pizza.js';
import '../piezas/guarida-latas.js';
import '../piezas/guarida-neon.js';
import '../piezas/guarida-cables.js';

const W = 6.8, D = 5.4, H = 3.6;
const ZF = -D / 2 - 0.125;      // eje del muro del fondo
const ZP = -D / 2 + 0.01;       // 1 cm por delante de la pared del fondo
const MESA = { x: -0.15, z: -2.25, ancho: 3.9, alto: 0.75 };

export default {
  luz: {
    base: 'interior_frio',
    sol: { az: 35, el: 40, fuerza: 0.9, color: [0.62, 0.62, 1.0] },
    ambiente: { cielo: [0.42, 0.32, 0.62], suelo: [0.36, 0.24, 0.5] },
    tarjeta: { dir: 0.7, amb: 2.4 },
    puntuales: 1.15,
    grado: { exposicion: 1.12, saturacion: 1.25, contraste: 1.12, vineta: 0.26, resplandor: 1.1 },
  },
  cielo: { nubes: 0 },
  sala: {
    ancho: W, fondo: D, alto: H,
    pared: '#3e1a78',
    suelo: { tipo: 'tablones', color: '#4a3a86' },
    techo: '#1d1450',
    zocalo: '#14e0e8', zocaloAlto: 0.07,
    huecos: [{ pared: 'fondo', x: 2.6, y: 1.15, ancho: 1.3, alto: 1.3 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 90, alto: 36, base: -16, color: '#3b4aa8', luces: true, encendidas: 0.5, semilla: 3 },
    { tipo: 'ciudad', distancia: 55, alto: 20, base: -10, color: '#2a3a8a', luces: true, encendidas: 0.55, semilla: 6 },
  ],
  marcas: {
    intruso: [0.2, 0, -1.2],
    sovietico: [1.9, 0, 0.0],
    caida: [0.2, 3.0, -1.2],
    maletin: [1.0, 0, 0.3],
    pantallas: [0.2, 1.1, -2.3],
    monitor_mil: [-0.5, 2.4, -2.69],
    silla: [-1.05, 0, -1.0],
  },
  piezas: [
    // ---- lo de fuera, solo por la ventana ----
    ['rascacielos', { en: [-6, -20, -42], pisos: 16, encendidas: 0.55, semilla: 3 }],
    ['rascacielos', { en: [10, -20, -50], pisos: 20, encendidas: 0.5, semilla: 5, color: '#4a3a9a' }],
    ['edificio', { en: [2, -6, -24], ancho: 9, fondo: 7, pisos: 6, encendidas: 0.5, color: '#5a4aa0', semilla: 2 }],

    // ---- la pared del fondo ----
    ['ventana', { id: 'ventana_g', en: [2.6, 1.15, ZF], ancho: 1.3, alto: 1.3, cortinas: '#d6248f', marco: '#2a2a40', cristal: false }],
    ['sofa', { en: [2.62, 0, -2.2], ancho: 1.5, color: '#e8387f', cojines: 2 }],
    ['guarida_monitor_mil', { id: 'monitor_mil', en: [-0.5, 1.7, ZP], ancho: 2.3 }],
    ['reloj_pared', { id: 'reloj_g', en: [1.1, 2.4, ZP], anda: true, velocidad: 1800, hora: 3.5, radio: 0.3, marco: '#19e0e8', color: '#fff9ea' }],
    ['guarida_neon', { tipo: 'rayo', en: [-2.45, 2.0, ZP], escala: 1.3, color: '#c04bff', color2: '#ffffff', luz: true, fuerza: 1.8, alcance: 4.5 }],
    ['guarida_neon', { tipo: 'linea', en: [2.6, 2.95, ZP], escala: 0.8, color: '#ff3fb0' }],
    ['cuadro', { en: [-1.5, 2.8, ZP], tipo: 'abstracto', ancho: 0.8, alto: 0.6, semilla: 5, marco: '#14e0e8' }],
    ['cuadro', { en: [0.55, 3.15, ZP], tipo: 'retrato', ancho: 0.6, alto: 0.5, semilla: 3, marco: '#ff3fb0' }],
    ['cuadro', { en: [1.8, 2.15, ZP], tipo: 'mapa', ancho: 0.8, alto: 0.6, semilla: 4, marco: '#19e0e8' }],
    ['camara_seguridad', { en: [1.7, 3.2, ZP], gira: 20 }],
    ['guarida_neon', { tipo: 'marco', en: [-2.1, 2.9, ZP], escala: 0.9, color: '#19e0e8', color2: '#ff3fb0' }],
    ['estante', { en: [-2.7, 1.3, ZP], ancho: 1.0, semilla: 4 }],
    ['rack', { id: 'rack_g', en: [-3.0, 0, -2.3], unidades: 8, alto: 1.8, colorLuz: '#3dffb0', color2: '#c04bff', semilla: 2 }],

    // ---- la mesa de los tres ordenadores ----
    ['escritorio', { id: 'mesa_g', en: [MESA.x, 0, MESA.z], ancho: MESA.ancho, color: '#4a3b6e', patas: '#12131f' }],
    ['ordenador', { id: 'pc1', en: [-0.65, MESA.alto, -2.3], escala: 1.3, torre: false, pantalla: 'codigo', acento: '#5cffa3', color2: '#9ecbff', fondo: '#03140f', color: '#2a2d3a', luz: true, colorLuz: '#58ff9c', fuerza: 1.2, semilla: 1 }],
    ['ordenador', { id: 'pc2', en: [0.2, MESA.alto, -2.3], escala: 1.3, torre: false, pantalla: 'terminal', acento: '#5cffa3', fondo: '#03140f', color: '#2a2d3a', luz: true, colorLuz: '#58ff9c', fuerza: 1.2, semilla: 2 }],
    ['ordenador', { id: 'pc3', en: [1.05, MESA.alto, -2.3], escala: 1.3, torre: false, pantalla: 'codigo', acento: '#5cffa3', color2: '#ff7eb6', fondo: '#03140f', color: '#2a2d3a', luz: true, colorLuz: '#58ff9c', fuerza: 1.2, semilla: 3 }],
    ['guarida_monitor_busca', { id: 'monitor_busca', en: [-1.6, MESA.alto, -2.28], ancho: 0.85 }],
    ['lampara_flexo', { en: [-1.15, MESA.alto, -2.02], gira: 25, color: '#19c3e8', colorLuz: '#8ee9ff', fuerza: 1.3 }],
    ['guarida_latas', { en: [1.62, MESA.alto, -2.05], n: 3, semilla: 2 }],
    ['guarida_latas', { en: [-1.6, MESA.alto, -1.95], n: 2, semilla: 5 }],
    ['guarida_pizza', { en: [-0.85, MESA.alto, -1.98], n: 1, abierta: true, semilla: 3 }],
    ['router', { en: [1.78, MESA.alto, -2.4], gira: -20 }],
    ['silla_oficina', { id: 'silla_intruso', en: [-1.05, 0, -1.0], gira: 160, color: '#1ec8d8' }],
    ['silla_oficina', { en: [2.75, 0, -1.2], gira: 205, color: '#e8387f' }],

    // ---- el suelo: el centro queda libre (intruso, soviético, maletín) ----
    ['alfombra', { en: [0.9, 0.012, -0.5], ancho: 3.0, largo: 2.9, color: '#12828f', borde: '#ff3fb0', motivo: '#0b4552' }],
    ['guarida_cables', { en: [-1.8, 0, -1.75], puntos: [[0, 0], [0.7, 0.25], [1.3, -0.05], [2.1, 0.22], [3.1, -0.1]] }],
    ['guarida_cables', { en: [-2.9, 0, 0.3], puntos: [[0, 0], [0.5, 0.45], [1.1, 0.2], [1.9, 0.7]] }],
    ['guarida_pizza', { en: [-1.95, 0.01, -1.1], n: 4, semilla: 1 }],
    ['guarida_pizza', { en: [-2.7, 0.01, 0.2], n: 3, semilla: 4 }],
    ['guarida_pizza', { en: [-1.6, 0.01, 1.0], n: 2, semilla: 6, abierta: true }],
    ['guarida_latas', { en: [-2.3, 0, -0.3], n: 5, semilla: 3 }],
    ['guarida_latas', { en: [-0.7, 0, 0.5], n: 3, semilla: 7 }],
    ['guarida_pizza', { en: [-0.4, 0.01, 1.3], n: 2, semilla: 9 }],
    ['guarida_latas', { en: [2.7, 0, 1.2], n: 4, semilla: 4 }],
    ['guarida_pizza', { en: [2.5, 0.01, 0.55], n: 3, semilla: 2 }],
    ['alfombra', { en: [-2.1, 0.011, 0.8], redonda: true, ancho: 1.5, largo: 1.5, color: '#c42a8a', borde: '#19e0e8' }],
    ['papelera', { en: [-1.75, 0, -1.75], papeles: 5, semilla: 3 }],
    ['caja', { en: [-2.85, 0, -1.5], tam: [0.7, 0.5, 0.55], tipo: 'carton', gira: 12 }],
    ['caja', { en: [-2.8, 0.5, -1.45], tam: [0.5, 0.4, 0.45], tipo: 'carton', gira: -18 }],
    ['libros', { en: [-2.82, 0.9, -1.45], n: 4, semilla: 3 }],

    // ---- la derecha: neón de onda, cuadro, cactus ----
    ['guarida_neon', { tipo: 'onda', en: [3.38, 1.9, -0.3], gira: -90, escala: 1.2, color: '#19e0e8', luz: true, fuerza: 1.7, alcance: 4.5 }],
    ['cuadro', { en: [3.38, 1.7, -1.5], gira: -90, tipo: 'abstracto', ancho: 0.8, alto: 1.0, semilla: 8, marco: '#ff3fb0' }],
    ['maceta', { en: [3.0, 0, 1.0], tipo: 'cactus', alto: 1.0, tiesto: '#2fa0c8' }],
    ['estanteria', { en: [3.24, 0, -0.4], gira: -90, ancho: 1.0, alto: 1.6, semilla: 7 }],

    // ---- la izquierda ----
    ['cuadro', { en: [-3.38, 1.8, 0.0], gira: 90, tipo: 'mapa', ancho: 1.2, alto: 0.9, semilla: 2, marco: '#c04bff' }],
    ['lampara', { tipo: 'techo', en: [-1.7, H, -0.2], alto: 0.55, color: '#7a2be0', luz: false, colorLuz: '#c9b0ff' }],
  ],
  banco: {
    centro: [0.2, 1.3, -1.2],
    amplitud: 7,
    figurantes: [[0.2, 0, -1.2], [1.9, 0, 0.0]],
    camaras: [
      { pos: [0.6, 1.6, 4.2], mira: [0.2, 1.3, -1.5], focal: 22 },                                    // general
      { a: 'monitor_mil', plano: 'medio', focal: 40 },                                                 // plano 11 (a)
      { a: 'figurante1', plano: 'medio', focal: 40 },                                                  // plano 11 (b)
      { a: 'monitor_busca', plano: 'detalle', focal: 40 },                                             // plano 12
      { a: 'figurante1', plano: 'medio', lado: -10, focal: 40 },                                       // plano 15
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 8, focal: 40 },                     // plano 16
      { a: 'figurante1', plano: 'entero', focal: 35 },                                                 // plano 25
    ],
    corto: {
      reparto: {
        figurante1: { ropa: { color: '#6a3dbf' }, sombrero: 'capucha', colorSombrero: '#3b2478', piernas: '#15121f' },
        figurante2: { ropa: { color: '#8e1f2c' }, sombrero: 'gorro', colorSombrero: '#c9c2b8', piernas: '#2a2a30' },
      },
    },
  },
};
