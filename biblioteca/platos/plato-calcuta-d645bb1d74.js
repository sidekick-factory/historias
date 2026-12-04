// Plató «calcuta» · puerto de Calcuta (India), 1833, atardecer (luz `atardecer`).
// El muelle de tablones (cubierta en y = 0) corre a lo largo de X; el borde del agua está en z = -1,6 y el mar baja a AGUA.
// El barco_india (bergantín con su pila intacta) atraca de costado al muelle en `atraque`; al otro lado del río, la ciudad.
// Dos multitudes en la misma zona (`multitud`): `risa` (accion vitorea) y `quieta` (accion quieto). El plano elige con
// `multitudes: ['risa']` o `['quieta']`.
import '../piezas/hielo.js';
import '../piezas/calcuta-muelle.js';
import '../piezas/calcuta-almacen.js';
import '../piezas/calcuta-templo.js';
import '../piezas/calcuta-orilla.js';
import '../piezas/calcuta-fulgor.js';

const AGUA = -0.6;
const BORDE = -1.6;           // z del filo del muelle

const marcas = {
  centro: [1, 0, 0],
  mercader: [-0.6, 0, 2],     // el mercader del turbante, delante de la gente
  multitud: [1.8, 0, 0],      // centro de la gente (zona de 8 × 2,6 m, detrás del mercader)
  atraque: [3, 0, -3],        // donde llega el barco (id barco_india)
  hielo: [3, 2.0, -3],        // sobre la pila de hielo del barco (para brillos)
};

// colores de la gente: saturados pero sin naranja (el naranja es de Tudor) ni el morado del mercader
const ropas = ['#2f8f5a', '#1f8fd0', '#e0b02b', '#b3263e', '#f6eedb', '#1fb5a6', '#d6558f', '#5a6fd6'];
const gente = (accion, semilla, n) => ({
  tipo: 'grupo', en: marcas.multitud, zona: [8.4, 2.6], n, separa: 0.78, accion, variantes: 8, semilla, mira: 'mezcla', desorden: 0.5,
  base: {
    cuerpo: 'tunica', ropa: { color: '#2f8f5a', patron: 'franjas', color2: '#f6eedb' }, sombrero: 'turbante', bigote: 'fino', colorBarba: '#2a1a10',
    variantes: { sombreros: ['turbante', 'turbante', 'turbante', 'gorro'], colores: ropas },
  },
  estado: { expresion: accion === 'vitorea' ? 'risa' : 'sorpresa' },
});

const palma = (x, z, alto, s) => ['arbol', { en: [x, 0, z], tipo: 'palmera', alto, semilla: s, escala: 1 }];
const palmaLejos = (x, z, alto, s) => ['arbol', { en: [x, 0.3, z], tipo: 'palmera', alto, semilla: s }];

