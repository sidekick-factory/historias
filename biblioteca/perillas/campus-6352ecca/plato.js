// Plató «campus»: exterior de una facultad de negocios a pleno día. Fachada de ladrillo al fondo con el cartel
// «BUSINESS SCHOOL», escalinata y pórtico; césped, bancos, árboles, banderines, estandartes y alumnos con maletín.
// Ruben y Tito, en primer término, miran a la cámara (+Z).
import '../piezas/campus-facultad.js';

const COL = ['#e74c3c', '#2ecc71', '#f1c40f', '#1abc9c', '#ff6fa8', '#ecf0f1', '#e67e22'];
const base = (c0) => ({ ropa: { color: c0, corbata: '#2c3e50' }, variantes: { colores: COL } });

export default {
  luz: { base: 'dia', sol: { az: 38, el: 42 } },
  cielo: { nubes: 8, semilla: 3 },
  suelo: { textura: { tipo: 'adoquin', color: '#cdb8a2' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#6fb25a', semilla: 2 },
    { tipo: 'ciudad', distancia: 150, alto: 46, base: -2, color: '#8fa3c7', semilla: 5 },
  ],
  marcas: {
    ruben: [-0.7, 0, 1.5],
    tito: [0.7, 0, 1.5],
    puerta: [0, 0, -5],
    centro: [0, 0, 0],
  },
  piezas: [
    // edificio: fachada en z = -8,3; peldaños hasta z = -5,0
    ['campus_facultad', { en: [0, 0, -8.3], id: 'facultad' }],
    // plaza y camino
    ['camino', { en: [0, 0.015, -5.6], largo: 9, ancho: 6.2, textura: 'baldosa', color: '#eadfca' }],
    ['camino', { en: [-9.5, 0.015, -3.0], largo: 6.5, ancho: 9, textura: 'hierba', color: '#5db33c' }],
    ['camino', { en: [9.5, 0.015, -3.0], largo: 6.5, ancho: 9, textura: 'hierba', color: '#5db33c' }],
    // arbustos y flores en la fachada
    ['arbusto', { fila: { desde: [-12, 0, -7.3], hasta: [-5, 0, -7.3], n: 4 }, alto: 1.1, flores: '#ff5d73', semilla: 3 }],
    ['arbusto', { fila: { desde: [5, 0, -7.3], hasta: [12, 0, -7.3], n: 4 }, alto: 1.1, flores: '#ffd23f', semilla: 6 }],
    ['flores', { en: [-5.4, 0.02, -5.2], ancho: 1.6, n: 14, semilla: 2 }],
    ['flores', { en: [5.4, 0.02, -5.2], ancho: 1.6, n: 14, semilla: 5 }],
    // estandartes con moneda en asta
    ['estandarte', { en: [-4.0, 0, -4.2], mastil: true, color: '#12306b', color2: '#ffd23f', emblema: 'moneda' }],
    ['estandarte', { en: [4.0, 0, -4.2], mastil: true, color: '#12306b', color2: '#ffd23f', emblema: 'moneda' }],
    // árboles grandes a los lados y al fondo
    ['arbol', { en: [-7.5, 0, -2.0], alto: 7, semilla: 2, color: '#3f9a4a' }],
    ['arbol', { en: [7.8, 0, -1.5], alto: 6.6, semilla: 4, color: '#4faa3c' }],
    ['arbol', { en: [-12.5, 0, -3.5], alto: 8, semilla: 7, color: '#3f9a4a' }],
    ['arbol', { en: [13, 0, -4.5], alto: 7.5, semilla: 9, color: '#58b43a' }],
    ['arbol', { en: [-5.6, 0, 7.5], alto: 6.2, semilla: 11, color: '#4faa3c' }],
    ['arbol', { en: [6.2, 0, 9], alto: 6.6, semilla: 12, color: '#3f9a4a', frutos: '#ff8a3d' }],
    ['arbol', { en: [-16, 0, 2], alto: 7, semilla: 13 }],
    ['arbol', { en: [17, 0, 3], alto: 7, semilla: 14 }],
    // bancos, farolas, papeleras, contenedor
    ['banco_calle', { en: [-5.0, 0, -1.0], gira: 0, color: '#d9783a' }],
    ['banco_calle', { en: [5.0, 0, -0.8], gira: 0, color: '#2fa8a0' }],
    ['banco_calle', { en: [-9.5, 0, 1.0], gira: 35 }],
    ['banco_calle', { en: [9.8, 0, 1.4], gira: -35 }],
    ['farola', { en: [-3.0, 0, 3.5], luz: false, color: '#2a3a52' }],
    ['farola', { en: [3.0, 0, 3.5], gira: 180, luz: false, color: '#2a3a52' }],
    ['farola', { en: [-9.0, 0, -5.0], luz: false, color: '#2a3a52' }],
    ['farola', { en: [9.0, 0, -5.0], gira: 180, luz: false, color: '#2a3a52' }],
    ['contenedor', { en: [-11.0, 0, -0.5], gira: 20, color: '#2fa866' }],
    ['libros', { en: [-5.0, 0.46, -1.0], n: 4 }],
    // banderines de farola a farola
    ['banderines', { en: [-12.8, 5.6, -7.6], largo: 7, n: 12, caida: 0.55 }],
    ['banderines', { en: [5.8, 5.6, -7.6], largo: 7, n: 12, caida: 0.55 }],
    ['banderines', { en: [-9, 4.3, -5.0], largo: 4.2, n: 8, caida: 0.35, colores: ['#e23b3b', '#f6c32c', '#2fa866', '#ffffff'] }],
    // primer término: maceteros y mochilas cerca de cámara, a los lados
    ['maceta', { en: [-2.5, 0, 4.4], alto: 1.2, tiesto: '#c9683f' }],
    ['maceta', { en: [2.6, 0, 4.6], alto: 1.2, tiesto: '#c9683f', semilla: 2 }],
    ['camino', { en: [0, 0.012, 3.2], largo: 60, ancho: 1.2, textura: 'baldosa', color: '#e2d3b8', gira: 90 }],
    ['arbusto', { fila: { desde: [-12, 0, 5.0], hasta: [-3.2, 0, 5.0], n: 4 }, alto: 1.0, flores: '#ff8a3d', semilla: 8 }],
    ['arbusto', { fila: { desde: [3.4, 0, 5.2], hasta: [12, 0, 5.2], n: 4 }, alto: 1.0, flores: '#ffffff', semilla: 9 }],
    ['cartel', { en: [-8.0, 0, 3.0], tipo: 'poste', texto: 'MATRÍCULAS', ancho: 1.7, altoCartel: 0.55, fondo: '#e8503a', gira: 20 }],
    ['cartel', { en: [8.2, 0, 3.0], tipo: 'poste', texto: 'MBA', ancho: 1.2, altoCartel: 0.55, fondo: '#12306b', colorTexto: '#ffd23f', gira: -20 }],
  ],
  multitudes: {
    hacia_der: { tipo: 'fila', en: [-12, 0, -2.4], hasta: [3, 0, -2.4], n: 7, mira: 'der', accion: 'marcha', mueve: { vel: [0.9, 0, 0], desde: 0 }, variantes: 6, semilla: 3, base: base('#e74c3c'), estado: { objeto: 'maletin', expresion: 'contento' } },
    hacia_izq: { tipo: 'fila', en: [12, 0, -3.8], hasta: [-3, 0, -3.8], n: 7, mira: 'izq', accion: 'marcha', mueve: { vel: [-0.9, 0, 0], desde: 0 }, variantes: 6, semilla: 8, base: base('#2ecc71'), estado: { objeto: 'maletin', expresion: 'neutro' } },
    corro: { tipo: 'grupo', en: [8.5, 0, -6.0], n: 5, zona: [4, 2.5], accion: 'quieto', variantes: 5, semilla: 11, base: base('#f1c40f'), estado: { objeto: 'maletin' } },
    corro2: { tipo: 'grupo', en: [-8.0, 0, -5.8], n: 5, zona: [4, 2.5], accion: 'quieto', variantes: 5, semilla: 14, base: base('#1abc9c'), estado: { objeto: 'maletin' } },
  },
  banco: {
    centro: [0, 2, -3],
    amplitud: 18,
    figurantes: [[-0.7, 0, 1.5], [0.7, 0, 1.5]],
    camaras: [
      { a: ['ruben', 'tito'], plano: 'general', lado: 0 },         // el general automático del plano 2
      { pos: [0, 2.2, 10.5], mira: [0, 3.2, -6], focal: 24 },     // arranque del plano 2: general desde atrás
      { pos: [0, 1.5, 4.2], mira: [0, 1.4, 1.5], focal: 30 },     // llegada sobre Ruben y Tito
    ],
  },
};
