// oficina-newton: despacho de un inversionista de Massachusetts (Brookline, EE. UU., 1904): madera oscura, escritorio con libro de cuentas, ventana al atardecer, reloj que corre.
import '../piezas/oficina-boiserie.js';
import '../piezas/oficina-libro-cuentas.js';
import '../piezas/oficina-globo.js';
import '../piezas/oficina-perchero.js';
import '../piezas/oficina-ticker.js';
import '../piezas/oficina-techo.js';

export default {
  luz: { base: 'atardecer', sol: { az: 140, el: 15, color: [1.0, 0.52, 0.18], fuerza: 1.9 }, ambiente: { cielo: [0.42, 0.3, 0.5], suelo: [0.42, 0.26, 0.3] }, grado: { exposicion: 1.12, vineta: 0.2 } },
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'adoquin', color: '#c07a6a' }, y: -0.05 },
  fondos: [
    { tipo: 'ciudad', distancia: 70, alto: 34, base: -2, luces: true, encendidas: 0.35, color: '#b8587a', color2: '#e8826a' },
    { tipo: 'colinas', distancia: 300, alto: 50, base: -3, color: '#8b4a8e' },
  ],
  sala: {
    ancho: 7, fondo: 6, alto: 3.2,
    pared: '#7a3b1b', suelo: 'tablones', techo: '#3a1c10', zocalo: '#4a2410', zocaloAlto: 0.14,
    huecos: [
      { pared: 'fondo', x: -1.9, y: 1.0, ancho: 1.5, alto: 1.7 },
      { pared: 'der', x: -1.4, y: 1.0, ancho: 1.3, alto: 1.7 },
    ],
    sombra: true,
  },
  marcas: { newton: [0, 0, -1.6], cassie: [-0.7, 0, 0.6], escritorio: [0, 0, -1.2], centro: [0, 0, -0.4] },
  piezas: [
    // madera de las paredes (z = -3 fondo, x = 3.5 derecha, x = -3.5 izquierda)
    ['oficina_boiserie', { en: [0, 0, -2.99], ancho: 7, alto: 3.2, huecos: [[-2.65, -1.15]], panel: 2.3, id: 'pared_fondo' }],
    ['oficina_boiserie', { en: [3.49, 0, 0], gira: -90, ancho: 6, alto: 3.2, huecos: [[-2.05, -0.75]] }],
    ['oficina_boiserie', { en: [-3.49, 0, 0], gira: 90, ancho: 6, alto: 3.2 }],
    // ventanas y cortinas
    ['ventana', { en: [-1.9, 1.0, -2.99], ancho: 1.5, alto: 1.7, marco: '#3a1c10', cortinas: '#a8182e' }],
    ['ventana', { en: [3.49, 1.0, -1.4], gira: -90, ancho: 1.3, alto: 1.7, marco: '#3a1c10', cortinas: '#a8182e' }],
    // reloj, cuadro y estantería
    ['reloj_pared', { en: [0.47, 2.12, -2.98], escala: 1.45, anda: true, velocidad: 6000, id: 'reloj', hora: 4.1, color: '#ffdc8a', marco: '#3a1c10' }],
    ['cuadro', { en: [2.35, 1.95, -2.98], ancho: 0.9, alto: 0.7, tipo: 'retrato', marco: '#d9972a', semilla: 4 }],
    ['estanteria', { en: [-3.0, 0, -2.8], ancho: 1.2, alto: 2.4, fondo: 0.34, color: '#6e3519', semilla: 3 }],
    ['estanteria', { en: [-3.34, 0, -1.2], gira: 90, ancho: 1.2, alto: 2.4, fondo: 0.34, color: '#6e3519', semilla: 8 }],
    // suelo
    ['alfombra', { en: [0, 0.02, -0.1], ancho: 3.6, largo: 4.6, color: '#1d6f93', borde: '#f0b830', motivo: '#0f3d63' }],
    // escritorio y lo que hay encima (tablero a 0.75)
    ['escritorio', { en: [0, 0, -1.2], ancho: 2.0, fondo: 0.7, color: '#a05a2a', patas: '#3a1c10', id: 'escritorio' }],
    ['silla_oficina', { en: [-0.1, 0, -2.2], color: '#9a2430', base: '#2a1a14' }],
    ['oficina_libro_cuentas', { en: [-0.3, 0.75, -1.0], escala: 0.55, id: 'libro' }],
    ['calculadora', { en: [0.3, 0.75, -1.2], escala: 0.5, texto: '4.000', color: '#7a4a22', id: 'calculadora' }],
    ['lampara', { tipo: 'mesa', en: [-0.85, 0.75, -1.35], color: '#d6502a', fuerza: 1.2, alcance: 3 }],
    ['libros', { en: [0.8, 0.75, -1.1], n: 4, semilla: 2 }],
    ['cuadro', { en: [-0.7, 2.25, -2.98], ancho: 0.5, alto: 0.65, tipo: 'retrato', marco: '#d9972a', semilla: 11 }],
    ['oficina_techo', { en: [0, 3.2, 0], ancho: 7, fondo: 6, vigas: 4 }],
    ['lampara', { tipo: 'techo', en: [-1.3, 3.2, -0.6], alto: 0.75, color: '#d9972a', fuerza: 1.4, alcance: 5 }],
    // rincones
    ['oficina_perchero', { en: [3.0, 0, -2.5] }],
    ['oficina_globo', { en: [-2.7, 0, -0.5] }],
    ['oficina_ticker', { en: [2.5, 0, -1.9] }],
    ['maceta', { en: [-3.0, 0, 1.2], alto: 1.2 }],
    ['papelera', { en: [1.2, 0, -2.2] }],
    ['silla', { en: [-1.5, 0, 0.4], gira: 25, color: '#6e3519' }],
    ['cuadro', { en: [3.48, 1.9, 0.9], gira: -90, ancho: 1.1, alto: 0.8, tipo: 'mapa', marco: '#d9972a', semilla: 2 }],
    ['cuadro', { en: [-3.48, 1.9, 0.6], gira: 90, ancho: 0.9, alto: 1.1, tipo: 'paisaje', marco: '#d9972a', semilla: 6 }],
    ['sofa', { en: [3.0, 0, 0.5], gira: -90, color: '#a8182e', cojines: 2 }],
    ['planta', { en: [3.0, 0, -0.9], alto: 1.4 }],
    ['lampara', { tipo: 'pie', en: [2.9, 0, 0.8], color: '#d6502a', fuerza: 1.3, alcance: 5 }],
  ],
  banco: {
    centro: [0, 0, -0.4], amplitud: 4,
    figurantes: [[0, 0, -1.6], [-0.7, 0, 0.6]],
    camaras: [
      { a: 'figurante1', plano: 'medio' },
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 15 },
      { pos: [2.6, 1.6, 2.7], mira: [-0.4, 1.2, -1.8], focal: 22 },
      { pos: [-2.6, 1.5, 2.7], mira: [1.8, 1.1, -1.0], focal: 22 },
    ],
  },
};
