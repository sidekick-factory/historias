// Plató «nieve» · P17: campo nevado de noche, valla de madera y el ventisquero que crece detrás; copos al viento.
// Todo mira a la cámara en +Z. La valla corre a lo largo de X en z = −2; el ventisquero se acumula a su espalda (−Z).
//
// Para el plano (alFotograma):
//   piezas.ventisquero.scale.set(1, k, 0.35 + 0.65 * k)   // k: 0.12 → 1 (crece desde el pie; alto final 1,05 m)
//   copos: se mueven solos hacia +X (pieza `nieve_copos`, id 'copos'). A mano: piezas.copos.userData.partes.capa0..2.
//   luna: pieza id 'luna' en [-26, 21, -82].
import '../piezas/nieve-campo.js';
import '../piezas/nieve-ventisquero.js';
import '../piezas/nieve-pino.js';
import '../piezas/nieve-copos.js';
import '../piezas/nieve-luna.js';

const VZ = -2;   // z de la valla

export default {
  luz: { base: 'noche', sol: { az: 150, el: 27, fuerza: 1.05 }, ambiente: { cielo: [0.2, 0.25, 0.55], suelo: [0.2, 0.17, 0.42] }, cielo: { arriba: '#0b1246', medio: '#1c2a7e', horizonte: '#3d4cae', disco: '#f3f1ff', tamDisco: 0.01, halo: 0.15, estrellas: 1 } },
  cielo: { nubes: 4 },
  suelo: false,
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 150, base: -6, color: '#6d7be0', color2: '#e8ecff', bruma: 0.35 },
    { tipo: 'colinas', distancia: 300, alto: 46, base: -3, color: '#b7c3ff', color2: '#e3e9ff', bruma: 0.3 },
  ],
  marcas: {
    valla_pos: [0, 0, VZ],
    viento: [-6, 2, VZ],
    ventisquero_pos: [0, 0, VZ - 0.35],
    centro: [0, 0, VZ],
  },
  piezas: [
    ['nieve_campo', { en: [0, 0, -50] }],
    ['nieve_luna', { en: [-26, 21, -82], id: 'luna', radio: 7 }],
    // montañas de bulto, azules y violetas, con nieve en la cima
    ['montana', { en: [-70, 0, -150], radio: 42, alto: 52, color: '#6a73d8', semilla: 3 }],
    ['montana', { en: [55, 0, -170], radio: 48, alto: 60, color: '#7a64cc', semilla: 6 }],
    ['montana', { en: [-10, 0, -210], radio: 55, alto: 70, color: '#5c6fd0', semilla: 9 }],
    // la valla y su ventisquero
    ['valla', { en: [0, 0, VZ], largo: 8, alto: 1.4, tipo: 'madera', color: '#a8703a', id: 'valla' }],
    ['nieve_ventisquero', { en: [0, 0, VZ], largo: 8.4, alto: 1.2, fondo: 3.4, id: 'ventisquero' }],
    // la valla sigue a los lados, con montones más pequeños
    ['valla', { en: [-10.2, 0, VZ - 0.2], largo: 8, alto: 1.4, tipo: 'madera', color: '#9a6232', gira: 4 }],
    ['nieve_ventisquero', { en: [-10.2, 0, VZ - 0.2], largo: 8, alto: 0.45, fondo: 2.2, semilla: 7, gira: 4 }],
    ['valla', { en: [10.4, 0, VZ + 0.3], largo: 8, alto: 1.4, tipo: 'madera', color: '#b07a40', gira: -5 }],
    ['nieve_ventisquero', { en: [10.4, 0, VZ + 0.3], largo: 8, alto: 0.6, fondo: 2.4, semilla: 9, gira: -5 }],
    // copos
    ['nieve_copos', { en: [0, 0, VZ + 0.5], id: 'copos' }],
    // cabaña con las ventanas encendidas y una farola: el calor del plano
    ['casa', { en: [-17, 0, -27], ancho: 6, fondo: 5, pisos: 1, color: '#f6e1c0', tejado: '#e8eeff', luces: true, semilla: 3, gira: 20 }],
    ['farola', { en: [-6.6, 0, -4.2], alto: 3.4, colorLuz: '#ffa640', fuerza: 3.2, alcance: 13, color: '#2c2a48' }],
    ['farola', { en: [-11.5, 0, -12], alto: 3.6, colorLuz: '#ffb352', fuerza: 3.4, alcance: 15, color: '#2c2a48' }],
    ['farola', { en: [14, 0, -16], alto: 3.6, colorLuz: '#ffc16a', fuerza: 2.4, alcance: 12, color: '#2c2a48' }],
    // pinos nevados: fondo denso, medianos, y dos grandes delante a los lados
    ['nieve_pino', { dispersa: { n: 22, zona: [-55, -50, 55, -18], semilla: 5, libre: [[0, -10, 12]], separa: 5, escala: [1.1, 1.9] }, alto: 7.5 }],
    ['nieve_pino', { dispersa: { n: 9, zona: [-38, -16, -13, -5], semilla: 8, separa: 5, escala: [0.8, 1.3] }, alto: 6 }],
    ['nieve_pino', { dispersa: { n: 7, zona: [13, -22, 40, -6], semilla: 12, separa: 5, escala: [0.8, 1.35] }, alto: 6.5 }],
    ['nieve_pino', { en: [-19, 0, 3], alto: 9, semilla: 4 }],
    ['nieve_pino', { en: [17, 0, 5], alto: 8, semilla: 2 }],
    // el suelo no es llano: lomas de nieve, rocas cubiertas y matas que asoman
    ['nieve_ventisquero', { en: [-15, 0, 5], largo: 4.5, alto: 0.4, fondo: 1.8, semilla: 12, gira: 12 }],
    ['nieve_ventisquero', { en: [16, 0, 6], largo: 5, alto: 0.5, fondo: 2, semilla: 15, gira: -10 }],
    ['nieve_ventisquero', { en: [0, 0, -14], largo: 10, alto: 0.9, fondo: 3, semilla: 21 }],
    ['nieve_ventisquero', { en: [-22, 0, -9], largo: 7, alto: 0.8, fondo: 3, semilla: 33, gira: 20 }],
    ['nieve_ventisquero', { en: [24, 0, -8], largo: 7, alto: 0.8, fondo: 3, semilla: 35, gira: -15 }],
    ['roca', { en: [-8.5, 0, 1.2], tam: 0.9, color: '#c5cbf5', semilla: 3 }],
    ['roca', { en: [6.2, 0, -5.5], tam: 1.3, color: '#b8c0f0', semilla: 5 }],
    ['roca', { en: [-13, 0, -6], tam: 1.6, color: '#bcc4f4', semilla: 8 }],
    ['hierba', { dispersa: { n: 12, zona: [-12, -8, 12, 4], semilla: 2, libre: [[0, -1, 6]], separa: 1.3, escala: [0.8, 1.3] }, color: '#a89448', alto: 0.6 }],
    ['nieve_ventisquero', { en: [-3.5, 0, 5.5], largo: 2.4, alto: 0.22, fondo: 1.2, semilla: 41, gira: 8 }],
    ['nieve_ventisquero', { en: [3.8, 0, 7], largo: 3, alto: 0.25, fondo: 1.3, semilla: 43, gira: -6 }],
    ['hierba', { dispersa: { n: 9, zona: [-14, 2, 14, 9], semilla: 6, libre: [[0, 3, 2]], separa: 1.6, escala: [0.8, 1.4] }, color: '#b3a04e', alto: 0.55 }],
    ['roca', { en: [4.6, 0, 3.6], tam: 0.55, color: '#c5cbf5', semilla: 11 }],
    ['arbusto', { dispersa: { n: 5, zona: [-24, -14, 24, -6], semilla: 14, separa: 4 }, color: '#2f6a74', alto: 1.1 }],
    ['tronco', { en: [13, 0, 1.5], gira: 25, largo: 2.2 }],
    ['cartel', { en: [-12.5, 0, 1.5], tipo: 'poste', texto: '→', ancho: 0.9, altoCartel: 0.4, alto: 1.5, fondo: '#d6542b', colorTexto: '#fff6dc', gira: 15 }],
  ],
  banco: {
    centro: [0, 0.6, VZ],
    amplitud: 8,
    figurantes: [[3.6, 0, 1.5], [-3.2, 0, 2.5]],
    camaras: [
      { a: 'valla', plano: 'medio', lado: 38, altura: 5, focal: 35, apunta: 0.35, desplaza: [0, 0.05] },
      { a: [0, 1.5, VZ], alto: 22, lado: -20, altura: 6, focal: 28 },
      { a: [0, 0.6, VZ], alto: 6.5, lado: 62, altura: 3, focal: 35 },
    ],
  },
};
