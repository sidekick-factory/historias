// Despacho de un almirante en Washington, 1942, de día. Sala de 8 × 6,5 × 3,4 m de madera cálida, alfombra roja, ventana con
// cortinas a la izquierda del fondo (entra el sol), bandera de EE. UU., gran mapa del Pacífico con chinchetas, escritorio con
// sillón de cuero, reloj, estanterías y un globo terráqueo. Se mira desde +Z.
import '../piezas/washington-bandera.js';
import '../piezas/washington-chinchetas.js';
import '../piezas/washington-globo.js';
import '../piezas/washington-sillon.js';
import '../piezas/washington-barco.js';
import '../piezas/washington-paneles.js';

const ZF = -3.25;   // cara interior de la pared del fondo

export default {
  luz: { base: 'dia', sol: { az: 232, el: 33, color: [1.0, 0.9, 0.7], fuerza: 1.5 }, grado: { exposicion: 1.12, saturacion: 1.2, contraste: 1.08 } },
  cielo: { nubes: 7 },
  suelo: false,
  sala: {
    ancho: 8, fondo: 6.5, alto: 3.4, sombra: true,
    pared: { tipo: 'madera', color: '#e0a052' },
    suelo: { tipo: 'tablones', color: '#b0702e' },
    huecos: [{ pared: 'fondo', x: -3.05, y: 0.95, ancho: 1.3, alto: 1.75 }],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 150, alto: 38, base: -4, color: '#cdb9a2', color2: '#9b8a82', bruma: 0.25, semilla: 4 },
    { tipo: 'colinas', distancia: 320, alto: 40, base: -3, color: '#6fae6a' },
  ],
  marcas: {
    almirante: [-0.8, 0, 0.4],
    visita: [1.2, 0, 0.5],
    mapa_w: [0.9, 1.6, -3.2],
    escritorio: [-0.8, 0, -0.45],
    chin_hawai: [0.38, 1.35, -3.1], chin_california: [1.34, 1.57, -3.1], chin_alaska: [1.2, 2.3, -3.1], chin_midway: [-0.07, 1.6, -3.1],
    centro: [0, 0, 0],
  },
  piezas: [
    ['washington_paneles', { en: [0, 0, 0] }],
    ['washington_prolonga', { en: [0, 0, 0] }],
    // ventana con cortinas y la bandera a su lado
    ['ventana', { en: [-3.05, 0.95, ZF], ancho: 1.3, alto: 1.75, marco: '#f1e6cf', cortinas: '#9c1c2b', id: 'ventana_w' }],
    ['washington_bandera', { en: [-2.0, 0, -2.85], alto: 2.9, largo: 1.2, tela: 0.78, id: 'bandera_w' }],
    // pared del fondo: reloj, mapa, estanterías, cuadro de barco
    ['washington_chinchetas', { en: [0.9, 1.6, ZF + 0.01], id: 'mapa_w' }],
    ['reloj_pared', { en: [0.9, 3.0, ZF + 0.01], radio: 0.27, hora: 10.17, anda: false }],
    ['estanteria', { en: [2.95, 0, ZF + 0.34], ancho: 1.1, alto: 2.0, baldas: 5, semilla: 3, color: '#7a4220' }],
    ['estanteria', { en: [3.5, 0, ZF + 0.34], ancho: 0.5, alto: 2.0, baldas: 5, semilla: 7, color: '#7a4220' }],
    ['washington_barco', { en: [3.0, 2.75, ZF + 0.01] }],
    ['cuadro', { en: [-1.0, 2.95, ZF + 0.01], ancho: 0.55, alto: 0.7, tipo: 'retrato', semilla: 4, marco: '#d9a92f' }],
    // alfombra y mobiliario
    ['alfombra', { en: [0.2, 0.02, 0.6], ancho: 4.8, largo: 5.2, color: '#b3202c', borde: '#e3b33d', motivo: '#7b1220' }],
    ['escritorio', { en: [-0.8, 0, -0.45], ancho: 2.3, fondo: 1.0, alto: 0.78, color: '#8a4a26', patas: '#4a2713', id: 'escritorio' }],
    ['washington_sillon', { en: [-0.8, 0, -1.55], id: 'sillon_w' }],
    ['washington_globo', { en: [-1.55, 0.78, -0.5], gira: 20 }],
    ['lampara', { tipo: 'mesa', en: [-0.1, 0.78, -0.62], color: '#1f7a4b', fuerza: 1.4, alcance: 3.5 }],
    ['libros', { en: [0.12, 0.78, -0.3], n: 4, semilla: 5 }],
    ['contrato', { en: [-1.05, 0.79, -0.15], tumbado: true, ancho: 0.4 }],
    ['papelera', { en: [0.75, 0, -0.7], color: '#6b3a1c' }],
    // rincones
    ['lampara', { tipo: 'pie', en: [-3.5, 0, -2.5], color: '#b3202c', fuerza: 1.2, alcance: 5 }],
    ['maceta', { en: [2.35, 0, -2.75], alto: 1.2, semilla: 2 }],
    ['maceta', { en: [-3.55, 0, 2.2], alto: 1.0, semilla: 5 }],
    ['sofa', { en: [3.35, 0, 0.7], gira: -90, ancho: 2.0, color: '#1c3a78', patas: '#3a2415' }],
    ['silla', { en: [-2.4, 0, 1.0], gira: 55, color: '#7a2a1c', cojin: '#c9202f' }],
    ['silla', { en: [-2.7, 0, 2.0], gira: 70, color: '#7a2a1c', cojin: '#c9202f' }],
    ['mesa_simple', { en: [2.5, 0, 0.7], gira: 90, ancho: 0.8, fondo: 0.6, alto: 0.45, color: '#6b3a1c' }],
    ['jarron', { en: [2.5, 0.45, 0.7], alto: 0.35, color: '#c9202f' }],
    // pared izquierda y derecha
    ['estanteria', { en: [-3.84, 0, -1.2], gira: 90, ancho: 1.2, alto: 2.2, baldas: 5, semilla: 11, color: '#7a4220' }],
    ['cuadro', { en: [-3.97, 1.9, 0.6], gira: 90, ancho: 1.1, alto: 0.8, tipo: 'retrato', semilla: 2, marco: '#d9a92f' }],
    ['cuadro', { en: [3.97, 1.9, -1.2], gira: -90, ancho: 1.1, alto: 0.8, tipo: 'retrato', semilla: 5, marco: '#d9a92f' }],
    ['cuadro', { en: [3.97, 1.9, 0.9], gira: -90, ancho: 1.1, alto: 0.8, tipo: 'paisaje', semilla: 3, marco: '#d9a92f' }],
    // techo
    ['lampara', { tipo: 'techo', en: [0.2, 3.4, -0.2], alto: 0.55, color: '#1f7a4b', fuerza: 1.3, alcance: 6 }],
  ],
  banco: {
    centro: [0.2, 1.4, -1.0], amplitud: 9,
    figurantes: [[-0.8, 0, 0.4], [1.2, 0, 0.5]],
    camaras: [
      { a: 'figurante1', plano: 'medio', lado: -8 },
      { a: 'figurante1', plano: 'primer', lado: 8 },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0 },
      { a: 'figurante1', plano: 'medio', lado: 0 },
      { pos: [0.4, 1.9, 7.5], mira: [0.3, 1.4, -2], focal: 28 },
    ],
  },
};
