// aula — el aula de la tabla: aula universitaria de noche (Lynchburg, EE. UU., 1994). NUEVO.
//
// Una pizarra grande de pared con la tabla de multiplicar 9×9 (cinco casillas en blanco) y, sobre una mesa, el chip Pentium
// gigante. Luz de base `noche` (planos 15–18); el plano 24 usa `amanecer`.
//
// MARCAS
//   prof     [-2.0, 0, -1.2]            el profesor
//   visitas  [[-0.5,0,-1.2],[0.8,0,-1.2]]   jefe y técnico (plano 24)
//   tabla    [0.4, 1.6, -3.8]           centro de la pizarra (4 × 2,6 m, mira a +Z)
//   chip     [2.4, 0.8, -1.6]           el chip, sobre la mesa
//   hueco0..hueco4                      centro de cada casilla en blanco, en la cara de la pizarra:
//     hueco0 (fila 3, col 3) [-0.14, 1.81, -3.70]   hueco1 (3, 7) [1.30, 1.81, -3.70]   hueco2 (5, 5) [0.58, 1.40, -3.70]
//     hueco3 (7, 3) [-0.14, 0.98, -3.70]            hueco4 (7, 7) [1.30, 0.98, -3.70]
//   (también: centro, mesa_chip)
//
// IDS Y PARTES
//   tabla  (aula_tabla)  partes: halo0..halo4 (OCULTAS; `visible = true` enciende el hueco en rojo brillante),
//                        resultado (OCULTA; cartel rojo «1.33373» torcido, centrado en la pizarra)
//   chip   (chip, compartida, escala 2; origen en la base: patillas abajo)
//   bola   (aula_bola, OCULTA, radio 0,11, origen en su centro): la mueve y la enciende el plano
//   reloj  (reloj_pared)   mesa_chip (mesa)
import '../piezas/chip.js';
import '../piezas/aula-tabla.js';
import { TABLA, centroCelda } from '../piezas/aula-tabla.js';

const TABLA_EN = [0.4, 1.6, -3.8];
const hueco = (k) => { const [i, j] = TABLA.huecos[k]; const [cx, cy] = centroCelda(i, j); return [+(TABLA_EN[0] + cx).toFixed(2), +(TABLA_EN[1] + cy).toFixed(2), TABLA_EN[2] + TABLA.zFrente]; };

