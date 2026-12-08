// La plaza de internet: ventanilla CAJA cerrada a la izquierda, la gente lanzando monedas a un cofre ante Khalil.
import '../piezas/plaza-cartel.js';
import '../piezas/plaza-caseta.js';
import '../piezas/plaza-lluvia.js';
import '../piezas/plaza-globos.js';
import '../piezas/plaza-fuente.js';
import '../piezas/plaza-poste.js';

const FOTO_GENTE = ['#3d7fd9', '#e23b8a', '#4faa3c', '#8a4fd9', '#f2d230', '#2fb3c9', '#e23b3b', '#f3ead7'];
const baseGente = (c0) => ({
  ropa: { color: c0 }, pelo: 'corto', cejas: 'gruesas',
  variantes: { sombreros: ['gorro', 'visera', 'boina', null, 'gorra', 'cinta'], pelos: ['corto', 'largo', 'rizado', 'coleta', 'flequillo', 'tupe'], colores: FOTO_GENTE },
});
const FESTIVO = { expresion: 'risa', objeto: 'moneda', pose: 'arriba' };

export default {
  luz: { base: 'dia', sol: { az: 55, el: 36 }, grado: { saturacion: 1.16, contraste: 1.07 } },
  cielo: { nubes: 9 },
  suelo: { textura: { tipo: 'adoquin', color: '#d8c4a6' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 70, base: -4, color: '#4fa860', color2: '#7bc65a', semilla: 3 },
    { tipo: 'ciudad', distancia: 200, alto: 55, base: -2, bruma: 0.35, semilla: 7 },
  ],
  marcas: {
    ventanilla: [-4.5, 0, -3],
    gerardo_caja: [-4.5, 0, -3.8],
    khalil_plaza: [1.8, 0, -2.2],
    cofre: [2.6, 0, -3.4],
    centro: [0, 0, 0],
  },
  piezas: [
    // --- la caja cerrada (izquierda) ---
    ['plaza_caseta', { en: [-4.5, 0, -3.1], ancho: 3.4, fondo: 2.0, alto: 3.3, id: 'caseta' }],
    ['ventanilla', { en: [-4.5, 0, -3], ancho: 3.4, alto: 3.1, texto: 'CAJA', color: '#f0dcae', id: 'ventanilla' }],
    ['plaza_cartel', { en: [-4.5, 0.3, -2.84], ancho: 1.5, alto: 0.5, id: 'cartel_cerrado' }],
    ['banco_calle', { en: [-7.4, 0, -2.4], color: '#2f8fd9' }],
    ['maceta', { en: [-2.4, 0, -2.9], alto: 1.2 }],
    ['buzon', { en: [-6.6, 0, -3.1], texto: 'WEB', color: '#2a57c9' }],
    // --- el centro: alfombra festiva, cofre, premios ---
    ['alfombra', { en: [2.3, 0, -2.9], ancho: 6, redonda: true, color: '#7a4fd0', borde: '#ffd23f', motivo: '#e23b8a' }],
    ['cofre_tesoro', { en: [2.6, 0, -3.4], escala: 1.4, abierto: true, angulo: 108, oro: true, luz: true, id: 'cofre' }],
    ['monedas', { en: [3.55, 0, -3.0], tipo: 'monton', n: 40, radio: 0.09 }],
    ['monedas', { en: [1.4, 0, -4.1], tipo: 'monton', n: 28, radio: 0.09 }],
    ['saco_dinero', { en: [3.7, 0, -4.1], abierto: true }],
    ['saco_dinero', { en: [1.2, 0, -3.6], abierto: true, alto: 0.55 }],
    ['billete', { en: [3.1, 0.02, -2.0], tumbado: true, ancho: 0.6, gira: 25 }],
    ['billete', { en: [1.3, 0.02, -2.9], tumbado: true, ancho: 0.6, gira: -30 }],
    ['plaza_lluvia', { destino: [2.6, 1.15, -3.4], n: 20 }],
    // --- pancarta, banderines, globos ---
    ['pancarta', { en: [2.1, 0, -6.3], ancho: 4.6, alto: 3.0, texto: '¡TENÍAS RAZÓN!', fondo: '#fff3b0', colorTexto: '#d1204f', id: 'pancarta' }],
    ['banderines', { en: [-0.5, 4.8, -6.0], largo: 9, n: 15, caida: 0.7 }],
    ['banderines', { en: [7.0, 4.4, -5.0], largo: 8.0, n: 14, caida: 0.6, gira: -22 }],
    ['plaza_poste', { en: [-5, 0, -6.0] }], ['plaza_poste', { en: [4, 0, -6.0] }],
    ['plaza_poste', { en: [3.3, 0, -6.5], alto: 4.15 }], ['plaza_poste', { en: [10.7, 0, -3.5], alto: 4.15 }],
    ['plaza_globos', { en: [-1.2, 0, -2.0] }],
    ['plaza_globos', { en: [5.2, 0, -2.4], colores: ['#3d7fd9', '#e23b8a', '#4faa3c', '#f6d230', '#9b5de5', '#e23b3b'] }],
    ['plaza_globos', { en: [-2.0, 0, -4.4], alto: 2.0, escala: 0.9 }],
    // --- fondo: fuente, edificios, quioscos, árboles ---
    ['plaza_fuente', { en: [-0.5, 0, -10.5], escala: 1.3 }],
    ['edificio', { en: [-17, 0, -14], ancho: 11, fondo: 8, pisos: 7, color: '#8fb8e8' }],
    ['edificio', { en: [17, 0, -15], ancho: 11, fondo: 8, pisos: 5, color: '#9fd8b4' }],
    ['edificio', { en: [-6.5, 0, -24], ancho: 8, fondo: 7, pisos: 9, color: '#f0d9d9' }],
    ['edificio', { en: [7.5, 0, -26], ancho: 9, fondo: 7, pisos: 6, color: '#f2e6a8' }],
    ['kiosco', { en: [8.8, 0, -8], texto: 'LIKES', color: '#2a8f6f', toldo: '#e23b8a' }],
    ['puesto', { en: [-7.6, 0, -8.5], genero: 'fruta', color: '#3d7fd9' }],
    ['arbol', { en: [-8.5, 0, -6], alto: 6.5, semilla: 3 }],
    ['arbol', { en: [9.2, 0, -5.2], alto: 6, semilla: 5 }],
    ['arbol', { en: [11, 0, -11], alto: 7, semilla: 8 }],
    ['arbol', { en: [-10.5, 0, -11], alto: 7, semilla: 2, tipo: 'redondo' }],
    ['farola', { en: [-6.6, 0, -6.2], luz: false }],
    ['farola', { en: [6.4, 0, -7.2], luz: false }],
    // --- primer término ---
    ['flores', { en: [-3.0, 0, 1.4], ancho: 1.6, n: 16 }],
    ['flores', { en: [5.8, 0, 0.6], ancho: 1.4, n: 14, colores: ['#e23b8a', '#ffffff', '#9b5de5', '#ffd23f'] }],
    ['arbusto', { en: [-5.6, 0, 0.4], flores: '#ff5d73' }],
    ['arbusto', { en: [7.4, 0, -1.4], flores: '#ffd23f' }],
    ['banco_calle', { en: [-1.5, 0, 2.2], color: '#8a5a34' }],
    ['contenedor', { en: [9.4, 0, 1.0], color: '#2fa866' }],
    ['hierba', { dispersa: { n: 8, zona: [-9, -8, 9, 2], semilla: 4, libre: [[0, -3, 5]], separa: 3 } }],
  ],
  multitudes: {
    gente: { tipo: 'formacion', en: [2.4, 0, -5.4], filas: 3, columnas: 10, separa: [0.95, 0.9], escalon: 0.12, accion: 'vitorea', mira: 'mezcla', variantes: 8, semilla: 11, desorden: 0.35, base: baseGente('#3d7fd9'), estado: FESTIVO },
    gente_der: { tipo: 'grupo', en: [4.9, 0, -3.6], zona: [2.6, 3.4], n: 6, separa: 0.8, accion: 'vitorea', mira: 'izq', variantes: 8, semilla: 23, base: baseGente('#e23b8a'), estado: FESTIVO },
    gente_izq: { tipo: 'grupo', en: [-0.4, 0, -3.9], zona: [1.6, 3.0], n: 4, separa: 0.8, accion: 'vitorea', mira: 'der', variantes: 8, semilla: 31, base: baseGente('#4faa3c'), estado: FESTIVO },
  },
  banco: {
    centro: [0, 0, -3], amplitud: 11,
    figurantes: [[-4.5, 0, -3.8], [1.8, 0, -2.2]],
    camaras: [
      { a: 'ventanilla', plano: 'conjunto', focal: 35 },
      { a: 'figurante2', plano: 'americano', focal: 35 },
      { a: [0.5, 1.8, -3.5], alto: 14, apunta: 0.5, lado: 0, altura: 6, focal: 28 },
      { a: 'cofre', plano: 'entero', lado: 12, focal: 35 },
    ],
  },
};
