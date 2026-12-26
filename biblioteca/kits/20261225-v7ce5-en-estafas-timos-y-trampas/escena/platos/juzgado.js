// juzgado: la sala de un juzgado penal de Brooklyn con la puerta de la celda (Nueva York, EE. UU., 1928)
import '../piezas/juzgado-estrado.js';
import '../piezas/juzgado-mazo.js';
import '../piezas/juzgado-bandera.js';
import '../piezas/juzgado-reja.js';
import '../piezas/juzgado-ventanal.js';
import '../piezas/juzgado-friso.js';

// Sala 9 × 7 m, techo a 4,4 m. Fondo en z = −3,5; el estrado ocupa z de −3,4 a −1,6; la celda, a la derecha, en un tabique en z = −2.
export default {
  luz: {
    base: 'interior_frio',
    letrero: '#f4f1e6',
    sol: { az: 250, el: 36, color: [0.55, 0.95, 1.0], fuerza: 0.75 },
    ambiente: { cielo: [0.2, 0.34, 0.5], suelo: [0.2, 0.15, 0.36] },
    grado: { saturacion: 1.22, contraste: 1.1, vineta: 0.3 },
  },
  cielo: { nubes: 0 },
  suelo: { textura: { tipo: 'tablones', color: '#6a4330', tablas: 7, metros: 1.6 }, y: -0.03 },
  sala: {
    ancho: 9, fondo: 8, alto: 4.4,
    pared: '#5d9a8c', pared_fondo: '#4f8c80',
    suelo: { tipo: 'tablones', color: '#6a4330', tablas: 7, metros: 1.6 },
    techo: '#3a5f5c',
    zocalo: { tipo: 'tablones', color: '#5a321f', tablas: 4, metros: 1.4 }, zocaloAlto: 1.5,
    sombra: true,
    huecos: [
      { pared: 'fondo', x: -3.4, y: 1.3, ancho: 1.1, alto: 2.6 },
      { pared: 'izq', x: -2.3, y: 1.3, ancho: 1.1, alto: 2.6 },
      { pared: 'izq', x: -0.1, y: 1.3, ancho: 1.1, alto: 2.6 },
      { pared: 'izq', x: 2.1, y: 1.3, ancho: 1.1, alto: 2.6 },
      { pared: 'der', x: 0.5, y: 1.3, ancho: 1.1, alto: 2.6 },
      { pared: 'der', x: 2.7, y: 1.3, ancho: 1.1, alto: 2.6 },
    ],
  },
  marcas: {
    centro: [0, 0, 0],
    juez: [-0.8, 0.5, -2.6], parker: [0, 0, 0.8], guardia1: [-1.4, 0, 1.2], guardia2: [1.4, 0, 1.2],
    celda: [3.4, 0, -1.5], calendario: [-1.0, 2.9, -3.98], mazo: [-0.2, 1.5, -2.15],
  },
  piezas: [
    ['juzgado_friso', { en: [0, 0, 0], ancho: 9, fondo: 8, alto: 4.4 }],
    // ventanales de contraluz
    ['juzgado_ventanal', { en: [-3.4, 1.3, -4.0], luz: true, id: 'ventanalFondo' }],
    ['juzgado_ventanal', { en: [-4.5, 1.3, -2.3], gira: 90, luz: true }],
    ['juzgado_ventanal', { en: [-4.5, 1.3, -0.1], gira: 90 }],
    ['juzgado_ventanal', { en: [-4.5, 1.3, 2.1], gira: 90 }],
    ['juzgado_ventanal', { en: [4.5, 1.3, 0.5], gira: -90, luz: true }],
    ['juzgado_ventanal', { en: [4.5, 1.3, 2.7], gira: -90 }],
    // lámparas de techo cálidas
    ['lampara', { tipo: 'techo', en: [-0.4, 4.15, -0.6], alto: 1.2, color: '#c98a2a', fuerza: 2.6, alcance: 8, id: 'lamparaCentro' }],
    ['lampara', { tipo: 'techo', en: [-2.9, 4.15, 1.4], alto: 1.2, color: '#c98a2a', fuerza: 1.5, alcance: 6 }],
    ['lampara', { tipo: 'techo', en: [1.3, 4.15, 1.4], alto: 0.9, color: '#c98a2a', fuerza: 1.5, alcance: 6 }],
    // estrado, mazo, silla del juez, balanza
    ['juzgado_estrado', { en: [0, 0, -2.5], id: 'estrado' }],
    ['silla', { en: [-0.8, 0.55, -3.05], color: '#2c1a12', cojin: '#8a1f2b', escala: 1.35 }],
    ['juzgado_mazo', { en: [-0.2, 1.5, -2.15], escala: 1.3, levantado: -0.4, id: 'mazo' }],
    ['balanza', { en: [1.55, 1.5, -2.2], alto: 0.9, escala: 1.15, id: 'balanza' }],
    ['libros', { en: [0.7, 1.5, -2.1], n: 4, apilados: true, semilla: 3 }],
    // pared del fondo: calendario, bandera
    ['cartel', { tipo: 'pared', en: [-1.0, 2.9, -3.98], texto: '1928', ancho: 1.1, altoCartel: 0.8, fondo: '#fbf6e6', colorTexto: '#b3202c', id: 'calendario' }],
    ['juzgado_bandera', { en: [0.25, 0, -3.65], id: 'bandera' }],
    ['reloj_pared', { en: [1.95, 3.55, -3.98], radio: 0.32, anda: false, hora: 10.1 }],
    // la celda: tabique con la reja, a la derecha
    ['juzgado_reja', { en: [3.4, 0, -2.0], id: 'reja' }],
    ['cartel', { tipo: 'pared', en: [3.4, 2.95, -1.83], texto: 'SING SING', ancho: 1.7, altoCartel: 0.5, fondo: '#0a0a0e', colorTexto: '#ffffff', borde: '#6b6f80', id: 'celda' }],
    // mesa del acusado y de la fiscalía
    ['mesa_simple', { en: [-2.7, 0, 0.1], ancho: 1.6, fondo: 0.8, color: '#7a4a28', id: 'mesaAcusado' }],
    ['silla', { en: [-2.7, 0, 0.95], gira: 180, color: '#4a2a18' }],
    ['silla', { en: [-3.4, 0, 0.8], gira: 160, color: '#4a2a18' }],
    ['libros', { en: [-2.4, 0.75, 0.0], n: 3, apilados: true, semilla: 5 }],
    ['mesa_simple', { en: [2.7, 0, 0.5], ancho: 1.6, fondo: 0.8, color: '#7a4a28' }],
    ['silla', { en: [2.7, 0, 1.3], gira: 180, color: '#4a2a18' }],
    ['libros', { en: [3.0, 0.75, 0.4], n: 5, apilados: false, semilla: 2 }],
    // barandilla del público y bancos
    ['banco_madera', { en: [-2.7, 0, 2.9], largo: 2.4, color: '#7a4a28' }],
    ['banco_madera', { en: [-2.7, 0, 3.7], largo: 2.4, color: '#7a4a28' }],
    ['banco_madera', { en: [2.7, 0, 2.9], largo: 2.4, color: '#7a4a28' }],
    ['banco_madera', { en: [2.7, 0, 3.7], largo: 2.4, color: '#7a4a28' }],
    // alfombra del pasillo, plantas, archivador, estantería
    ['alfombra', { en: [0, 0.02, 0.2], ancho: 2.4, largo: 4.6, color: '#8a2433', borde: '#d9a93a', motivo: '#5c1624' }],
    ['maceta', { en: [-3.9, 0, -3.0], alto: 1.4, color: '#2f9c4a' }],
    ['maceta', { en: [3.9, 0, 1.9], alto: 1.2, color: '#2f9c4a', semilla: 2 }],
    ['archivador', { en: [-4.15, 0, 0.9], gira: 90, color: '#5f7a78' }],
    ['estanteria', { en: [-4.3, 0, -1.2], gira: 90, ancho: 1.4, alto: 2.4, color: '#5a321f', semilla: 4 }],
    ['cuadro', { en: [-4.47, 3.3, 0.9], gira: 90, tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#c9962f', semilla: 3 }],
    ['cuadro', { en: [4.47, 3.45, 1.6], gira: -90, tipo: 'retrato', ancho: 0.8, alto: 1.0, marco: '#c9962f', semilla: 6 }],
    ['papelera', { en: [-3.8, 0, 1.6] }],
  ],
  banco: {
    centro: [0, 1.5, -0.5], amplitud: 9,
    figurantes: [[-0.8, 0.5, -2.6], [0, 0, 0.8]],
    corto: {
      duracion: 4,
      reparto: {
        juez: { cuerpo: 'tunica', altura: 1.75, ropa: { color: '#15121c' }, pelo: 'rizado', colorPelo: '#f2f0ea', gafas: 'redondas', cejas: 'gruesas' },
        parker: { cuerpo: 'tubo', altura: 1.78, ropa: { color: '#4b2e63', patron: 'rayas', color2: '#6b4a85' }, sombrero: 'sombrero', bigote: 'grande', cejas: 'gruesas' },
        guardia1: { cuerpo: 'tubo', ropa: { color: '#8f9aa8' }, sombrero: 'policia' },
        guardia2: { cuerpo: 'tubo', ropa: { color: '#8f9aa8' }, sombrero: 'policia', bigote: 'fino' },
      },
      planos: [
        { plato: 'banco', de: 0, camara: { pos: [-0.3, 2.1, -0.1], mira: [-0.3, 2.05, -3], focal: 28, empuje: 0 },
          actores: { juez: { en: 'juez', pose: 'sostener', expresion: 'serio' } } },
        { plato: 'banco', de: 1, camara: { a: ['parker', 'guardia1', 'guardia2'], plano: 'americano', focal: 35, empuje: 0 },
          actores: { parker: { en: 'parker', pose: 'abajo', expresion: 'miedo' }, guardia1: { en: 'guardia1', mira: 'der', pose: 'jarras', expresion: 'serio' }, guardia2: { en: 'guardia2', mira: 'izq', pose: 'jarras', expresion: 'serio' } } },
        { plato: 'banco', de: 2, camara: { pos: [-3.3, 2.1, 3.85], mira: [0.9, 1.5, -2.0], focal: 18, empuje: 0 },
          actores: { juez: { en: 'juez', pose: 'sostener' }, parker: { en: 'parker', pose: 'abajo', expresion: 'miedo' }, guardia1: { en: 'guardia1', mira: 'der' }, guardia2: { en: 'guardia2', mira: 'izq' } } },
        { plato: 'banco', de: 3, camara: { pos: [-0.4, 1.8, -0.7], mira: [-0.5, 1.72, -2.4], focal: 30, empuje: 0 },
          actores: { juez: { en: 'juez', pose: 'sostener', expresion: 'enfado' } } },
      ],
    },
    camaras: [
      { pos: [-0.3, 2.1, -0.1], mira: [-0.3, 2.05, -3], focal: 28 },
      { a: ['parker', 'guardia1', 'guardia2'], plano: 'americano', focal: 35 },
      { pos: [-3.3, 2.1, 3.85], mira: [0.9, 1.5, -2.0], focal: 18 },
      { pos: [-0.4, 1.8, -0.7], mira: [-0.5, 1.72, -2.4], focal: 30 },
    ],
  },
};
