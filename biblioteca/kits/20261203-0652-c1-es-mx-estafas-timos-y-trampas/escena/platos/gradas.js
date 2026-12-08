import '../piezas/gradas-grada.js';
import '../piezas/gradas-marcador.js';

// GRADAS: la clase vista desde el profe (planos 6, 7, 14). La cámara está en +Z mirando a los alumnos.
// Sala de 12 x 9,4 x 6 m (pared del fondo en z = −4,7). Cuatro gradas de 0,45 m: fila f de pie en y = 0,45 + 0,45·f, z = 0,2 − 1,1·f.
// Delante, el suelo libre (z 0,8 a 4,7) para beto y lupe. La alumna está en la primera grada, en el hueco que le deja la multitud.
const Y0 = 0.45, ESC = 0.45, DZ = 1.1, Z0 = 0.2, FILAS = 4, COLS = 9, DX = 1.15;
const yF = (i) => Y0 + ESC * i, zF = (i) => Z0 - DZ * i;

// libros y portátiles sobre los pupitres (x, fila)
const sobre = [];
const cosas = [
  [-4.6, 0, 'libros', 11, 3], [-2.1, 0, 'portatil'], [0.6, 0, 'libros', 12, 2], [4.4, 0, 'portatil'],
  [-5.0, 1, 'portatil'], [-1.4, 1, 'libros', 14, 3], [1.9, 1, 'portatil'], [4.9, 1, 'libros', 15, 2],
  [-3.6, 2, 'libros', 16, 4], [-0.2, 2, 'portatil'], [3.0, 2, 'libros', 17, 3], [5.3, 2, 'libros', 18, 2],
  [-5.2, 3, 'portatil'], [-2.5, 3, 'libros', 19, 3], [1.1, 3, 'portatil'], [4.0, 3, 'libros', 20, 4],
];
for (const [x, i, tipo, sem, n] of cosas) {
  const en = [x, yF(i) + 0.75, zF(i) + 0.4];
  sobre.push(tipo === 'portatil'
    ? ['portatil', { en, gira: 180, abierto: 100, pantalla: 'grafica', acento: '#5cf2c2', luz: false }]
    : ['libros', { en, n, semilla: sem }]);
}

const baseClase = {
  cuerpo: 'tubo',
  ropa: { color: '#2e6fd0' },
  pelo: 'corto', colorPelo: '#5a3a22',
  variantes: {
    colores: ['#2e6fd0', '#3bb04a', '#f2d24a', '#ff6fa3', '#e03c3c', '#9aa3b0', '#4aa3ff', '#7ed957'],
    pelos: ['corto', 'rizado', 'coleta', 'flequillo', 'largo', 'pincho', 'calvo'],
    sombreros: [null, null, 'gorra', 'gorra', null],
  },
};
const clase = (accion, expresion) => ({
  tipo: 'formacion', en: [-0.275, Y0, Z0 - (FILAS - 1) / 2 * DZ], filas: FILAS, columnas: COLS, separa: [DX, DZ], escalon: ESC,
  tresbolillo: true, desorden: 0.04, mira: 'mezcla', accion, variantes: 8, semilla: 7, altura: 1.6, tallas: 0.07,
  base: baseClase, estado: { expresion, pose: 'abajo' },
});

