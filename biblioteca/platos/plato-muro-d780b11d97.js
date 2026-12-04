// Plató «muro»: la plaza con los dos muros de ladrillo que son los «muros» de la red social.
//   muro del jefe  (7 × 3,6 m, ladrillo azul, franja blanca, «f» grande) en [3, 0, −6]
//   muro de la amiga (4 × 3 m, ladrillo rosado, franja morada, corazón) en [−5, 0, −6]
// Las caras de los muros quedan en z ≈ −5,92; las notas, en z = −5,9. `nota_jefe` y `nota_amiga` llevan id y se pueden
// ocultar (`piezas.nota_jefe.visible = false` en alFotograma).
import '../piezas/muro-pared.js';
import '../piezas/muro-nota.js';
import '../piezas/muro-macetero.js';
import '../piezas/muro-paloma.js';

const MARCAS = {
  jefe_muro: [3, 0, -6],
  amiga_muro: [-5, 0, -6],
  khalil_jefe: [2.2, 0, -4.4],
  khalil_amiga: [-4.2, 0, -4.4],
  jefe: [4.6, 0, -4.2],
  lucia: [-5.9, 0, -4.2],
  grupo_a: [-0.4, 0, -3.4],
  grupo_b: [0.8, 0, -3.4],
  grupo_c: [2.0, 0, -3.4],
  centro: [0, 0, -1],
};

const NOTAS = ['#ff9ec7', '#c9a6ff', '#8ff0c2', '#9fe3ff', '#ffffff', '#ffd6e8', '#e9ffa8'];

