// obra — el patio de obra ante el juzgado del condado a medio construir, Nueva York, EE. UU., 1869
import '../piezas/obra-juzgado.js';
import '../piezas/obra-andamio.js';
import '../piezas/obra-pila.js';
import '../piezas/obra-muroyeso.js';
import '../piezas/obra-grua.js';
import '../piezas/obra-ladrillos.js';
import '../piezas/obra-monton.js';

// Cámaras de los planos reales (1, 2, 3, 4, 7, 8, 11, 14, 15) para el banco de pruebas.
const camaras = [
  { a: 'etiqueta', plano: 'medio', focal: 40 },                                              // 1
  { a: 'sillas', plano: 'gran_general', altura: 14, focal: 35 },                              // 2
  { pos: [0.5, 0.9, 5.0], mira: [0, 5.2, -8], focal: 20 },                                    // 3 (contrapicado)
  { a: 'presupuesto', plano: 'medio', focal: 40 },                                           // 4
  { a: 'yesero', plano: 'medio', lado: 12, focal: 40 },                                      // 7
  { a: ['yesero', 'pila_dinero'], plano: 'americano', focal: 40 },                           // 8
  { a: 'pila_gigante', plano: 'general', focal: 35 },                                        // 11
  { a: ['jefe', 'yesero', 'oficinista'], plano: 'conjunto', altura: -6, focal: 35 },         // 14
  { a: 'sillas', plano: 'primer', focal: 35 },                                               // 15
];

