// plaza — la plaza del ayuntamiento de Köpenick (Berlín, 1906). Exterior de pueblo prusiano.
// Marcas (donde actúan los personajes): puerta, zapa, tropa, soldado, coronel, barril, estatua, nino.
// La `estatua` (id) está OCULTA en reposo: el plano 24 la enciende (piezas.estatua.visible = true).
// Multitudes: `tropa` (diez soldados quietos, 2 filas × 5) y `tropa_marcha` (los mismos en marcha hacia el ayuntamiento, plano 9).
// OJO: sin `multitudes: [...]` en el plano salen las dos a la vez: poner siempre `multitudes: ['tropa']` o `['tropa_marcha']`.
import '../piezas/plaza-ayuntamiento.js';

const soldadoBase = { ropa: { color: '#2f3f9e', patron: 'liso', cinturon: '#f2f2f2' }, sombrero: 'casco' };
const soldadoEstado = { objeto: 'lanza', pose: 'sostener', expresion: 'serio' };

// cámaras de los planos reales (banco de pruebas): 0 medio al zapatero · 1 general de la fachada desde z = 8 ·
// 2 marcha baja lateral · 3 retroceso a z = 16 (con la estatua encendida) · 4 primer de un soldado · 5 general con la tropa
const CAMARAS = [
  { a: 'figurante1', plano: 'medio', lado: 10, altura: -8, focal: 40 },
  { pos: [0, 3, 8], mira: [0, 9, -8.4], focal: 20 },
  { pos: [8.5, 0.9, 3.5], mira: [-1, 1.4, -1], focal: 28 },
  { pos: [1, 2.6, 16], mira: [1, 6.5, -3], focal: 24, estatua: true },
  { a: 'figurante2', plano: 'primer', lado: -12, focal: 50 },
  { pos: [0, 1.5, 9], mira: [0, 3.2, -2], focal: 24 },
];

const FIGURANTES = [[0.4, 0, 2.2], [-1.6, 0, 1.2]];