export default {
  luz: { base: 'atardecer', sol: { az: 128, el: 11 } },
  cielo: { nubes: 10 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 520, alto: 34, base: -4, color: '#6a5a8a', bruma: 0.5 },
    { tipo: 'ciudad', distancia: 330, alto: 52, base: -2, luces: true, encendidas: 0.55, bruma: 0.35, semilla: 3 },
    { tipo: 'pueblo', distancia: 210, alto: 20, base: 0, luces: true, encendidas: 0.5, bruma: 0.2, semilla: 5 },
  ],
  marcas,
  piezas: [
    // --- el río y las dos orillas ---
    ['mar', { en: [0, AGUA, BORDE - 150], ancho: 520, fondo: 300, color: '#2f9bd0' }],
    ['calcuta_muelle', { en: [1, 0, BORDE + 5.5], largo: 46, fondo: 11, id: 'muelle' }],
    ['calcuta_orilla', { en: [1, 0, 34.4], ancho: 200, fondo: 50 }],              // tierra firme detrás del muelle
    // orilla de enfrente (la ciudad)
    ['calcuta_orilla', { en: [0, 0.3, -72], ancho: 280, fondo: 44, color: '#b88a52' }],
    ['calcuta_templo', { en: [-17, 0.3, -62], escala: 1.5, id: 'templo_lejos' }],
    ['calcuta_almacen', { en: [8, 0.3, -58], escala: 1.6, gira: 0 }],
    ['calcuta_almacen', { en: [-34, 0.3, -60], escala: 1.5, color: '#f0c9a0', tejado: '#8e3d2f', luces: true }],
    ['calcuta_almacen', { en: [34, 0.3, -64], escala: 1.6, color: '#f6e7b8', persianas: '#d6558f', luces: true }],
    ['calcuta_templo', { en: [50, 0.3, -66], escala: 1.3, color: '#f2d6e6', color2: '#6a4fc0', bandera: '#e23b3b' }],
    ['choza', { fila: { desde: [-52, 0.3, -56], hasta: [-44, 0.3, -52], n: 3 }, escala: 1.3 }],
    ['choza', { fila: { desde: [24, 0.3, -52], hasta: [30, 0.3, -50], n: 2 }, escala: 1.3, color: '#e0b88a' }],
    palmaLejos(-6, -52, 9, 2), palmaLejos(-26, -54, 10, 5), palmaLejos(20, -55, 9, 7), palmaLejos(-42, -50, 8, 9),
    palmaLejos(44, -52, 10, 3), palmaLejos(2, -53, 8, 12), palmaLejos(-13, -53, 7, 6), palmaLejos(60, -58, 10, 14),
    ['arbusto', { dispersa: { n: 16, zona: [-60, -54, 60, -48], semilla: 3, escala: [2, 3.5] } }],
    // barcos fondeados en el río
    ['barco', { en: [-12, AGUA + 0.12, -14], gira: 0, escala: 1.0, vela: '#e8d8a8', color2: '#2f8f5a', escudos: false }],
    ['barco', { en: [18, AGUA + 0.12, -22], gira: 180, escala: 1.3, vela: '#f6eedb', color2: '#d6558f', color: '#7a4a28', escudos: false }],
    ['barco', { en: [-30, AGUA + 0.12, -34], gira: 20, escala: 1.5, vela: '#f2c8a0', color2: '#1f8fd0', escudos: false }],

    // --- el barco de Tudor atracado ---
    ['barco_hielo', { en: [3, -0.4, -3], id: 'barco_india', filas: 3 }],
    ['calcuta_fulgor', { en: [2.6, 3.4, -1.0], color: '#bfeaff', fuerza: 1.8, alcance: 7 }],

    // --- el muelle: puestos con toldo de rayas ---
    ['puesto', { en: [-6.2, 0, -0.4], gira: -8, color: '#c0392b', color2: '#f6eedb', genero: 'telas', semilla: 3, escala: 1.15 }],
    ['puesto', { en: [8.6, 0, -0.2], gira: 10, color: '#1f8fd0', color2: '#f6c32c', genero: 'fruta', semilla: 4, escala: 1.15 }],
    ['puesto', { en: [-9.6, 0, 2.6], gira: 14, color: '#2f8f5a', color2: '#f6eedb', genero: 'jarras', semilla: 5 }],
    ['puesto', { en: [11.6, 0, 3.0], gira: -14, color: '#d6558f', color2: '#f6eedb', genero: 'pan', semilla: 6 }],
    // mercancía
    ['barril', { fila: { desde: [-4.0, 0, -1.2], hasta: [-3.2, 0, -1.2], n: 2 }, alto: 0.95 }],
    ['saco', { en: [-3.2, 0, -0.5], alto: 0.8 }],
    ['saco', { en: [6.8, 0, -1.0], alto: 0.8, gira: 30 }],
    ['saco', { en: [7.4, 0.8, -1.0], tumbado: true, gira: 70 }],
    ['fardo', { en: [-7.6, 0, 4.4], n: 4, semilla: 3, escala: 1.2 }],
    ['fardo', { en: [9.0, 0, 5.2], n: 3, semilla: 5 }],
    ['caja', { en: [-5.2, 0, 3.8], tam: 0.85, gira: 15 }],
    ['caja', { en: [-5.0, 0.85, 3.8], tam: 0.7, gira: -10, tipo: 'carton' }],
    ['caja', { en: [5.6, 0, 4.2], tam: [1.1, 0.7, 0.8], gira: -20 }],
    ['barril', { en: [6.5, 0, 4.9], alto: 0.95 }],
    ['jarra', { en: [-1.6, 0, 3.6], tipo: 'anfora' }],
    ['jarra', { en: [-1.1, 0, 3.4], tipo: 'anfora', color: '#c0392b', escala: 0.85 }],
    ['carro', { en: [-14.5, 0, 1.2], gira: 8, carga: 'sacos' }],
    ['carro', { en: [15.2, 0, 1.6], gira: -170, carga: 'barriles' }],
    // alfombras y mercancía en el suelo del primer término (rompen el entablado)
    ['alfombra', { en: [1.0, 0.02, 5.2], gira: 90, ancho: 1.8, largo: 3.0, color: '#2a6fb0', borde: '#f2c230', motivo: '#d6558f' }],
    ['alfombra', { en: [-3.4, 0.02, 6.2], gira: 80, ancho: 1.5, largo: 2.4, color: '#2f8f5a', borde: '#f6eedb', motivo: '#e0b02b' }],
    ['alfombra', { en: [6.4, 0.02, 6.6], gira: 100, ancho: 1.7, largo: 2.6, color: '#b3263e', borde: '#f2c230', motivo: '#f6eedb' }],
    ['alfombra', { en: [-1.0, 0.03, 4.4], ancho: 1.1, redonda: true, color: '#e0b02b', borde: '#b3263e', motivo: '#1f8fd0' }],
    ['jarron', { en: [2.4, 0.03, 4.8], alto: 0.55, color: '#d6558f', franja: '#f6eedb', flores: true }],
    ['jarron', { en: [0.2, 0.03, 5.6], alto: 0.45, color: '#1fb5a6', franja: '#e0b02b', flores: false }],
    ['cubo', { en: [3.8, 0.03, 5.9], agua: null, color: '#b88f55' }],
    ['saco', { en: [8.2, 0, 6.2], alto: 0.7, gira: 40, color: '#e0c9a0' }],
    ['saco', { en: [-8.6, 0, 6.0], alto: 0.7, gira: -20, color: '#c9ab78' }],
    ['saco', { en: [-8.0, 0.0, 6.6], alto: 0.6, tumbado: true, gira: 60 }],
    ['barril', { en: [-2.8, 0, 7.0], alto: 0.9 }],
    ['caja', { en: [9.8, 0, 7.4], tam: 0.9, gira: -25 }],
    ['maceta', { en: [-11.4, 0, 5.4], alto: 1.2, tipo: 'hojas' }],
    ['maceta', { en: [13.2, 0, 6.0], alto: 1.1, tipo: 'hojas', semilla: 3 }],
    ['cartel', { en: [-11.6, 0, -0.2], texto: 'CALCUTA', tipo: 'poste', ancho: 1.8, alto: 2.4, fondo: '#2f8f5a', gira: 14 }],
    // luces y banderines sobre la gente
    ['farola', { en: [-8.2, 0, -0.6], alto: 4.6, fuerza: 2.6, alcance: 11, colorLuz: '#ffb867' }],
    ['farola', { en: [10.4, 0, -0.6], gira: 180, alto: 4.6, fuerza: 2.6, alcance: 11, colorLuz: '#ffb867' }],
    ['antorcha', { en: [-2.7, 0, -1.2], pie: true, fuerza: 2.2, alcance: 6 }],
    ['antorcha', { en: [6.8, 0, 0.8], pie: true, fuerza: 2.2, alcance: 6 }],
    ['banderines', { en: [1, 4.6, -0.7], largo: 18, n: 22, caida: 0.9 }],
    ['banderines', { en: [1, 4.0, 2.6], largo: 19, n: 24, caida: 0.7, colores: ['#d6558f', '#f6c32c', '#1f8fd0', '#2f8f5a', '#ffffff'] }],
    ['estandarte', { en: [-12.5, 3.6, -1.0], ancho: 1.0, alto: 2.2, color: '#b3263e', color2: '#f2c230', emblema: 'sol' }],

    // tierra firme: bultos bajos y una calle de tierra (no tapan las cámaras que miran al barco desde atrás)
    ['camino', { en: [1, 0.02, 20], largo: 24, ancho: 5, color: '#e1b878' }],
    ['caja', { dispersa: { n: 9, zona: [-22, 12.5, 24, 28], semilla: 4, escala: [0.8, 1.3], libre: [[1, 20, 3]], separa: 3 } }],
    ['barril', { dispersa: { n: 8, zona: [-22, 12.5, 24, 28], semilla: 9, escala: [0.8, 1.2], libre: [[1, 20, 3]], separa: 3 } }],
    ['fardo', { dispersa: { n: 6, zona: [-22, 12.5, 24, 28], semilla: 2, escala: [0.9, 1.4], libre: [[1, 20, 3]], separa: 3 } }],
    ['carro', { en: [-10, 0, 20], gira: 12, carga: 'heno' }],
    ['carro', { en: [12, 0, 23], gira: -160, carga: 'sacos' }],
    ['arbusto', { dispersa: { n: 12, zona: [-24, 14, 26, 30], semilla: 11, escala: [1.0, 1.7], flores: '#e23b6b', libre: [[1, 20, 3.5]] } }],
    // --- la ciudad detrás del muelle (se ve al mirar desde el barco; el pasillo x -7..8 queda libre para la cámara) ---
    ['calcuta_almacen', { en: [-15, 0, 13], gira: 180, escala: 1.15 }],
    ['calcuta_almacen', { en: [-26, 0, 17], gira: 180, color: '#e9c4b0', persianas: '#1f8fd0', luces: true, escala: 1.1 }],
    ['calcuta_templo', { en: [14, 0, 16], gira: 180, escala: 1.15 }],
    ['calcuta_almacen', { en: [26, 0, 13], gira: 180, color: '#f6e7b8', persianas: '#b3263e', tejado: '#8e3d2f' }],
    ['calcuta_templo', { en: [-2, 0, 34], gira: 180, escala: 1.7, color: '#f2d6e6', color2: '#6a4fc0' }],
    ['calcuta_almacen', { en: [-14, 0, 32], gira: 180, escala: 1.5, color: '#f0c9a0', tejado: '#8e3d2f', luces: true }],
    ['calcuta_almacen', { en: [16, 0, 33], gira: 180, escala: 1.5, luces: true }],
    palma(-12, 10.8, 8, 4), palma(-21, 11.4, 9, 8), palma(10, 11.6, 9, 11), palma(21, 11.0, 8, 2), palma(-30, 12, 7, 6), palma(30, 11, 9, 5),
    palma(-4, 24, 10, 13), palma(6, 25, 9, 15),
    ['arbusto', { dispersa: { n: 10, zona: [-30, 10.2, 30, 11.8], semilla: 7, escala: [1.0, 1.5], libre: [[0, 11, 8]] } }],
  ],
  multitudes: {
    risa: gente('vitorea', 11, 26),
    quieta: gente('quieto', 11, 26),
  },
  banco: {
    centro: [1, 0, 0], amplitud: 14,
    camaras: [
      { a: 'mercader', plano: 'primer', lado: -12, focal: 45, apunta: 0.8 },
      { pos: [2.5, 5.6, 11], mira: [3, 1.2, -3], focal: 26 },
      { pos: [4.5, 2.6, -2.6], mira: [0, 1.5, 2.5], focal: 30 },
    ],
    corto: {
      duracion: 3,
      reparto: { mercader: { cuerpo: 'tunica', ropa: { color: '#8e44ad', patron: 'franjas', color2: '#f2c230' }, sombrero: 'turbante', bigote: 'fino', colorBarba: '#2a1a10' } },
      planos: [0, 1, 2].map((i) => ({
        plato: 'banco', de: i, multitudes: [i === 2 ? 'quieta' : 'risa'],
        camara: [
          { a: 'mercader', plano: 'primer', lado: -12, focal: 45, apunta: 0.8, empuje: 0 },
          { pos: [2.5, 5.6, 11], mira: [3, 1.2, -3], focal: 26, empuje: 0 },
          { pos: [4.5, 2.6, -2.6], mira: [0, 1.5, 2.5], focal: 30, empuje: 0 },
        ][i],
        actores: { mercader: { en: 'mercader', mira: 'der', pose: 'senalar', expresion: i === 2 ? 'sorpresa' : 'risa' } },
      })),
    },
  },
};