export default {
  luz: 'dia',
  cielo: { nubes: 8, semilla: 3 },
  suelo: { textura: { tipo: 'hierba', color: '#63b845' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 120, base: -8, semilla: 4 },
    { tipo: 'colinas', distancia: 330, alto: 55, base: -3, semilla: 2 },
    { tipo: 'ciudad', distancia: 190, alto: 40, base: -1, semilla: 6, luces: true, encendidas: 0.25 },
  ],
  marcas: MARCAS,
  piezas: [
    // la plaza: suelo de adoquín con un tapiz de baldosa delante de cada muro
    ['camino', { en: [0, 0.012, -1], largo: 22, ancho: 30, textura: 'adoquin', color: '#c4b4cc' }],
    ['camino', { en: [3, 0.02, -3.7], largo: 4.4, ancho: 8.4, textura: 'adoquin', color: '#e6cfae' }],
    ['camino', { en: [-5, 0.02, -3.7], largo: 4.4, ancho: 5, textura: 'adoquin', color: '#e8c3c9' }],
    ['alfombra', { en: [-0.6, 0.03, -0.2], ancho: 3.4, largo: 3.4, redonda: true, color: '#3fb0a0', borde: '#f2c230', motivo: '#d6347a' }],
    ['camino', { en: [3.4, 0.022, 4.6], largo: 3.2, ancho: 9, textura: 'adoquin', color: '#e6cfae' }],

    // los muros y sus notas (ids: lo que la historia mueve o encuadra)
    ['muro_pared', { en: [3, 0, -6], ancho: 7, alto: 3.6, id: 'muro_jefe', libre: [[-1.0, 1.15, 1.0, 2.45]], semilla: 3 }],
    ['muro_pared', {
      en: [-5, 0, -6], ancho: 4, alto: 3, id: 'muro_amiga', color: '#efb2c0', junta: '#b8657f', franja: '#7a4fd0', franjaAlto: 0.7,
      insignia: 'corazon', colorInsignia: '#ff5ea8', rotulo: 'AMIGOS', colorRotulo: '#ffffff', letraGrande: false, semilla: 5,
      libre: [[-0.65, 0.95, 0.65, 1.75]], paleta: ['#9fe3ff', '#8ff0c2', '#c9a6ff', '#ffffff', '#fff3a0', '#b8f0ff'], remate: '#f1eaf6',
    }],
    ['muro_nota', { en: [3, 1.8, -5.9], id: 'nota_jefe', ancho: 1.6, alto: 1.0, texto: 'PERDÓN POR\nROMPER TU\nPRIVACIDAD', roll: -1.5 }],
    ['muro_nota', { en: [-5, 1.35, -5.9], id: 'nota_amiga', ancho: 1.0, alto: 0.7, texto: 'HOLA\nLUCÍA', color: '#ff7fb5', borde: '#c43d84', colorTexto: '#ffffff', roll: 2, lineas: false }],

    // detrás de los muros: edificios y árboles que asoman por encima y por el hueco del medio
    ['edificio', { en: [-11, 0, -16], ancho: 9, fondo: 8, pisos: 5, color: '#9fc5e8', ventana: '#3f6fb8', semilla: 2 }],
    ['edificio', { en: [1.5, 0, -24], ancho: 12, fondo: 9, pisos: 8, color: '#f2dca0', ventana: '#4f78b8', semilla: 4 }],
    ['edificio', { en: [13, 0, -15], ancho: 9, fondo: 8, pisos: 6, color: '#e5b8d8', ventana: '#3f6fb8', semilla: 7 }],
    ['edificio', { en: [-1.6, 0, -13], ancho: 4.5, fondo: 5, pisos: 3, color: '#c9d89a', ventana: '#3f6fb8', semilla: 9 }],
    ['arbol', { en: [-1.7, 0, -8.2], alto: 7, semilla: 3 }],
    ['arbol', { en: [8.8, 0, -9], alto: 7.5, semilla: 6, tipo: 'redondo', color: '#3f9a4a' }],
    ['arbol', { en: [-8.8, 0, -8.5], alto: 6.5, semilla: 8 }],
    ['arbol', { dispersa: { n: 6, zona: [-34, -30, 34, -12], semilla: 5, separa: 5, escala: [0.9, 1.5] } }],

    // los lados del escenario
    ['arbol', { en: [-10.2, 0, -3.2], alto: 6.2, semilla: 11, tipo: 'redondo', color: '#4faa3c' }],
    ['arbol', { en: [11.2, 0, -2.2], alto: 6.6, semilla: 12, frutos: '#ff5d73' }],
    ['arbol', { en: [-8.6, 0, 6.5], alto: 5.4, semilla: 14, tipo: 'pino' }],
    ['arbol', { en: [10.4, 0, 6.8], alto: 5.8, semilla: 15, tipo: 'pino' }],
    ['arbusto', { en: [-0.9, 0, -5.4], alto: 1.2, flores: '#ff5d73', semilla: 2 }],
    ['arbusto', { en: [6.3, 0, -5.4], alto: 1.2, flores: '#ffffff', semilla: 3 }],
    ['arbusto', { en: [-7.2, 0, -5.2], alto: 1.1, flores: '#ffd23f', semilla: 4 }],
    ['arbusto', { en: [-9.2, 0, -1.2], alto: 1.2, semilla: 5 }],
    ['arbusto', { en: [9.4, 0, 1.8], alto: 1.2, flores: '#b06cff', semilla: 6 }],
    ['flores', { en: [0.8, 0, -5.55], ancho: 1.4, n: 10, semilla: 2 }],
    ['flores', { en: [5.2, 0, -5.55], ancho: 1.4, n: 10, semilla: 5 }],
    ['flores', { en: [-6.4, 0, -5.45], ancho: 1.2, n: 9, semilla: 7, colores: ['#ffffff', '#ffd23f', '#b06cff', '#ff5d73'] }],
    ['muro_macetero', { en: [-9.4, 0, -4.6], largo: 2.4 }],
    ['muro_macetero', { en: [9.2, 0, -5], largo: 2.4, flores: ['#ffffff', '#ff5ea8', '#ffd23f'] }],
    ['muro_macetero', { en: [-3.2, 0, 4.6], largo: 1.8, gira: 20 }],

    // mobiliario de plaza
    ['farola', { en: [-1.75, 0, -5.25], alto: 4.2, brazo: 0.9, fuerza: 2.2 }],
    ['farola', { en: [7.8, 0, -3.8], gira: 180, alto: 4.2, brazo: 0.9, fuerza: 2.2 }],
    ['farola', { en: [-8.0, 0, 2.5], alto: 4.4, fuerza: 2.0 }],
    ['farola', { en: [9.3, 0, 3.4], gira: 180, alto: 4.4, fuerza: 2.0 }],
    ['banco_calle', { en: [-1.9, 0, -4.6], color: '#2f9a8a' }],
    ['banco_calle', { en: [7.4, 0, -1.2], gira: -70, color: '#d9534f' }],
    ['banco_calle', { en: [-7.8, 0, -0.8], gira: 65, color: '#3d7fd9' }],
    ['contenedor', { en: [6.9, 0, -5.2], gira: -8, color: '#2fa866' }],
    ['kiosco', { en: [11.6, 0, -8.5], gira: -25, color: '#2a8f6f', toldo: '#e23b3b', texto: 'PRENSA' }],
    ['cartel', { en: [-9.2, 0, 0.8], tipo: 'poste', texto: 'PLAZA\nDEL MURO', ancho: 1.5, altoCartel: 0.8, alto: 2.2, fondo: '#2a7fd9', colorTexto: '#ffffff' }],
    ['buzon', { en: [-2.7, 0, -3.5], texto: 'CORREO' }],
    ['banderines', { en: [0.6, 4.3, -2.6], largo: 17.4, n: 24, caida: 0.8, colores: ['#e23b3b', '#f6c32c', '#3d7fd9', '#4faa3c', '#ffffff', '#b06cff'] }],

    // palomas: rompen las líneas rectas del borde de los muros y del suelo
    ['muro_paloma', { en: [1.4, 3.74, -5.8], escala: 1.4 }],
    ['muro_paloma', { en: [1.95, 3.74, -5.75], gira: 180, escala: 1.4, color: '#b7a9d9' }],
    ['muro_paloma', { en: [-4.2, 3.14, -5.8], escala: 1.4 }],
    ['muro_paloma', { en: [-0.2, 0, -2.2], gira: 180, escala: 1.5 }],
    ['muro_paloma', { en: [6.4, 0, -2.6], escala: 1.5, color: '#b7a9d9' }],
    ['muro_paloma', { en: [-7.4, 0.01, -3.0], escala: 1.5 }],
  ],
  multitudes: {
    // tres desconocidos pegando notas en el muro del jefe (plano 4)
    publico: {
      tipo: 'fila', en: [-0.4, 0, -5.15], hasta: [5.9, 0, -5.15], n: 3, mira: 'mezcla', variantes: 3, semilla: 8, accion: 'quieto',
      base: { cuerpo: 'tubo', ropa: { color: '#7a4fd0' }, pelo: 'corto', sombrero: 'gorro', variantes: { sombreros: ['gorro', 'visera', 'boina'], colores: ['#7a4fd0', '#2fb36d', '#e0d34a', '#d6347a'], pelos: ['corto', 'rizado', 'coleta'] } },
      estado: { expresion: 'contento', pose: 'sostener', objeto: 'pergamino' },
    },
    // los mismos, desconcertados, alrededor del jefe (plano 12)
    publico_duda: {
      tipo: 'fila', en: [0.7, 0, -4.9], hasta: [6.9, 0, -5.0], n: 3, mira: 'mezcla', variantes: 3, semilla: 21, accion: 'quieto',
      base: { cuerpo: 'tubo', ropa: { color: '#2f9ab8' }, pelo: 'rizado', sombrero: 'boina', variantes: { sombreros: ['visera', 'boina', 'gorro'], colores: ['#2f9ab8', '#d6347a', '#7cc242', '#8e5bd6'], pelos: ['corto', 'largo', 'rizado'] } },
      estado: { expresion: 'sospecha', pose: 'abajo' },
    },
  },
  banco: {
    centro: [1, 1.4, -4],
    amplitud: 12,
    figurantes: [MARCAS.khalil_jefe, MARCAS.jefe],
    camaras: [
      // plano 1: conjunto de khalil y jefe
      { a: ['figurante1', 'figurante2'], plano: 'conjunto', lado: 0 },
      // plano 4: general del muro del jefe
      { a: 'jefe_muro', plano: 'general', lado: 14 },
      // plano 7: americano del muro de la amiga
      { a: 'muro_amiga', plano: 'conjunto', lado: -14 },
      // plano 10: conjunto del muro del jefe
      { a: 'muro_jefe', plano: 'conjunto', lado: -8 },
      // plano 11: detalle de la nota
      { pos: [3, 1.8, -2], mira: 'nota_jefe', focal: 35 },
      // plano 12: medio del jefe
      { a: 'figurante2', plano: 'medio', lado: -10 },
      // plano 24: medio de la nota y conjunto
      { a: 'nota_jefe', plano: 'medio' },
      { pos: [0, 1.6, 6], mira: [1, 1.8, -4], focal: 28 },
    ],
  },
};
