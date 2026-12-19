// redacción de un diario, Nueva York, EE. UU., 1849 (editor con pluma, prensa de imprenta, periódico en un caballete)
// Sala 7 × 6 × 3,4 m. Pared del fondo en z = −3, ocre; ventana al atardecer detrás del caballete; mesa del editor a la
// izquierda (editor de pie detrás de ella), prensa de hierro al fondo a la derecha. Cámaras: desde +Z.
import '../piezas/redaccion-imprenta.js';
import '../piezas/redaccion-diario.js';
import '../piezas/redaccion-cuerda.js';
import '../piezas/redaccion-tintero.js';

export default {
  luz: { base: 'interior_calido',
    cielo: { arriba: '#2a2358', medio: '#9a4f7e', horizonte: '#f4a850', disco: '#ffe9b0', estrellas: 0.2 },
    niebla: { color: '#f4a850', cerca: 40, lejos: 400 } },
  cielo: { nubes: 3 },
  sala: {
    ancho: 7, fondo: 6, alto: 3.4,
    pared: '#c27d33', pared_izq: '#a8552e', pared_der: '#a8552e',
    suelo: { tipo: 'tablones', color: '#8a5530' },
    techo: '#6a3d24', zocalo: '#4f2f1c', zocaloAlto: 0.9,
    huecos: [{ pared: 'fondo', x: 1.5, y: 0.95, ancho: 1.7, alto: 1.7 }],
  },
  fondos: [
    { tipo: 'pueblo', distancia: 38, alto: 14, base: -1, luces: true, encendidas: 0.6, color: '#5a3470', color2: '#7a4a86' },
    { tipo: 'pueblo', distancia: 80, alto: 22, base: -3, luces: true, encendidas: 0.4, color: '#3a2a66', semilla: 5 },
  ],
  marcas: {
    editor: [-0.8, 0, 0.5],
    diario: [1.5, 1.2, 0],
    escritorio: [-0.8, 0, 1.0],
    prensa: [-2.0, 0, -1.7],
    centro: [0.3, 1.1, 0],
  },
  piezas: [
    // ---- fondo: pared del fondo ----
    ['ventana', { en: [1.5, 0.95, -3], ancho: 1.7, alto: 1.7, marco: '#3b2418', cortinas: '#8e1f2f' }],
    ['estanteria', { en: [-3.0, 0, -2.8], ancho: 1.1, alto: 2.4, baldas: 5, semilla: 3, color: '#6e4a2c' }],
    ['estanteria', { en: [-1.9, 0, -2.8], ancho: 1.1, alto: 2.4, baldas: 5, semilla: 7, color: '#6e4a2c' }],
    ['cuadro', { en: [-0.6, 2.05, -2.97], ancho: 1.3, alto: 0.95, tipo: 'mapa', marco: '#3b2418', semilla: 2 }],
    ['reloj_pared', { en: [0.45, 2.55, -2.97], radio: 0.28, hora: 3.4, anda: false }],
    ['cartel', { en: [3.0, 2.75, -2.96], tipo: 'pared', texto: '¡EXTRA!', ancho: 0.95, altoCartel: 0.34, fondo: '#a9372b', colorTexto: '#fff6dc' }],
    ['estante', { en: [3.0, 1.9, -2.97], ancho: 1.0, lleno: true, semilla: 4 }],
    ['planta', { en: [3.05, 0, -2.6], alto: 1.2, semilla: 2 }],

    // ---- pared izquierda ----
    ['estanteria', { en: [-3.34, 0, 0.0], gira: 90, ancho: 1.2, alto: 2.2, baldas: 5, semilla: 11, color: '#6e4a2c' }],
    ['estanteria', { en: [-3.34, 0, 1.2], gira: 90, ancho: 1.2, alto: 2.2, baldas: 5, semilla: 13, color: '#6e4a2c' }],
    ['cuadro', { en: [-3.45, 2.2, 2.2], gira: 90, ancho: 0.8, alto: 0.6, tipo: 'retrato', marco: '#c9962f', semilla: 6 }],
    ['candelabro', { en: [-3.0, 0, 2.3], luz: false }],

    // ---- pared derecha ----
    ['tablon', { en: [3.42, 0, 0.8], gira: -90, texto: 'NOTICIAS', color: '#6e4a2c' }],
    ['barril', { en: [3.0, 0, -0.5], alto: 0.8, color: '#2b2b38', aros: '#c9962f' }],
    ['fardo', { en: [2.85, 0, 2.0], n: 3, semilla: 3 }],

    // ---- la prensa y su rincón ----
    ['redaccion_imprenta', { en: 'prensa', gira: 8, id: 'prensa' }],
    ['caja', { en: [3.0, 0, -2.2], tam: [0.7, 0.5, 0.5], tipo: 'madera' }],
    ['caja', { en: [3.0, 0.5, -2.2], tam: [0.5, 0.4, 0.4], tipo: 'madera', gira: 12 }],

    // ---- el caballete con el diario ----
    ['redaccion_diario', { en: [1.5, 0, 0], id: 'diario' }],
    ['alfombra', { en: [1.5, 0.015, 1.2], ancho: 1.8, largo: 1.6, color: '#6b2c3a', borde: '#c9962f', motivo: '#4a1c28' }],
    ['libros', { en: [2.5, 0, 0.7], n: 5, apilados: true, semilla: 4 }],

    // ---- el escritorio del editor ----
    ['mesa', { en: 'escritorio', largo: 1.9, ancho: 0.8, color: '#7a4a28', id: 'mesa' }],
    ['alfombra', { en: [-0.8, 0.015, 1.5], ancho: 2.6, largo: 2.4, color: '#7b2d3e', borde: '#d9a830', motivo: '#4a1c28' }],
    ['lampara', { en: [-1.5, 0.78, 0.9], tipo: 'mesa', color: '#c9962f', fuerza: 2.0, alcance: 5, colorLuz: '#ffd08a' }],
    ['redaccion_tintero', { en: [-0.5, 0.78, 1.0] }],
    ['libros', { en: [-1.5, 0.78, 1.2], n: 4, apilados: true, semilla: 9 }],
    ['candelabro', { en: [0.0, 0.78, 0.85], palmatoria: true, fuerza: 0.9 }],
    ['silla', { en: [-2.1, 0, 1.7], gira: 35, color: '#5a3a24' }],
    ['papelera', { en: [-0.05, 0, 1.4], color: '#8a6a3c', papeles: 5 }],

    ['taburete', { en: [-2.2, 0, 0.9], color: '#5a3a24' }],
    ['saco', { en: [-3.0, 0, 2.9], alto: 0.7 }],

    // ---- cuerdas con hojas colgadas ----
    ['redaccion_cuerda', { en: [-0.5, 3.05, -2.3], largo: 5.2, n: 10, caida: 0.28, semilla: 1 }],
    ['redaccion_cuerda', { en: [-3.0, 3.05, -0.5], gira: 90, largo: 4.6, n: 8, caida: 0.25, semilla: 3 }],

    // ---- luces colgantes ----
    ['lampara', { en: [1.5, 3.4, 1.4], tipo: 'techo', alto: 0.9, color: '#c9962f', fuerza: 2.4, alcance: 7, colorLuz: '#ffd9a0' }],
    ['lampara', { en: [-0.8, 3.4, 0.2], tipo: 'techo', alto: 0.8, color: '#c9962f', fuerza: 1.6, alcance: 6, colorLuz: '#ffd9a0' }],
  ],
  banco: {
    centro: [0.3, 1.1, 0], amplitud: 7,
    figurantes: [[-0.8, 0, 0.5], [2.9, 0, 1.2]],
    camaras: [
      { a: 'figurante1', plano: 'medio', focal: 40 },
      { a: 'diario', plano: 'detalle', apunta: 0.62, focal: 35 },
      { pos: [0.6, 1.7, 5.8], mira: [0.4, 1.35, -1], focal: 24 },
      { a: 'diario', alto: 2.4, apunta: 0.55, focal: 40 },
      { pos: [-0.6, 1.5, 2.4], mira: [-2.0, 1.0, -1.7], focal: 28 },
    ],
  },
};
