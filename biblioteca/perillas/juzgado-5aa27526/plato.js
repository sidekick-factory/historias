// Sala de un tribunal federal de Nueva York (2019), de día. Sala 10 × 8 m: la pared del fondo está en z = −4.
// Estrado (tarima, id `estrado`) al fondo con el sillón del juez; banderas a los lados; balanza dorada sobre el panelado;
// banquillo a la izquierda con la pizarra de las cinco rayas; bancos de público a la derecha.
import '../piezas/juzgado-bandera.js';
import '../piezas/juzgado-rayas.js';
import '../piezas/juzgado-tribuna.js';
import '../piezas/juzgado-sillon.js';
import '../piezas/juzgado-banquillo.js';
import '../piezas/juzgado-banca.js';
import '../piezas/juzgado-panelado.js';
import '../piezas/juzgado-vigas.js';

const E = 0.5;   // alto de la tarima del juez
export default {
  luz: { base: 'dia', sol: { az: 150, el: 38 }, grado: { exposicion: 1.12, saturacion: 1.15 } },
  cielo: { nubes: 6 },
  sala: {
    ancho: 10, fondo: 8, alto: 4.6,
    pared: { tipo: 'tablones', color: '#e0a05a', tablas: 9, metros: 2.2, semilla: 4 },
    suelo: { tipo: 'tablones', color: '#a8602c', tablas: 6, metros: 2, vertical: false },
    techo: { tipo: 'tablones', color: '#9a5224', tablas: 8, vertical: false, metros: 2 },
    zocalo: { tipo: 'madera', color: '#8a3f17' }, zocaloAlto: 1.15,
    huecos: [
      { pared: 'fondo', x: -3.7, y: 1.3, ancho: 1.4, alto: 2.6 },
      { pared: 'fondo', x: 3.7, y: 1.3, ancho: 1.4, alto: 2.6 },
    ],
    sombra: true,
  },
  fondos: [{ tipo: 'ciudad', distancia: 120, alto: 55, base: -4, luces: false }],
  marcas: {
    centro: [0, 0, 0],
    juez: [0, E, -3],
    banquillo: [-2.2, 0, -1],
    publico: [2, 0, 1],
    rayas: [-3.3, 0, -1.9],
    mazo: [0.9, E + 0.85, -2.5],
  },
  piezas: [
    // estrado
    ['tarima', { en: [0, 0, -2.8], ancho: 6.4, fondo: 2.4, alto: E, color: '#b36a2e', faldon: '#b3202b', id: 'estrado' }],
    ['juzgado_sillon', { en: [0, E, -3.55] }],
    ['juzgado_tribuna', { en: [0, E, -2.4] }],
    ['libros', { en: [-1.35, E + 0.85, -2.45], n: 4, semilla: 3 }],
    ['libros', { en: [1.4, E + 0.85, -2.5], n: 3, semilla: 5, apilados: false }],
    ['juzgado_bandera', { en: [-2.25, E, -3.6], tipo: 'eeuu', lado: 1, ancho: 1.15, alto: 0.75, id: 'bandera_eeuu' }],
    ['juzgado_bandera', { en: [2.25, E, -3.6], tipo: 'azul', lado: -1, ancho: 1.15, alto: 0.75, id: 'bandera_azul' }],
    // fondo: panelado de nogal con la balanza, ventanales con cortinas
    ['juzgado_panelado', { en: [0, 0, -3.93], ancho: 3.4, alto: 4.2, color: '#b0642c' }],
    ['balanza', { en: [0, 2.62, -3.78], escala: 1.5, id: 'balanza', oro: false }],
    ['ventana', { en: [-3.7, 1.3, -4], ancho: 1.4, alto: 2.6, marco: '#fff3d6', cortinas: '#b3202b' }],
    ['ventana', { en: [3.7, 1.3, -4], ancho: 1.4, alto: 2.6, marco: '#fff3d6', cortinas: '#b3202b' }],
    ['cartel', { en: [0, 4.38, -3.98], tipo: 'pared', texto: 'TRIBUNAL DE DISTRITO DE EE. UU.', ancho: 2.9, altoCartel: 0.3, fondo: '#1f3f9e', colorTexto: '#f6d36a' }],
    ['cuadro', { en: [-4.99, 2.5, -2.2], gira: 90, tipo: 'retrato', ancho: 0.9, alto: 1.15, semilla: 2 }],
    ['cuadro', { en: [4.99, 2.5, -2.2], gira: -90, tipo: 'retrato', ancho: 0.9, alto: 1.15, semilla: 5 }],
    // banquillo y pizarra de las cinco rayas
    ['juzgado_banquillo', { en: [-2.2, 0, -1], id: 'banquillo_obj' }],
    ['juzgado_rayas', { en: [-3.3, 0, -1.9], ancho: 1.3, alto: 1.0, gira: 12, id: 'cinco_rayas' }],
    // público a la derecha
    ['juzgado_banca', { en: [3.2, 0, 0.2], largo: 3.2 }],
    ['juzgado_banca', { en: [3.2, 0, 2.2], largo: 3.2 }],
    ['juzgado_banca', { en: [3.2, 0, 3.4], largo: 3.2 }],
    // mesas de los abogados y testigo
    ['mesa', { en: [-0.7, 0, 1.2], largo: 2.0, ancho: 0.8 }],
    ['mesa', { en: [1.25, 0, 1.2], largo: 1.6, ancho: 0.8 }],
    ['libros', { en: [-0.4, 0.78, 1.15], n: 3, semilla: 8 }],
    ['libros', { en: [1.35, 0.78, 1.2], n: 4, semilla: 9, apilados: false }],
    ['silla', { en: [1.25, 0, 1.9], gira: 180 }],
    ['silla', { en: [-1.2, 0, 1.9], gira: 180 }],
    ['silla', { en: [-0.2, 0, 1.9], gira: 180 }],
    ['juzgado_vigas', { en: [0, 4.6, -0.5], n: 4, dz: 2.2 }],
    // ambiente
    ['alfombra', { en: [0, 0.012, 0.3], ancho: 2.6, largo: 5.6, color: '#1f3f9e', borde: '#f2b51d', motivo: '#162d73' }],
    ['lampara', { en: [-2.3, 4.6, -0.5], tipo: 'techo', alto: 1.0, color: '#f2b51d', luz: true, fuerza: 1.3, alcance: 8 }],
    ['lampara', { en: [2.3, 4.6, -0.5], tipo: 'techo', alto: 1.0, color: '#f2b51d', luz: true, fuerza: 1.3, alcance: 8 }],
    ['planta', { en: [-4.3, 0, 0.8], alto: 1.4, semilla: 3 }],
    ['planta', { en: [4.4, 0, -3.5], alto: 1.4, semilla: 6 }],
    ['estanteria', { en: [-4.84, 0, 1.6], gira: 90, ancho: 1.6, alto: 2.3, semilla: 4 }],
    ['estanteria', { en: [4.84, 0, -0.6], gira: -90, ancho: 1.6, alto: 2.3, semilla: 7 }],
  ],
  banco: {
    centro: [0, 1.6, -2.4], amplitud: 9,
    figurantes: [[0, E, -3], [-2.2, 0, -1]],
    camaras: [
      { pos: [0, 2.2, 2.6], mira: [0, 1.8, -3], focal: 34 },
      { pos: [-1.2, 1.9, 2.6], mira: [-2.9, 1.6, -1], focal: 38 },
      { a: [0.5, 1.9, -0.5], alto: 10, focal: 28, altura: 8 },
    ],
  },
};
