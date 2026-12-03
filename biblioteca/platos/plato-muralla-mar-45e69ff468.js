// Plató «muralla_mar»: lo alto de la muralla del puerto (Cuerno de Oro), planos 6, 7 (día) y 13, 14 (amanecer).
// Adarve a y = 0 (x −16..45, z −2..12), parapeto almenado con la cara interior en z = −2 (huecos centrados en x = 0, ±2,1,
// ±4,2…), el muro cae hasta el agua a y = −14. Delante, el puerto; la cadena lejos (z = −70) entre dos torres; Gálata a la
// derecha, la ciudad a la izquierda. `flota` (12 galeras) está OCULTA en reposo: la enseña el plano 14.
import '../piezas/galera.js';
import '../piezas/cadena.js';
import '../piezas/muralla_mar-adarve.js';
import '../piezas/muralla_mar-flota.js';

const AGUA = -14;

export default {
  luz: 'dia',
  cielo: { nubes: 7 },
  suelo: false,
  fondos: [
    { tipo: 'colinas', distancia: 330, alto: 70, base: AGUA - 2, color: '#7f9fc9', semilla: 4, bruma: 0.55 },
    { tipo: 'pueblo', distancia: 250, alto: 22, base: AGUA - 1, semilla: 2, bruma: 0.45 },
  ],
  marcas: {
    capitan: [0, 0, 1],
    defensor1: [-1.8, 0, 0.5],
    defensor2: [1.8, 0, 0.6],
    asomado1: [-2.1, 0, -1.4],
    asomado2: [2.1, 0, -1.4],
    puerto: [0, AGUA, -33],
    cadena: [0, AGUA, -70],
  },
  piezas: [
    // el agua del puerto y lo alto de la muralla
    ['mar', { en: [0, AGUA, -150], ancho: 760, fondo: 640, color: '#2a8fd4', velocidad: 0.35 }],
    ['muralla_mar-adarve', { desde: -16, hasta: 46, agua: AGUA, id: 'adarve' }],
    // torre del lado izquierdo (sale del agua) y su puerta al adarve
    ['torre', { en: [-19, AGUA, -2.2], radio: 3.4, alto: 25, tejado: '#b5473a', ventanas: 3, bandera: '#7b2d8e', id: 'torre' }],
    ['puerta', { en: [-16.05, 0, -0.4], gira: 90, escala: 0.6 }],
    // torre cuadrada a la derecha, más baja
    ['torre', { en: [21.6, AGUA, -2.9], radio: 2.7, alto: 19, cuadrada: true, conTejado: false, ventanas: 2 }],
    // la muralla sigue por la orilla, a la izquierda, alejándose
    ['muralla', { en: [-28.5, AGUA, -15.5], largo: 30, alto: 15.2, grosor: 2.2, gira: 132, adornos: true }],
    ['torre', { en: [-39, AGUA, -27], radio: 3, alto: 19, conTejado: true, ventanas: 2 }],
    // rocas al pie del muro
    ['roca', { fila: { desde: [-12, AGUA - 0.4, -3.6], hasta: [16, AGUA - 0.4, -3.4], n: 9 }, tam: 2.2, color: '#8e8a9c', semilla: 3 }],
    ['roca', { en: [-23, AGUA - 0.3, -6], tam: 3, color: '#8e8a9c', semilla: 8, musgo: true }],

    // la boca del puerto: la cadena entre dos torres sobre islotes
    ['cadena', { en: [0, AGUA, -70], largo: 42, escala: 2, id: 'cadena_lejos' }],
    ['roca', { en: [-46, AGUA - 1, -70], tam: 9, color: '#8e8a9c', semilla: 5 }],
    ['torre', { en: [-46, AGUA + 2, -70], radio: 3.6, alto: 16, tejado: '#b5473a', bandera: '#7b2d8e', id: 'torre_cadena_izq' }],
    ['roca', { en: [46, AGUA - 1, -70], tam: 9, color: '#8e8a9c', semilla: 6 }],
    ['torre', { en: [46, AGUA + 2, -70], radio: 3.6, alto: 16, tejado: '#b5473a', id: 'torre_cadena_der' }],

    // la orilla de la ciudad (izquierda) y la colina de Gálata (derecha, enfrente)
    ['colina', { en: [-95, AGUA, -60], radio: 55, alto: 16, fondo: 1.3, color: '#7fae4a' }],
    ['casa', { dispersa: { n: 14, zona: [-120, -95, -58, -30], semilla: 11, separa: 9, y: AGUA + 8, escala: [1.2, 1.6] }, tejado: '#c8573a', color: '#f2e4c6' }],
    ['colina', { en: [85, AGUA, -135], radio: 62, alto: 30, fondo: 1.1, color: '#6fa640' }],
    ['casa', { dispersa: { n: 12, zona: [45, -150, 110, -100], semilla: 21, separa: 10, y: AGUA + 16, escala: [1.4, 1.9] }, tejado: '#bf4a38', color: '#f6ead0' }],
    ['torre', { en: [80, AGUA + 27, -138], radio: 3.2, alto: 18, tejado: '#5a6fb0', ventanas: 3, id: 'galata' }],

    // en el adarve: estandartes, armas, munición, brasero
    ['estandarte', { en: [-5.2, 0, -1.5], mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['estandarte', { en: [5.4, 0, -1.5], mastil: true, color: '#b3202c', color2: '#f2c230', emblema: 'corona' }],
    ['estandarte', { en: [13.8, 0, -1.5], mastil: true, color: '#7b2d8e', color2: '#f2c230', emblema: 'cruz' }],
    ['armero', { en: [8.6, 0, -1.75], color2: '#b3202c', color3: '#f2c230' }],
    ['barril', { en: [-7.2, 0, 0.2] }],
    ['barril', { en: [-8.0, 0, 1.0], alto: 0.9 }],
    ['barril', { en: [-6.6, 0, 1.2], alto: 0.8, gira: 30 }],
    ['roca', { en: [-3.4, 0.01, -1.3], tam: 0.45, semilla: 2, color: '#b0aab8' }],
    ['roca', { en: [-3.0, 0.01, -1.05], tam: 0.4, semilla: 4, color: '#a8a2b4' }],
    ['roca', { en: [-3.7, 0.01, -0.9], tam: 0.38, semilla: 9, color: '#b0aab8' }],
    ['roca', { en: [-3.3, 0.35, -1.15], tam: 0.33, semilla: 12, color: '#bab4c2' }],
    ['caja', { en: [3.6, 0, 2.6], tam: 0.8, gira: 18 }],
    ['caja', { en: [3.7, 0.8, 2.6], tam: 0.6, gira: 40 }],
    ['fardo', { en: [-9.6, 0, 3.2], n: 3 }],
    ['cubo', { en: [3.4, 0, -1.4], agua: null }],
    ['brasero', { en: [-2.6, 0, 3.6], fuerza: 1.6, alcance: 8 }],
    ['catapulta', { en: [-11.5, 0, 4], escala: 0.8, gira: 20, cargada: true }],
    ['escala_asalto', { en: [10.8, 0, 5.2], alto: 3, inclinacion: 12, gira: 180 }],
    ['antorcha', { en: [11.55, 1.15, -1.99], fuerza: 1.6, alcance: 6 }],
    ['antorcha', { en: [7.35, 1.15, -1.99], fuerza: 1.6, alcance: 6 }],
    ['antorcha', { en: [-9.45, 1.15, -1.99], fuerza: 1.6, alcance: 6 }],
    ['banderines', { en: [-14.5, 3.6, -1.9], largo: 9, n: 13, caida: 0.7, colores: ['#7b2d8e', '#f2c230', '#b3202c', '#ffffff'] }],
  ],
  montar(plato) {
    const flota = plato.pon(['muralla_mar-flota', { en: [0, AGUA, -33], id: 'flota' }]);
    // oculta en reposo. Ojo: el motor vuelve a apuntar el reposo de las piezas con id DESPUÉS de `montar` (con su
    // visibilidad de ese momento), así que hay que dejarla ya invisible, no basta con `plato.reposo`.
    flota.visible = false;
    plato.reposo(flota, { visible: false });
  },
  banco: {
    centro: [0, 0, 0.5],
    figurantes: [[0, 0, 1], [2.1, 0, -1.4]],
    camaras: [
      // plano 6: conjunto de los tres, lado −15, con el puerto y la cadena detrás
      { a: [0, 1.2, 0.6], alto: 5, lado: -15, altura: 11, apunta: 0.45, focal: 32 },
      // plano 7: primer plano del capitán, lado 15
      { a: 'figurante1', plano: 'primer', lado: 15, focal: 50 },
      // plano 14: picado por encima del parapeto sobre `puerto` (la flota sale oculta en el banco), la cadena al fondo
      { pos: [0, 6, 0.8], mira: [0, AGUA, -27], focal: 24 },
      { pos: [0, 4.5, -0.6], mira: [0, AGUA, -26], focal: 24 },
      // plano 13: medio del capitán
      { a: 'figurante1', plano: 'medio', lado: 8, focal: 45 },
    ],
  },
};
