// muelle: el muelle de llegada de inmigrantes del puerto de Nueva York (Nueva York, EE. UU., 1900)
// Vapor de pasajeros atracado a la derecha (banda en x = 6, proa hacia el fondo) con la pasarela de embarque en z = 5,2;
// Para el atardecer, la luz que mejor lo deja (sin niebla que lave el fondo): { base: 'atardecer', niebla: { lejos: 1400 }, sol: { az: 70, el: 9 } }.
// a la izquierda el puerto abierto: la Estatua de la Libertad (centro-izquierda, lejos) y el puente de Brooklyn (izquierda, lejos).
import '../piezas/estatua_libertad.js';
import '../piezas/puente_brooklyn.js';
import '../piezas/muelle-vapor.js';
import '../piezas/muelle-cubierta.js';
import '../piezas/muelle-cobertizo.js';


export default {
  luz: 'dia',
  cielo: { nubes: 16 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 700, alto: 48, base: -4, color: '#6f8fb0', semilla: 4, bruma: 0.35 },
    { tipo: 'ciudad', distancia: 520, alto: 62, base: -2, color: '#b5714f', color2: '#8a6a74', semilla: 7, bruma: 0.2 },
  ],
  marcas: {
    centro: [0, 0, 6],
    parker: [-3.2, 0, 7],
    pareja: [0.8, 0, 7.6],
    lucia: [-0.3, 0, 7.8],
    nuevos: [2.6, 0, 6.8],
    nuevos2: [1.5, 0, 6.8],
    pasarela_arriba: [5.5, 2.05, 5.2],
    pasarela_pie: [1.2, 0, 5.2],
    multitud: [-6, 0, 3.2],
    estatua: [-22, 24, -150],
    puente: [-117, 22, -175],
    vapor: [10.6, 6, -12],
    cartel: [-9.2, 2, 1.8],
    cobertizo: [28, 3, 3.7],
  },
  piezas: [
    // --- tierra y agua
    ['mar', { en: [0, -1.6, -300], ancho: 1500, fondo: 820, color: '#2a78b8' }],
    ['muelle_cubierta', { x0: -60, x1: 60, z0: 8.9, z1: 46, bordes: [], semilla: 1 }],
    ['muelle_cubierta', { x0: -60, x1: -5, z0: -1.2, z1: 8.9, bordes: ['n', 'o'], semilla: 2 }],
    ['muelle_cubierta', { x0: -5, x1: 5.9, z0: -1.2, z1: 8.9, bordes: ['e'], semilla: 3, parches: false }],
    ['muelle_cubierta', { x0: -5, x1: 5.9, z0: -34, z1: -1.2, bordes: ['n', 'o', 'e'], semilla: 4, parches: false }],
    ['muelle_cubierta', { x0: 15.4, x1: 60, z0: -1.2, z1: 8.9, bordes: ['n', 'o'], semilla: 5 }],
    // --- el vapor y su pasarela
    ['muelle_vapor', { en: [10.6, 0, -25.6], gira: 90, id: 'vapor' }],
    ['muelle_pasarela', { en: [6.0, 0, 5.2], gira: -90, id: 'pasarela' }],
    ['muelle_amarras', { zs: [-28, -19, -10, -2.5, 1.8], x: 5.0, casco: 5.95 }],
    // --- puerto: isla con la estatua, puente, barcos lejanos
    ['colina', { en: [-22, -1.8, -150], radio: 42, alto: 6, color: '#5ea04a' }],
    ['roca', { en: [-2, -1.8, -128], tam: 12, color: '#8d8a96', semilla: 3 }],
    ['roca', { en: [-48, -1.8, -135], tam: 10, color: '#8d8a96', semilla: 5 }],
    ['estatua_libertad', { en: [-22, 3.2, -150], escala: 1.1, id: 'estatua', verde: '#2fd6a4' }],
    ['puente_brooklyn', { en: [-75, 17.6, -175], gira: 90, escala: 1.2, id: 'puente' }],
    ['barco', { en: [-58, -1.6, -62], escala: 2.6, id: 'velero1' }],
    ['barco', { en: [70, -1.6, -140], escala: 4, gira: 180 }],
    ['barco', { en: [-95, -1.6, -110], escala: 3.5 }],
    ['muelle_vapor', { en: [60, -0.8, -175], escala: 0.5, lado: 1, humo: false }],
    ['muelle_vapor', { en: [-40, -1.04, -100], escala: 0.4, lado: 1, humo: true, nombre: 'ELBE' }],
    // --- el muelle: luz, cartel, cobertizo, puesto
    ['farola', { en: [-6.4, 0, 3.0], id: 'farola1' }],
    ['farola', { en: [3.6, 0, -9], id: 'farola2' }],
    ['farola', { en: [-4.0, 0, -22], luz: false }],
    ['cartel', { tipo: 'dos_postes', texto: 'BIENVENIDOS A AMÉRICA', en: [-9.2, 0, 1.8], ancho: 3.6, altoCartel: 0.9, alto: 2.8, fondo: '#1f3a6e', colorTexto: '#f6e8c0', id: 'cartel' }],
    ['muelle_cobertizo', { en: [28, 0, 3.7], id: 'cobertizo' }],
    ['puesto', { en: [16.9, 0, 5.2], genero: 'telas', color: '#2456a8', color2: '#f6eedb', id: 'puesto' }],
    ['cartel', { tipo: 'poste', texto: 'PERIODICOS', en: [17.4, 0, 7.0], ancho: 1.4, altoCartel: 0.45, alto: 1.9, fondo: '#f2e8d0', colorTexto: '#2a1c12' }],
    ['banco_madera', { en: [-8.6, 0, 6.2], gira: 20 }],
    ['banco_madera', { en: [5.0, 0, 7.9], largo: 1.6 }],
    ['carro', { en: [-13, 0, 9.4], gira: 8, carga: 'barriles' }],
    // --- carga y equipaje (lo mediano y lo del primer término)
    ['barril', { en: [-1.6, 0, 1.6] }], ['barril', { en: [-2.4, 0, 1.0], alto: 0.9 }],
    ['caja', { en: [-0.2, 0, 1.2], tam: [1.1, 0.9, 0.9], gira: 12 }],
    ['caja', { en: [0.2, 0.9, 1.3], tam: [0.8, 0.7, 0.7], gira: -10 }],
    ['fardo', { en: [-4.4, 0, 0.8], n: 4 }],
    ['saco', { en: [-5.6, 0, 1.4], tumbado: true }], ['saco', { en: [-5.0, 0, 2.1] }],
    ['muelle_baul', { en: [-8.2, 0, 8.9], gira: -15 }],
    ['muelle_baul', { en: [-8.0, 0.6, 8.9], gira: -5, ancho: 0.8, alto: 0.5, color: '#4b5e7a' }],
    ['muelle_maleta', { en: [-7.0, 0, 9.4], gira: 20, color: '#a05a2a' }],
    ['muelle_maleta', { en: [-6.5, 0, 8.8], gira: -25, color: '#2f4a36', ancho: 0.5 }],
    ['muelle_baul', { en: [2.0, 0, 9.6], gira: 18, color: '#6a3b24' }],
    ['muelle_maleta', { en: [3.2, 0, 9.2], gira: -10, color: '#b0702f' }],
    ['muelle_maleta', { en: [-1.6, 0, 8.7], gira: 15, color: '#7a2f2a', ancho: 0.45, alto: 0.34 }],
    ['muelle_baul', { en: [3.6, 0, 3.2], gira: -8, ancho: 1.1, alto: 0.7 }],
    ['muelle_baul', { en: [4.2, 0, 0.4], gira: 10, color: '#8a5a2a' }],
    ['muelle_maleta', { en: [4.9, 0, 3.0], gira: 40, color: '#c08a3a' }],
    ['caja', { en: [3.2, 0, -3.5], tam: [1.2, 1.0, 1.0], gira: 6 }],
    ['caja', { en: [4.5, 0, -6.2], tam: [1.0, 0.9, 1.0], gira: -9 }],
    ['barril', { fila: { desde: [-4.2, 0, -5], hasta: [-4.2, 0, -9], n: 3 } }],
    ['fardo', { en: [-3.8, 0, -14], n: 3 }],
    ['caja', { en: [-3.4, 0, -18.6], tam: [1.2, 1.1, 1.1], gira: 14 }],
    ['muelle_maleta', { en: [-10.5, 0, 11.4], gira: 30, color: '#6a4a2a' }],
    ['muelle_baul', { en: [-11.6, 0, 11.0], gira: -20, color: '#5a3a24' }],
    ['saco', { en: [6.2, 0, 11.0], tumbado: true }], ['saco', { en: [6.8, 0, 11.4] }],
    ['barril', { en: [8.8, 0, 10.2] }], ['caja', { en: [7.6, 0, 12.3], tam: [0.9, 0.7, 0.8], gira: 25 }],
    ['muelle_maleta', { en: [-4.4, 0, 11.8], gira: -35, color: '#8a2f2a' }],
    ['fardo', { en: [-13.5, 0, 5.2], n: 3 }],
    ['muelle_gaviotas', { en: [-4, 0, -4], radio: 14 }],
  ],
  multitudes: {
    migrantes: {
      tipo: 'grupo', en: [-6, 0, 3.2], n: 12, zona: [9, 2.4], separa: 0.8, accion: 'marcha', mira: 'izq',
      mueve: { vel: [-0.35, 0, 0], desde: 0 }, altura: 1.68, variantes: 8, semilla: 4,
      base: {
        ropa: { color: '#6b5a4a' }, sombrero: 'gorra', piernas: '#3a3a44',
        variantes: { sombreros: ['gorra', 'boina', 'sombrero', null, 'cinta', 'gorro'], pelos: ['corto', 'largo', 'coleta', 'rizado'], colores: ['#6b5a4a', '#8a3a3a', '#3f5f7a', '#7a6a2a', '#5a4a6a', '#a07a4a', '#2f5a48', '#b86a3a'] },
      },
      estado: { objeto: 'bolsa', pose: 'abajo', expresion: 'neutro' },
    },
    espera: {
      tipo: 'grupo', en: [20, 0, 12], n: 8, zona: [9, 3], separa: 1.0, accion: 'quieto', mira: 'izq', altura: 1.7, variantes: 6, semilla: 9,
      base: { ropa: { color: '#5a4a6a' }, sombrero: 'chistera', variantes: { sombreros: ['chistera', 'sombrero', 'boina', 'gorra'], pelos: ['corto', 'rizado'], colores: ['#2f2f3a', '#6a3a3a', '#3a4a6a', '#6a5a3a'] } },
    },
  },
  banco: {
    centro: [0, 2, 6],
    amplitud: 18,
    figurantes: [[-3.2, 0, 7], [0.8, 0, 7.6]],
    camaras: [
      // (a) medio de Parker, a la izquierda, con el barco detrás
      { a: 'figurante1', plano: 'medio', lado: -32, altura: 4, focal: 35 },
      // (b) americano de la pareja al pie de la pasarela (lateral)
      { a: 'figurante2', plano: 'americano', lado: 12, altura: 3, focal: 35, apunta: 0.55 },
      // (c) tres cuartos de los dos con el puente al fondo a la izquierda
      { pos: [5.2, 1.7, 12.5], mira: [-12, 7, -60], focal: 28 },
      // (d) conjunto con la estatua al fondo
      { pos: [-0.8, 1.9, 12.8], mira: [-14, 9, -100], focal: 28 },
      // (f) cobertizo y puesto
      { pos: [-4, 2.2, 15], mira: [22, 3, 4], focal: 28 },
      // (e) general
      { pos: [-3, 5, 20], mira: [-6, 4, -30], focal: 24 },
    ],
  },
};