export default {
  luz: 'dia',
  cielo: { nubes: 16 },
  suelo: { textura: { tipo: 'adoquin', color: '#cdb9a3' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 300, alto: 48, base: -4, color: '#6fa84a', color2: '#4f8f45', bruma: 0.35 },
    { tipo: 'bosque', distancia: 150, alto: 26, base: -1, color: '#3f8f45', bruma: 0.2, semilla: 4 },
    { tipo: 'pueblo', distancia: 70, alto: 15, base: 0, semilla: 6, bruma: 0.1 },
  ],
  marcas: {
    puerta: [0, 0, -8.2],
    zapa: [0.4, 0, 2.2],
    tropa: [0, 0, -0.5],
    soldado: [-1.6, 0, 1.2],
    coronel: [-3.2, 0, 1.8],
    barril: [1.4, 0, 2.0],
    estatua: [3.4, 0, 1.2],
    nino: [-2.4, 0, 2.8],
    centro: [0, 0, 0],
  },
  piezas: [
    // --- el ayuntamiento y su entorno inmediato
    ['plaza_ayuntamiento', { en: [0, 0, -9.9], id: 'ayunt' }],
    ['camino', { en: [0, 0.01, -2.5], largo: 11, ancho: 5.2, textura: 'adoquin', color: '#e8d2a8' }],
    ['camino', { en: [0, 0.02, 1.5], largo: 6, ancho: 18, gira: 90, textura: 'adoquin', color: '#bda994' }],
    ['camino', { en: [-5, 0.03, 7], largo: 16, ancho: 2.6, gira: 58, textura: 'adoquin', color: '#e2c79a' }],
    ['camino', { en: [6, 0.04, 9], largo: 12, ancho: 2.2, gira: -62, textura: 'adoquin', color: '#d2b98f' }],
    ['arbusto', { fila: { desde: [-7.6, 0, -9.1], hasta: [-4.9, 0, -9.1], n: 2 }, color: '#3f9a3a', flores: '#ff5d73' }],
    ['arbusto', { fila: { desde: [4.9, 0, -9.1], hasta: [7.6, 0, -9.1], n: 2 }, color: '#3f9a3a', flores: '#ffd23f', semilla: 3 }],
    ['flores', { en: [-3.7, 0, -7.2], ancho: 1.8, n: 16 }],
    ['flores', { en: [3.7, 0, -7.2], ancho: 1.8, n: 16, colores: ['#ffd23f', '#ff8c3a', '#ffffff'] }],
    ['estandarte', { en: [-4.4, 0, -7.1], mastil: true, color: '#d62f2f', color2: '#f4f4f4', emblema: 'corona', ancho: 1.2 }],
    ['estandarte', { en: [4.4, 0, -7.1], mastil: true, color: '#1d1d24', color2: '#f6c32c', emblema: 'estrella', ancho: 1.2 }],

    // --- farolas de gas (cuatro) y banderines
    ['farola', { en: [-6.8, 0, -4.2] }],
    ['farola', { en: [6.8, 0, -4.2], gira: 180 }],
    ['farola', { en: [-9.2, 0, 4.6] }],
    ['farola', { en: [9.2, 0, 4.6], gira: 180 }],
    ['banderines', { en: [-9.6, 4.1, -4.2], largo: 5.6, caida: 0.5 }],
    ['banderines', { en: [9.6, 4.1, -4.2], largo: 5.6, caida: 0.5 }],

    // --- mobiliario de plaza
    ['banco_calle', { en: [-7.4, 0, -6.4], gira: 8 }],
    ['banco_calle', { en: [7.4, 0, -6.4], gira: -8, color: '#c0562f' }],
    ['buzon', { en: [5.6, 0, -5.6] }],
    ['cartel', { en: [6.4, 0, 4.2], tipo: 'flecha', texto: 'KÖPENICK', gira: -20 }],
    ['barril', { en: [1.4, 0, 2.0], id: 'barril' }],
    ['barril', { en: [8.0, 0, 0.6], color: '#8f5a2a' }],
    ['barril', { en: [8.9, 0, 0.1], color: '#a9703c' }],
    ['caja', { en: [8.4, 0, 1.5], tam: [0.8, 0.8, 0.8], gira: 20 }],
    ['caja', { en: [8.5, 0.8, 1.4], tam: 0.55, gira: -15, tipo: 'carton' }],
    ['carro', { en: [-9.8, 0, 6.8], carga: 'barriles', gira: 10 }],
    ['puesto', { en: [-10.2, 0, -1.4], gira: 25, genero: 'fruta', color: '#d62f2f' }],
    ['puesto', { en: [10.6, 0, -1.6], gira: -25, genero: 'telas', color: '#8e44ad', color2: '#fff1c9' }],
    ['saco', { en: [-8.2, 0, -0.2], color: '#d2b88a' }],
    ['saco', { en: [-8.8, 0, 0.5], tumbado: true }],
    ['charco', { en: [2.4, 0.02, 5.4], ancho: 2.4, fondo: 1.3, color: '#7fb8e8' }],
    ['charco', { en: [-4.8, 0.02, 4.6], ancho: 1.8, fondo: 1.0, color: '#7fb8e8' }],
    ['valla', { en: [-14, 0, 10.5], largo: 4, tipo: 'madera' }],
    ['valla', { en: [14, 0, 10.5], largo: 4, tipo: 'madera' }],

    // --- primer término: pozo, quiosco, setos y tilos de la avenida
    ['pozo', { en: [-3.9, 0, 8.6] }],
    ['kiosco', { en: [10.5, 0, 6.8], gira: -35 }],
    ['banco_calle', { en: [-8.2, 0, 8.5], gira: 25 }],
    ['banco_calle', { en: [6.2, 0, 11.5], gira: -10 }],
    ['arbusto', { fila: { desde: [-6.6, 0, 12.5], hasta: [-1.6, 0, 12.8], n: 4 }, color: '#4faa3c', flores: '#ff8cb0', semilla: 2 }],
    ['arbusto', { fila: { desde: [1.6, 0, 13.4], hasta: [3.2, 0, 13.6], n: 2 }, color: '#3f9a3a', flores: '#ffd23f', semilla: 4 }],
    ['flores', { en: [1.6, 0, 8.4], ancho: 1.5, n: 14 }],
    ['arbol', { en: [-7.6, 0, 6.6], alto: 7.5, color: '#5fb03a', semilla: 21 }],
    ['arbol', { en: [7.8, 0, 8.2], alto: 8, color: '#4faa3c', semilla: 22 }],
    ['arbol', { en: [-8.6, 0, 14.5], alto: 8.5, color: '#68b23c', semilla: 23 }],
    ['arbol', { en: [8.8, 0, 15.2], alto: 7.5, color: '#58a83a', semilla: 24 }],
    ['cartel', { en: [-6.2, 0, 4.0], tipo: 'poste', texto: 'MARKT', gira: 14 }],

    // --- tilos
    ['arbol', { en: [-11.8, 0, -6.6], alto: 8, color: '#5aa83a', semilla: 2 }],
    ['arbol', { en: [12.2, 0, -7.2], alto: 8.5, color: '#4faa3c', semilla: 5 }],
    ['arbol', { en: [-13.4, 0, 1.4], alto: 7.5, color: '#6cb43a', semilla: 7 }],
    ['arbol', { en: [13.6, 0, 3.0], alto: 7.2, color: '#5ab04a', semilla: 9 }],
    ['arbol', { en: [-12.4, 0, 9.5], alto: 6.5, color: '#4f9f3a', semilla: 11 }],
    ['arbol', { en: [12.6, 0, 9.8], alto: 6.8, color: '#68b23c', semilla: 13 }],
    ['arbol', { en: [-19, 0, -14], alto: 9, color: '#4a9a3a', semilla: 3 }],
    ['arbol', { en: [19, 0, -15], alto: 9, color: '#58a83a', semilla: 4 }],
    ['arbusto', { dispersa: { n: 6, zona: [-17, -8, -11, 8], semilla: 3, libre: [[-14, 1, 1.5]], separa: 3 }, color: '#4c9f3e' }],
    ['arbusto', { dispersa: { n: 6, zona: [11, -8, 17, 8], semilla: 8, libre: [[14, 3, 1.5]], separa: 3 }, color: '#58a83a', flores: '#ffd23f' }],
    ['hierba', { dispersa: { n: 10, zona: [-16, -9, -10, 9], semilla: 2, separa: 2 } }],
    ['hierba', { dispersa: { n: 10, zona: [10, -9, 16, 9], semilla: 5, separa: 2 } }],

    // --- casas del pueblo que cierran la plaza
    ['casa', { en: [-15.6, 0, -12.5], gira: 22, ancho: 6, pisos: 2, color: '#f6d9a8', tejado: '#bf4a38', semilla: 3 }],
    ['casa', { en: [15.8, 0, -12.8], gira: -22, ancho: 6.4, pisos: 2, color: '#e8b6a8', tejado: '#8a3a2e', semilla: 5 }],
    ['casa', { en: [-19.5, 0, -2.5], gira: 90, ancho: 6, pisos: 2, color: '#f2e4c6', tejado: '#b5473a', semilla: 7 }],
    ['casa', { en: [-19.8, 0, 5.5], gira: 85, ancho: 5.4, pisos: 1, color: '#c8e0a8', tejado: '#bf4a38', semilla: 9 }],
    ['casa', { en: [19.6, 0, -2.0], gira: -90, ancho: 6, pisos: 2, color: '#f6e0b0', tejado: '#7a3a30', semilla: 11 }],
    ['casa', { en: [19.8, 0, 6.0], gira: -85, ancho: 5.6, pisos: 2, color: '#d8c4e8', tejado: '#bf4a38', semilla: 13 }],

    // --- la estatua (oculta en reposo; la enciende el plano 24)
    ['estatua', { en: [3.4, 0, 1.2], id: 'estatua', color: '#b58a4a' }],
  ],
  multitudes: {
    tropa: {
      tipo: 'formacion', en: [0, 0, -0.5], filas: 2, columnas: 5, separa: [1.0, 1.4], accion: 'quieto', variantes: 6, semilla: 3,
      base: { ...soldadoBase, variantes: { colores: ['#2f3f9e', '#34469f', '#2a3a92'] } }, estado: soldadoEstado,
    },
    // los mismos diez marchando hacia el ayuntamiento: el plano 9 (de 18,6 s) los hace avanzar; ajustar `mueve.desde` si cambia la hora
    tropa_marcha: {
      tipo: 'formacion', en: [0, 0, 5], filas: 2, columnas: 5, separa: [1.0, 1.4], accion: 'marcha', variantes: 6, semilla: 3,
      base: { ...soldadoBase, variantes: { colores: ['#2f3f9e', '#34469f', '#2a3a92'] } }, estado: soldadoEstado,
      mueve: { vel: [0, 0, -1.8], desde: 18.6 },
    },
  },
  montar(plato) {
    const e = plato.piezas.estatua;
    if (e) { e.visible = false; plato.reposo(e, { visible: false }); }
  },
  banco: {
    centro: [0, 0, -3],
    amplitud: 18,
    figurantes: FIGURANTES,
    camaras: CAMARAS,
    // el banco usa solo la tropa quieta y enciende la estatua en la cámara del retroceso
    corto: {
      planos: CAMARAS.map((c, i) => {
        const { estatua, ...camara } = c;
        return {
          plato: 'banco', de: i, multitudes: ['tropa'], desenfoque: 0, camara: { ...camara, empuje: 0 },
          actores: {
            figurante1: { en: FIGURANTES[0], mira: 'der', pose: 'jarras', expresion: 'orgulloso' },
            figurante2: { en: FIGURANTES[1], mira: 'izq', pose: 'saludar', expresion: 'contento' },
          },
          alFotograma: estatua ? (t, { piezas }) => { if (piezas.estatua) piezas.estatua.visible = true; } : undefined,
        };
      }),
    },
  },
};