export default {
  luz: 'noche',
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tablones', color: '#a8703a' }, y: -0.03 },
  sala: {
    ancho: 10, fondo: 7.6, alto: 3.4,
    pared: '#2a6f86', suelo: { tipo: 'tablones', color: '#a8703a' }, techo: '#3d6a88',
    zocalo: '#d9b98a', zocaloAlto: 0.22,
    huecos: [
      { pared: 'fondo', x: -3.7, y: 1.0, ancho: 1.4, alto: 1.5 },
      { pared: 'fondo', x: 4.0, y: 1.0, ancho: 1.4, alto: 1.5 },
    ],
  },
  fondos: [
    { tipo: 'colinas', distancia: 160, alto: 30, base: -2, color: '#1b3a6a', bruma: 0.3 },
    { tipo: 'ciudad', distancia: 100, alto: 16, base: -1, luces: true, encendidas: 0.35 },
  ],
  marcas: {
    prof: [-2.0, 0, -1.2],
    visitas: [[-0.5, 0, -1.2], [0.8, 0, -1.2]],
    tabla: TABLA_EN,
    chip: [2.4, 0.8, -1.6],
    mesa_chip: [2.4, 0, -1.6],
    centro: [0.3, 0, -1.6],
    hueco0: hueco(0), hueco1: hueco(1), hueco2: hueco(2), hueco3: hueco(3), hueco4: hueco(4),
  },
  piezas: [
    // --- fondo: pared de la pizarra ---
    ['aula_tabla', { en: TABLA_EN, id: 'tabla' }],
    ['ventana', { en: [-3.7, 1.0, -3.8], ancho: 1.4, alto: 1.5, marco: '#e8d8b0', cortinas: '#c0392b' }],
    ['ventana', { en: [4.0, 1.0, -3.8], ancho: 1.4, alto: 1.5, marco: '#e8d8b0', cortinas: '#c0392b' }],
    ['reloj_pared', { en: [-2.3, 2.55, -3.79], hora: 2.8, id: 'reloj', color: '#fff9ea', marco: '#c0392b' }],
    ['cuadro', { en: [3.1, 2.7, -3.79], ancho: 0.8, alto: 0.6, tipo: 'retrato', marco: '#c9962f', semilla: 3 }],
    ['cartel', { tipo: 'pared', en: [-0.9, 3.1, -3.78], texto: 'MATEMÁTICAS 101', ancho: 1.3, altoCartel: 0.34, fondo: '#f2c230', colorTexto: '#2a1a2e' }],
    ['estante', { en: [-4.5, 2.5, -3.75], ancho: 1.1, lleno: true, semilla: 4 }],
    ['maceta', { en: [-4.55, 0, -3.35], alto: 1.2, semilla: 2 }],
    ['maceta', { en: [4.55, 0, -3.35], alto: 1.0, color: '#2fa866', semilla: 5 }],
    ['papelera', { en: [3.6, 0, -3.3], color: '#c0392b', papeles: 5 }],

    // --- el profesor: despacho en la pared izquierda ---
    ['escritorio', { en: [-4.45, 0, -1.7], gira: 90, color: '#c79a66' }],
    ['silla_oficina', { en: [-3.6, 0, -1.7], gira: 90, color: '#e84a3a' }],
    ['portatil', { en: [-4.45, 0.75, -1.7], gira: 90, texto: '1.33373', acento: '#ff6b6b' }],
    ['libros', { en: [-4.4, 0.75, -2.35], n: 6, semilla: 3 }],
    ['lampara_flexo', { en: [-4.45, 0.75, -1.1], gira: 90, color: '#2468d8', fuerza: 1.2 }],
    ['archivador', { en: [-4.6, 0, -3.0], gira: 90, color: '#7a9ad0' }],
    ['estanteria', { en: [-4.8, 0, 0.9], gira: 90, alto: 2.2, ancho: 1.4, semilla: 7 }],
    ['cuadro', { en: [-4.97, 2.1, -0.7], gira: 90, ancho: 1.1, alto: 0.8, tipo: 'mapa', semilla: 2 }],

    // --- el chip, en su mesa ---
    ['mesa_simple', { en: [2.4, 0, -1.6], ancho: 1.9, fondo: 0.95, alto: 0.79, color: '#b97a3c', mantel: '#e8e2cf', id: 'mesa_chip' }],
    ['chip', { en: 'chip', escala: 2, id: 'chip' }],
    ['lampara', { tipo: 'mesa', en: [3.15, 0.79, -1.85], color: '#e0a82e', fuerza: 1.4, alcance: 4.5 }],
    ['libros', { en: [1.65, 0.79, -1.3], n: 4, semilla: 9 }],
    ['calculadora', { en: [3.2, 0.79, -1.25], texto: '4195835', escala: 0.45 }],

    // --- bola de la historia (oculta; la mueve el plano) ---
    ['aula_bola', { en: [-2.0, 1.2, -3.5], id: 'bola' }],

    // --- el aula: alfombra, lámparas, pupitres ---
    ['alfombra', { en: [0.2, 0.012, -1.4], ancho: 4.4, largo: 2.2, color: '#8a2a4a', borde: '#f2c230', motivo: '#5c1a36' }],
    ['lampara', { tipo: 'techo', en: [-3.0, 3.4, -0.8], color: '#e0a82e', fuerza: 1.5, alcance: 6.5 }],
    ['lampara', { tipo: 'techo', en: [2.6, 3.4, -0.4], color: '#e0a82e', fuerza: 1.2, alcance: 6.5 }],
    ['mesa_simple', { en: [-3.4, 0, 0.9], ancho: 1.3, fondo: 0.7, color: '#c98a50' }],
    ['silla', { en: [-3.4, 0, 1.65], gira: 180, color: '#2468d8' }],
    ['mesa_simple', { en: [-2.2, 0, 0.8], ancho: 1.3, fondo: 0.7, color: '#c98a50' }],
    ['silla', { en: [-2.2, 0, 1.55], gira: 180, color: '#e84a3a' }],
    ['mesa_simple', { en: [2.9, 0, 0.9], ancho: 1.3, fondo: 0.7, color: '#c98a50' }],
    ['silla', { en: [2.9, 0, 1.65], gira: 180, color: '#f2c230' }],
    ['mesa_simple', { en: [4.4, 0, 2.3], ancho: 1.3, fondo: 0.7, color: '#c98a50' }],
    ['silla', { en: [4.4, 0, 3.05], gira: 180, color: '#4faa3c' }],
    ['libros', { en: [-3.4, 0.75, 0.9], n: 3, semilla: 5 }],
    ['portatil', { en: [2.9, 0.75, 0.9], texto: 'MATEMÁTICAS', acento: '#5cf2c2', escala: 0.9 }],
    ['mesa_simple', { en: [-1.2, 0, 2.7], ancho: 1.3, fondo: 0.7, color: '#c98a50' }],
    ['silla', { en: [-1.2, 0, 3.45], gira: 180, color: '#9a4fd6' }],
    ['libros', { en: [-1.4, 0.75, 2.7], n: 4, semilla: 12 }],
    ['estanteria', { en: [4.8, 0, -0.9], gira: -90, alto: 2.0, ancho: 1.4, semilla: 11 }],
    ['cartel', { tipo: 'pared', en: [4.97, 2.5, 0.6], gira: -90, texto: 'SILENCIO', ancho: 1.0, altoCartel: 0.3, fondo: '#d62f2f', colorTexto: '#fff6dc' }],
  ],
  banco: {
    centro: [0.3, 0, -1.6], amplitud: 8,
    figurantes: [[-2.0, 0, -1.2], [-0.5, 0, -1.2]],
    camaras: [
      // plano 15: el profesor ante el chip (medio, lado 10)
      { a: 'figurante1', plano: 'medio', lado: 10, focal: 40 },
      // plano 15, abierto: profesor, tabla y chip
      { a: [0.6, 1.2, -1.8], alto: 8.5, apunta: 0, lado: 10, focal: 35, desplaza: [0, -0.04] },
      // plano 16: conjunto (la ráfaga acaba en la tabla)
      { a: [1.0, 1.3, -2.0], alto: 8.5, apunta: 0, lado: 0, altura: 3, focal: 35, desplaza: [0, 0.05] },
      // plano 17: detalle de la tabla con los cinco huecos
      { a: [0.58, 1.4, -3.7], alto: 4.4, apunta: 0, lado: 0, focal: 35, desplaza: [0, 0.14] },
      // plano 18: seguir la bola sobre la tabla
      { a: [0.58, 1.4, -3.7], alto: 3.0, apunta: 0, lado: -8, focal: 40, desplaza: [0, 0.2] },
      // plano 24: gran plano con los tres mirando la tabla
      { a: [0.6, 1.3, -2.0], alto: 7.0, apunta: 0, lado: 0, altura: 3, focal: 35, desplaza: [0, 0.05] },
      // el chip de cerca
      { a: 'chip', alto: 3.2, apunta: 0.5, lado: -12, focal: 40 },
    ],
  },
};