export default {
  luz: 'interior_calido',
  cielo: { nubes: 6 },
  sala: {
    ancho: 12, fondo: 9.4, alto: 6, pared: '#2c5fa8', suelo: { tipo: 'tablones', color: '#b57c46' }, techo: '#f4ecd8',
    zocalo: '#f0dfb5', zocaloAlto: 0.9, sombra: true,
    huecos: [
      { pared: 'fondo', x: -3.4, y: 4.0, ancho: 1.7, alto: 1.5 },
      { pared: 'fondo', x: 0.2, y: 4.0, ancho: 1.7, alto: 1.5 },
    ],
  },
  fondos: [
    { tipo: 'ciudad', distancia: 110, alto: 34, base: -2, color: '#b9a8c0', color2: '#8fa3c8', semilla: 5 },
    { tipo: 'colinas', distancia: 260, alto: 50, base: -3, color: '#6fae57' },
  ],
  marcas: {
    beto: [-1.2, 0, 1.4],
    lupe: [1.6, 0, 1.4],
    alumna: [2.6, 0.45, 0.2],
    clase: [-0.3, 2.2, -1.5],
    marcador: [4.4, 4.5, -4.6],
  },
  piezas: [
    // --- pared del fondo
    ['ventana', { en: [-3.4, 4.0, -4.7], ancho: 1.7, alto: 1.5, marco: '#f3efe6', cortinas: '#f2c230', grosor: 0.25 }],
    ['ventana', { en: [0.2, 4.0, -4.7], ancho: 1.7, alto: 1.5, marco: '#f3efe6', cortinas: '#e03c3c', grosor: 0.25 }],
    ['gradas_marcador', { en: [4.4, 3.95, -4.69] }],
    ['gradas_marcador', { en: [4.4, 3.95, -4.69], solo: true, texto: '$5', id: 'g5' }],
    ['gradas_marcador', { en: [4.4, 3.95, -4.69], solo: true, texto: '$10', id: 'g10' }],
    ['gradas_marcador', { en: [4.4, 3.95, -4.69], solo: true, texto: '$15', id: 'g15' }],
    ['reloj_pared', { en: [-5.3, 4.7, -4.69], radio: 0.4, hora: 9.5, anda: false, color: '#fff6dc', marco: '#f2c230' }],
    ['cartel', { en: [2.4, 4.75, -4.69], tipo: 'pared', texto: 'ECONOMIA 101', ancho: 1.5, altoCartel: 0.42, fondo: '#f2c230', colorTexto: '#1f2a44' }],
    ['estandarte', { en: [-1.6, 5.7, -4.66], ancho: 0.8, alto: 1.6, color: '#e03c3c', color2: '#f2c230', emblema: 'estrella' }],
    ['banderines', { en: [-5.9, 5.7, -4.55], largo: 11.8, caida: 0.5, n: 22 }],
    // descansillo de la última grada (y = 1,8)
    ['estanteria', { en: [-5.2, 1.8, -4.5], ancho: 1.2, alto: 1.9, fondo: 0.3, semilla: 4 }],
    ['estanteria', { en: [-1.7, 1.8, -4.5], ancho: 1.2, alto: 1.7, fondo: 0.3, semilla: 6 }],
    ['estanteria', { en: [2.8, 1.8, -4.5], ancho: 1.2, alto: 1.8, fondo: 0.3, semilla: 9 }],
    ['maceta', { en: [-3.6, 1.8, -4.3], alto: 1.5, semilla: 2 }],
    ['maceta', { en: [5.2, 1.8, -4.3], alto: 1.5, semilla: 3 }],
    ['cuadro', { en: [-4.0, 2.9, -4.69], tipo: 'mapa', ancho: 1.1, alto: 0.8, marco: '#f2c230', semilla: 5 }],
    ['cuadro', { en: [1.2, 2.5, -4.69], tipo: 'retrato', ancho: 0.7, alto: 0.9, marco: '#e03c3c', semilla: 3 }],
    // --- las gradas con sus pupitres, y lo que hay encima
    ['gradas_grada', { filas: FILAS, ancho: 11.8, dz: DZ, esc: ESC, y0: Y0, z0: Z0, zFondo: -4.7, id: 'gradas' }],
    ...sobre,
    // --- laterales
    ['estanteria', { en: [-5.82, 0, 2.6], gira: 90, ancho: 1.2, alto: 2.2, semilla: 8 }],
    ['pizarra', { en: [5.75, 1.5, 3.0], pie: true, ancho: 1.3, alto: 0.9, texto: 'OFERTA?', gira: -80 }],
    ['planta', { en: [5.3, 0, 0.9], alto: 1.5, semilla: 4 }],
    ['maceta', { en: [-5.4, 0, 0.7], alto: 1.4, semilla: 5 }],
    ['papelera', { en: [-4.6, 0, 3.6] }],
    ['silla', { en: [-3.7, 0, 3.0], gira: 25, color: '#e0a82e', cojin: '#c0392b' }],
    ['silla', { en: [3.9, 0, 3.5], gira: -20, color: '#e0a82e', cojin: '#2e6fd0' }],
    ['libros', { en: [-3.0, 0.02, 3.9], n: 5, semilla: 7 }],
    ['planta', { en: [-5.0, 0, 4.1], alto: 1.8, semilla: 6 }],
    ['maceta', { en: [5.2, 0, 4.0], alto: 1.6, semilla: 9 }],
    ['cartel', { en: [-5.97, 3.2, 2.4], gira: 90, tipo: 'pared', texto: 'BUSINESS SCHOOL', ancho: 2.4, altoCartel: 0.42, fondo: '#e03c3c', colorTexto: '#fff6dc' }],
    // --- luces del techo
    ['lampara', { tipo: 'techo', en: [-3.2, 6, -1.4], alto: 0.9, color: '#f2c230', fuerza: 1.5, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [3.2, 6, -1.4], alto: 0.9, color: '#f2c230', fuerza: 1.5, alcance: 7 }],
    ['lampara', { tipo: 'techo', en: [0, 6, 2.8], alto: 0.9, color: '#e03c3c', fuerza: 1.6, alcance: 8 }],
    ['banderines', { en: [-5.9, 5.4, 1.0], largo: 11.8, caida: 0.5, n: 22, colores: ['#f6c32c', '#e04b4b', '#ffffff', '#3d7fd9', '#ff7aa8'] }],
    // --- suelo más allá de la sala (la cámara se coloca fuera) y alfombra de actuación
    ['camino', { en: [0, 0.01, 16], largo: 24, ancho: 60, textura: 'tablones', color: '#b57c46' }],
    ['alfombra', { en: [0.2, 0.02, 2.6], ancho: 7, largo: 3.6, color: '#b8323f', borde: '#f2c230', motivo: '#8a2030' }],
  ],
  multitudes: {
    clase: clase('quieto', 'serio'),
  },
  montar(plato) {
    for (const id of ['g5', 'g10', 'g15']) {
      plato.reposo(plato.piezas[id], { visible: false });
      plato.piezas[id].visible = false;
    }
  },
  banco: {
    centro: [0, 2, -1.5], amplitud: 14, figurantes: [[-1.2, 0, 1.4], [1.6, 0, 1.4]],
    camaras: [
      { a: 'figurante1', plano: 'primer', lado: 0, focal: 40 },                      // 6: primer de beto
      { pos: [0.4, 1.8, 8.2], mira: [-0.3, 2.2, -1.5], focal: 24 },                   // 6/14: general de la clase
      { pos: [0.4, 1.7, 5.4], mira: [0.4, 2.2, -2], focal: 24 },                      // 7: general con el marcador arriba
      { a: ['figurante1', 'figurante2'], plano: 'americano', lado: 0, focal: 35 },    // beto y lupe de frente
      { a: 'marcador', plano: 'conjunto', lado: 0, focal: 35 },                       // el marcador
    ],
  },
};
