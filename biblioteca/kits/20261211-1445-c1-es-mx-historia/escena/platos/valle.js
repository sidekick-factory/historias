// El valle del Goldbach al amanecer, con niebla (Austerlitz, Moravia, 1805).
// Frío pero con color: hierba escarchada azul, bruma blanco-azulada, el sol bajo tiñendo de oro la colina del fondo.
import '../piezas/valle-arbolseco.js';
import '../piezas/valle-bruma.js';
import '../piezas/valle-colina.js';
import '../piezas/valle-suelo.js';

const plato = {
  luz: {
    base: 'amanecer',
    sol: { az: 166, el: 10 },
    niebla: { color: '#d9e5f5', cerca: 2.5, lejos: 22 },
    cielo: { arriba: '#9bb0d8', medio: '#c4d0e9', horizonte: '#d9e5f5', disco: '#fff1d0', tamDisco: 3.6, halo: 0.9, estrellas: 0 },
  },
  cielo: { nubes: 0 },
  suelo: false,   // lo pone la pieza `valle_suelo` (hierba escarchada)
  fondos: [
    { tipo: 'colinas', distancia: 300, alto: 60, base: -4, color: '#aab9d6', color2: '#c3cfe6', bruma: 0.85 },
  ],
  marcas: {
    napoleon: [-1.1, 0, 1.2],
    soult: [1.1, 0, 1.2],
    tropa: [0, 0, -7],
    pie_colina: [0, 0, -18],
    cima: [0, 5, -26],
  },
  piezas: [
    ['valle_suelo', { color: '#8fa7c4' }],
    // la colina grande del fondo (la misma del plató `colina`): su cima asoma sobre la niebla
    ['valle_colina', { en: [0, 0, -26], radio: 16, alto: 5, color: '#c9b457', id: 'colina_fondo' }],
    ['colina', { en: [-27, 0, -22], radio: 11, alto: 3.2, color: '#a8a8bf' }],
    ['colina', { en: [28, 0, -20], radio: 12, alto: 3.6, color: '#a8a8bf' }],
    // el Goldbach
    ['rio', { en: [0, 0, -10], largo: 70, ancho: 3, color: '#6f94c8', orilla: '#a9b4c8', velocidad: 0.12, id: 'goldbach' }],
    // juncos en las dos orillas
    ['juncos', { fila: { desde: [-14, 0, -8.5], hasta: [14, 0, -8.7], n: 9 }, color: '#a69b62', alto: 1.2 }],
    ['juncos', { fila: { desde: [-13, 0, -11.6], hasta: [13, 0, -11.5], n: 8 }, color: '#a69b62', alto: 1.3 }],
    // árboles desnudos: los dos primeros enmarcan la vista hacia la niebla (P12/P13), el resto se pierde en la bruma
    ['valle_arbolseco', { en: [-3.6, 0, -2.2], alto: 6.8, semilla: 2 }],
    ['valle_arbolseco', { en: [4.0, 0, -4.2], alto: 6.2, semilla: 5 }],
    ['valle_arbolseco', { en: [-7.5, 0, -6], alto: 7, semilla: 7 }],
    ['valle_arbolseco', { en: [8.5, 0, 0.5], alto: 6, semilla: 9 }],
    ['valle_arbolseco', { en: [-6.5, 0, 3], alto: 5.5, semilla: 3 }],
    ['valle_arbolseco', { en: [-11, 0, -13], alto: 7, semilla: 11 }],
    ['valle_arbolseco', { en: [11, 0, -14], alto: 6.5, semilla: 13 }],
    ['valle_arbolseco', { en: [2.5, 0, -14], alto: 6.4, semilla: 15 }],
    // rocas, juncos y charcos helados en primer y segundo término
    ['roca', { en: [-1.9, 0, 3.7], tam: 0.8, color: '#8d94ac', semilla: 3 }],
    ['roca', { en: [2.3, 0, 4.4], tam: 0.65, color: '#8d94ac', semilla: 6 }],
    ['roca', { en: [-2.4, 0, -0.6], tam: 1.1, color: '#8d94ac', semilla: 8 }],
    ['roca', { en: [3.0, 0, -1.4], tam: 1.3, color: '#8d94ac', semilla: 4 }],
    ['roca', { en: [-5, 0, -9], tam: 1.4, color: '#8d94ac', semilla: 12 }],
    ['juncos', { en: [-2.7, 0, 2.6], alto: 0.9, color: '#a69b62', semilla: 2 }],
    ['juncos', { en: [2.9, 0, 3.3], alto: 1.0, color: '#a69b62', semilla: 5 }],
    ['juncos', { en: [-3.9, 0, -0.5], alto: 1.1, color: '#a69b62', semilla: 9 }],
    ['charco', { en: [1.9, 0, -2.0], ancho: 1.3, fondo: 0.7, color: '#b9d3f0', borde: '#9fb0cc' }],
    // atrezo del ejército escondido (asoma entre la bruma)
    ['canon', { en: [-5.6, 0, -3.6], gira: 15, color: '#6d6a74', madera: '#6b4a38' }],
    ['canon', { en: [4.8, 0, -3.0], gira: -10, color: '#6d6a74', madera: '#6b4a38' }],
    ['barril', { en: [-5.2, 0, -4.4], color: '#7a5a46' }],
    ['barril', { en: [5.9, 0, -4.6], color: '#7a5a46' }],
    ['fardo', { en: [6.8, 0, -3.4], n: 3, color: '#a8957a' }],
    // bruma baja sobre los soldados escondidos (pieza con id: el montador puede quitarla en P19)
    ['valle_bruma', { en: [0, 0, -4.4], largo: 30, alto: 1.5, n: 5, sep: 1.1, id: 'bruma' }],
  ],
  multitudes: {
    escondidos: {
      tipo: 'formacion', en: 'tropa', filas: 5, columnas: 18, separa: [0.95, 1.1], accion: 'quieto', variantes: 6, semilla: 11,
      base: {
        ropa: { color: '#233a8f', patron: 'banda', color2: '#e8e4d8' }, sombrero: 'casco', colorSombrero: '#15131c', colorSombrero2: '#e8e4d8',
        variantes: { colores: ['#233a8f', '#2a45a3', '#1d3180'] },
      },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio', agachado: 1 },
      altura: 1.45,
    },
    ejercito: {
      tipo: 'formacion', en: 'tropa', filas: 6, columnas: 22, separa: [0.95, 1.1], accion: 'quieto', variantes: 6, semilla: 17,
      base: {
        ropa: { color: '#233a8f', patron: 'banda', color2: '#e8e4d8' }, sombrero: 'casco', colorSombrero: '#15131c', colorSombrero2: '#e8e4d8',
        variantes: { colores: ['#233a8f', '#2a45a3', '#1d3180'] },
      },
      estado: { objeto: 'lanza', pose: 'sostener', expresion: 'serio' },
    },
  },
  banco: {
    centro: [0, 0, -4], amplitud: 14,
    figurantes: [[-1.1, 0, 1.2], [1.1, 0, 1.2]],
    camaras: [],   // se rellenan abajo: cada una lleva el plano real que representa y qué multitudes salen
  },
};