export default {
  luz: 'dia',
  cielo: { nubes: 6 },
  suelo: { textura: { tipo: 'tierra', color: '#d2b07a' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 260, alto: 40, base: -3, color: '#8bb27a', color2: '#a9c58e', bruma: 0.35 },
    { tipo: 'pueblo', distancia: 70, alto: 11, base: 0, bruma: 0.2, semilla: 4 },
  ],
  marcas: {
    jefe: [-1.5, 0, 1.9], oficinista: [0.3, 0, 1.4], yesero: [1.9, 0, 1.5], editor: [3.0, 0, 2.3],
    muro_yeso: [3.4, 0, -0.4], sillas: [-1.0, 0, -1.3], etiqueta: [-2.7, 0, 1.65], presupuesto: [-4.6, 0, 0.2],
    pila: [3.6, 0, 1.5],
    // marcas añadidas para los planos 4 y 11 (a mano, junto a sus objetos)
    oficinista_pres: [-3.8, 0, 1.1], oficinista_pila: [4.7, 0, 0.5], jefe_pila: [5.7, 0, 1.0], pila_gigante: [6.3, 0, -3.6],
    juzgado: [0, 0, -8], farola: [-2.2, 0, 0.3],
  },
  piezas: [
    // --- el edificio y su obra ---
    ['obra_juzgado', { en: [0, 0, -8], id: 'juzgado' }],
    ['obra_andamio', { en: [5.2, 0, -8.2], largo: 3.8, pisos: 3, id: 'andamio_der', semilla: 2 }],
    ['obra_andamio', { en: [-5.6, 0, -8.2], largo: 3.6, pisos: 2, id: 'andamio_izq', semilla: 3, color: '#a67a4a' }],
    ['obra_grua', { en: [7.6, 0, -6.2], gira: 180, pluma: 5, id: 'grua' }],
    ['banderines', { en: [-5.6, 3.7, -7.55], largo: 3.6, n: 8, caida: 0.35 }],
    ['banderines', { en: [5.2, 5.9, -7.55], largo: 3.8, n: 8, caida: 0.35 }],
    ['escalera_mano', { en: [-7.9, 0, -7.7], alto: 4, id: 'escalera' }],
    ['columna', { en: [-6.3, 0.34, -4.6], gira: [0, 18, 90], alto: 3.2, id: 'tambor1' }],
    ['columna', { en: [-4.4, 0.34, -6.0], gira: [0, -32, 90], alto: 2.4, rota: true }],
    ['roca', { en: [4.0, 0, -5.4], tam: 0.9, color: '#eae2cf', semilla: 3 }],
    ['roca', { en: [-7.0, 0, -6.3], tam: 0.8, color: '#e6ddc8', semilla: 5 }],
    ['obra_ladrillos', { en: [-6.3, 0, -3.0], gira: 12 }],
    ['obra_ladrillos', { en: [2.9, 0, -6.1], gira: -8 }],
    ['carretilla_oro', { en: [-3.3, 0, -5.4], oro: false, gira: 40, color: '#3f7fb5' }],
    ['barril', { fila: { desde: [7.0, 0, -1.3], hasta: [7.0, 0, 0.0], n: 2 } }],
    ['barril', { en: [-7.0, 0, 0.8] }],
    ['caja', { en: [-6.9, 0, -0.8], tam: 0.9 }],
    ['caja', { en: [-6.2, 0, -1.3], tam: 0.7, tipo: 'carton' }],
    ['fardo', { en: [7.3, 0, 1.3], n: 4 }],
    ['valla', { en: [-8.8, 0, -1.0], gira: 90, largo: 8, tipo: 'madera', color: '#5a86b5' }],
    ['valla', { en: [9.6, 0, -1.0], gira: 90, largo: 8, tipo: 'madera', color: '#5a86b5' }],
    ['arbol', { dispersa: { n: 6, zona: [-24, -24, -12, -12], semilla: 3, escala: [0.9, 1.4] } }],
    ['arbol', { dispersa: { n: 6, zona: [12, -24, 24, -12], semilla: 7, escala: [0.9, 1.4] } }],
    // --- los carteles de la historia ---
    ['cartel', { en: [-5.6, 1.75, -7.5], tipo: 'pared', ancho: 3.5, altoCartel: 1.05, texto: 'NUEVO JUZGADO DEL CONDADO', fondo: '#2b4a8c', colorTexto: '#fff6dc', id: 'cartel_obra' }],
    ['cartel', { en: [-4.6, 0, 0.2], tipo: 'poste', ancho: 1.9, altoCartel: 0.85, alto: 2.2, texto: 'PRESUPUESTO $250,000', fondo: '#f0b429', colorTexto: '#2a1a2e', id: 'presupuesto' }],
    ['saco_dinero', { en: [-3.95, 0, 0.75], alto: 0.55, id: 'saquito' }],
    // --- 3 mesas y 40 sillas ---
    ['mesa_simple', { fila: { desde: [-3.0, 0, -3.8], hasta: [1.4, 0, -3.8], n: 3 }, escala: 1.6, color: '#7a5030', id: 'mesas' }],
    ['silla', { rejilla: { origen: [-3.25, 0, -2.4], nx: 10, nz: 4, dx: 0.5, dz: 0.75 }, color: '#a56c3a', id: 'sillas' }],
    ['obra_monton', { en: [-2.7, 0, 1.5], id: 'monton' }],
    ['cartel_precio', { en: [-2.65, 0.9, 1.7], texto: '$179,729', alto: 1.9, tam: 1.5, color: '#f2a81d', colorTexto: '#2a1a2e', id: 'etiqueta' }],
    // --- el yeso y el dinero ---
    ['obra_muroyeso', { en: [3.4, 0, -0.4], id: 'muro_yeso' }],
    ['cubo', { en: [0.9, 0, 0.9], color: '#8a96a4', agua: '#f4f0e6' }],
    ['obra_pila', { en: [3.6, 0, 1.5], id: 'pila_dinero' }],
    ['obra_pila', { en: [6.3, 0, -3.6], escala: 2, id: 'pila_gigante', semilla: 5, filas: 4 }],
    ['cartel', { en: [6.6, 0, -1.6], tipo: 'dos_postes', ancho: 2.8, altoCartel: 0.9, alto: 2.7, texto: '$12,000,000', fondo: '#1f7a4d', colorTexto: '#ffe38a', id: 'total' }],
    // --- suelo y primer término ---
    ['camino', { en: [0.2, 0.02, -2.0], largo: 16, ancho: 3.4, textura: 'adoquin', color: '#b9aebd' }],
    ['camino', { en: [-0.4, 0.015, 8.0], largo: 8, ancho: 5, textura: 'tierra', color: '#a98558' }],
    ['charco', { en: [-1.0, 0.02, 3.6], ancho: 1.6, fondo: 0.9 }],
    ['charco', { en: [5.4, 0.02, 3.0], ancho: 1.2, fondo: 0.8 }],
    ['barril', { en: [-4.6, 0, 3.4] }], ['saco', { en: [-3.9, 0, 3.7], tumbado: true }], ['caja', { en: [-5.2, 0, 4.0], tam: 0.7, gira: 20 }],
    ['obra_ladrillos', { en: [5.0, 0, 3.8], gira: -20 }], ['saco', { en: [5.9, 0, 3.3] }],
    ['tablon', { en: [-6.0, 0, 6.0], gira: 25 }],
    ['roca', { dispersa: { n: 14, zona: [-9, -3, 9, 7], semilla: 9, escala: [0.15, 0.35], libre: [[0, 1.5, 4]] }, color: '#a8a095' }],
    ['hierba', { dispersa: { n: 16, zona: [-9, -5, 9, 8], semilla: 11, escala: [0.45, 0.8], libre: [[0, 1.5, 6.5], [4, 0, 3], [-4, 0, 3]] } }],
    // --- la farola ---
    ['farola', { en: [-2.2, 0, 0.3], id: 'farola', color: '#2f3340', fuerza: 4.2, alcance: 15, colorLuz: '#ffd08a' }],
  ],
  multitudes: {
    obreros: { tipo: 'grupo', en: [0, 0, -6.2], n: 14, zona: [12, 1.6], accion: 'marcha', variantes: 6, semilla: 4, altura: 1.55,
      base: { ropa: { color: '#7b8aa3', patron: 'peto', color2: '#d8cfb4' }, sombrero: 'gorra', variantes: { sombreros: ['gorra', 'boina', 'sombrero'], colores: ['#7b8aa3', '#8c7a5e', '#9aa39b', '#6f8f86'] } },
      estado: { pose: 'sostener', expresion: 'serio' } },
    gente: { tipo: 'grupo', en: [0, 0, 5.2], n: 26, zona: [9, 3], accion: 'quieto', variantes: 8, semilla: 6,
      base: { ropa: { color: '#8a8f99' }, sombrero: 'sombrero', variantes: { sombreros: ['sombrero', 'gorra', 'bonete'], colores: ['#8a8f99', '#a0907a', '#6f8aa0', '#b09a8a', '#7a9a8a'] } },
      estado: { expresion: 'neutro' } },
  },
  banco: { centro: [0, 0, -1], amplitud: 18, figurantes: [[-1.5, 0, 1.9], [1.9, 0, 1.5]], camaras },
};