// Cámaras de los planos reales (banco de pruebas). `multi` = qué multitudes salen en ese plano.
const CAM = [
  { // P12: general a ras de suelo hacia la niebla
    multi: ['escondidos'], camara: { pos: [0.4, 0.5, 6.5], mira: [0, 1.1, -8], focal: 26 } },
  { // P13 (principio): a ras de suelo
    multi: ['escondidos'], camara: { pos: [0.4, 0.4, 6], mira: [0, 1.0, -7], focal: 28 } },
  { // P13 (final): sube y ve la cima
    multi: ['escondidos'], camara: { pos: [0.4, 1.2, 5], mira: [0, 3.2, -26], focal: 28 } },
  { // P14: medio de los dos
    multi: ['escondidos'], camara: { a: ['figurante1', 'figurante2'], plano: 'medio', lado: 10, focal: 40 } },
  { // P19: medio de uno, el ejercito detras
    multi: ['ejercito'], camara: { a: 'figurante1', plano: 'medio', lado: -6, focal: 40 }, en: [0, 0, 1.2] },
  { // P19: ráfaga a general hacia el ejército
    multi: ['ejercito'], camara: { pos: [0, 1.6, 8], mira: [0, 1.4, -8], focal: 26 } },
];
plato.banco.camaras = CAM.map((c) => c.camara);
plato.banco.corto = {
  duracion: CAM.length, subtitulos: false, palabras: [],
  platos: { banco: plato },
  reparto: {
    figurante1: { ropa: { color: '#12a35a', color2: '#f2c230', patron: 'chaleco' }, sombrero: 'bicornio', altura: 1.68 },
    figurante2: { ropa: { color: '#233a8f' }, sombrero: 'casco', altura: 1.82, bigote: 'grande' },
  },
  planos: CAM.map((c, i) => ({
    plato: 'banco', de: i, camara: { ...c.camara, empuje: 0 }, desenfoque: 0, multitudes: c.multi,
    actores: {
      figurante1: { en: c.en || [-1.1, 0, 1.2], mira: 'der', pose: 'frotar', expresion: 'pillo' },
      ...(c.en ? {} : { figurante2: { en: [1.1, 0, 1.2], mira: 'izq', pose: 'alto', expresion: 'serio' } }),
    },
  })),
};

export default plato;
