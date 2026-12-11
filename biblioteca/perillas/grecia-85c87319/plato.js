// grecia — campo mediterráneo seco frente a un templo griego clásico sobre un peñasco, al atardecer (Grecia, 1943)
import '../piezas/tanque.js';
import '../piezas/grecia-olivo.js';

const TIERRA = '#c9a24e';
const libreCamino = [];
for (let x = -40; x <= 40; x += 4) libreCamino.push([x, 0, 3.4]);
libreCamino.push([0, -5, 4], [0, -9, 4], [0, -2, 4]);
const libreMuestra = [[-6.4, -4.4, 3.2], [6.4, -4.8, 3.2], [0, -4, 4.5], [0, -8, 5], [0, 2.5, 3.5]];
const libre = [...libreCamino, ...libreMuestra, [0, -18, 19]];

export default {
  luz: { base: 'atardecer', sol: { az: 58, el: 13, color: [1.0, 0.55, 0.24], fuerza: 1.7 }, niebla: { color: '#f2ad8c', cerca: 45, lejos: 420 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'hierba', color: '#c8a650' } },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 60, base: -6, color: '#8a6fa6', color2: '#b98ab0', bruma: 0.5 },
    { tipo: 'colinas', distancia: 330, alto: 24, base: -4, color: '#c8944f', color2: '#e0b26a', bruma: 0.35 },
  ],
  marcas: {
    templo: [0, 0, -18], camino: [0, 0, 0], guardia: [0, 0, -3.8],
    tropa: [-7, 0, 0.3], tanque1: [3.6, 0, 0.2], canon1: [8.6, 0, 0.2], carro1: [12.4, 0, 0.1],
    tanque2: [-6.4, 0, -4.4], tanque3: [6.4, 0, -4.8], paja: [0, 0, 1.6], escalinata: [0, 0, -6.2],
  },
  piezas: [
    // mar y costa al fondo
    ['mar', { en: [0, 0, -215], ancho: 700, fondo: 300, color: '#1f78d4', id: 'mar' }],
    ['colina', { en: [-30, 0, -34], radio: 26, alto: 8, color: '#c08a42', fondo: 0.9 }],
    ['colina', { en: [34, 0, -36], radio: 28, alto: 9, color: '#cc9a4c', fondo: 0.9 }],
    ['colina', { en: [-12, 0, -58], radio: 22, alto: 3.2, color: '#d1a456', fondo: 0.7 }],
    ['colina', { en: [18, 0, -56], radio: 20, alto: 2.8, color: '#b98440', fondo: 0.7 }],
    ['colina', { en: [-58, 0, -12], radio: 30, alto: 7, color: '#d4a85a', fondo: 1 }],
    ['colina', { en: [60, 0, -10], radio: 30, alto: 6, color: '#be8a45', fondo: 1 }],
    // el peñasco y el templo
    ['grecia_acropolis', { en: [0, 0, -18], radio: 17, radio2: 11, alto: 2.4, zs: 0.7, id: 'acropolis' }],
    ['templo', { en: [0, 2.4, -18], ancho: 10, fondo: 11, alto: 5, columnas: 6, color: '#f1e6cc', tejado: '#d0603a', id: 'templo' }],
    ['columna', { en: [-9, 2.4, -14], alto: 3.6, rota: true }],
    ['columna', { en: [9.4, 0, -6.2], alto: 3.6, rota: true }],
    ['columna', { en: [-10.6, 0, -5.6], alto: 4.2, rota: true }],
    // caminos de tierra: el real que cruza el plano y el que sube al templo
    ['camino', { en: [0, 0.02, 0.2], gira: 90, largo: 110, ancho: 3.8, color: '#d8ae68', id: 'camino' }],
    ['camino', { en: [0, 0.03, -3.2], largo: 6.4, ancho: 4.6, color: '#d8ae68' }],
    // olivos grandes de primer y segundo término
    ['grecia_olivo', { en: [-12.5, 0, -2.4], alto: 5.2, semilla: 3, id: 'olivo1' }],
    ['grecia_olivo', { en: [-18.5, 0, 3.5], alto: 4.4, semilla: 7 }],
    ['grecia_olivo', { en: [13, 0, -3], alto: 5, semilla: 5, id: 'olivo2' }],
    ['grecia_olivo', { en: [19, 0, -1.6], alto: 4.2, semilla: 12 }],
    ['grecia_olivo', { en: [-13.5, 0, -6.5], alto: 3.9, semilla: 9 }],
    ['grecia_olivo', { en: [14, 0, -6.5], alto: 3.6, semilla: 15 }],
    ['grecia_olivo', { en: [-24, 0, -8], alto: 5, semilla: 4 }],
    ['grecia_olivo', { en: [24, 0, -9], alto: 5.2, semilla: 8 }],
    ['grecia_olivo', { dispersa: { n: 26, zona: [-46, -34, 46, -4], semilla: 21, libre, separa: 6, escala: [0.8, 1.25], gira: true } }],
    ['grecia_olivo', { dispersa: { n: 6, zona: [-44, 6, 44, 11], semilla: 33, libre: [[-8, 8, 14], [8, 8, 14], [0, 8, 14]], separa: 10, escala: [0.6, 0.9], gira: true } }],
    // cipreses
    ['grecia_cipres', { en: [-4.6, 0, -7.4], alto: 8.5, semilla: 2 }],
    ['grecia_cipres', { en: [-16, 0, -4.5], alto: 7, semilla: 3 }],
    ['grecia_cipres', { en: [4.8, 0, -7.4], alto: 8, semilla: 4 }],
    ['grecia_cipres', { en: [16, 0, -8], alto: 9, semilla: 5 }],
    ['grecia_cipres', { en: [-17, 0, -9], alto: 7.5, semilla: 6 }],
    ['grecia_cipres', { en: [-30, 0, -4], alto: 8.5, semilla: 7 }],
    ['grecia_cipres', { en: [31, 0, -3], alto: 8, semilla: 8 }],
    ['grecia_cipres', { dispersa: { n: 8, zona: [-50, -40, 50, -10], semilla: 44, libre, separa: 7, escala: [0.8, 1.2] } }],
    // matorral, adelfas, flores, piedras
    ['arbusto', { dispersa: { n: 14, zona: [-40, -26, 40, -3], semilla: 52, libre, separa: 3.2, escala: [0.8, 1.3] }, color: '#8a9a4a' }],
    ['arbusto', { en: [-4.4, 0, -7.5], color: '#5f8f4a', flores: '#ee5b95', alto: 1.3, semilla: 3 }],
    ['arbusto', { en: [6.8, 0, -8.0], color: '#5f8f4a', flores: '#ee5b95', alto: 1.4, semilla: 5 }],
    ['arbusto', { en: [-13, 0, -7.0], color: '#5f8f4a', flores: '#ee5b95', alto: 1.2, semilla: 8 }],
    ['flores', { en: [2.4, 0, 3.0], colores: ['#e03a2f', '#ff7a2f', '#ffd23f'], color: '#7a9a45', n: 14, id: 'amapolas' }],
    ['flores', { en: [-9, 0, 2.6], colores: ['#e03a2f', '#ffffff', '#ffd23f'], color: '#7a9a45', n: 12, semilla: 4 }],
    ['flores', { en: [15, 0, 2.7], colores: ['#e03a2f', '#ff7a2f'], color: '#7a9a45', n: 10, semilla: 6 }],
    ['hierba', { dispersa: { n: 60, zona: [-30, -12, 30, 10], semilla: 61, libre: [...libreCamino.filter((_, i) => i % 2 === 0), ...libreMuestra], separa: 1.5, escala: [0.9, 1.6] }, color: '#c9b04c' }],
    ['flores', { dispersa: { n: 7, zona: [-22, 3.8, 22, 8], semilla: 14, libre: [[0, 3.8, 1]], separa: 4 }, colores: ['#e03a2f', '#ffd23f', '#ffffff'], color: '#7a9a45' }],
    ['roca', { dispersa: { n: 8, zona: [-22, -9, 22, -5], semilla: 17, separa: 4, escala: [0.4, 0.9] }, color: '#c8b08c' }],
    ['roca', { dispersa: { n: 14, zona: [-40, -30, 40, 8], semilla: 71, libre, separa: 4, escala: [0.6, 1.8] }, color: '#c2a98a' }],
    ['roca', { en: [-2.4, 0, -7.0], tam: 0.8, color: '#c8b08c', semilla: 3 }],
    ['roca', { en: [8.8, 0, -7.5], tam: 1.0, color: '#bfa586', semilla: 5 }],
    // muros de piedra seca, ánforas, ovejas
    ['grecia_muro', { en: [-8, 0, 5], largo: 7, alto: 0.8, semilla: 2 }],
    ['grecia_muro', { en: [10, 0, 5.6], largo: 6, alto: 0.8, semilla: 6 }],
    ['grecia_muro', { en: [-20, 0, -12], largo: 9, alto: 1, semilla: 4 }],
    ['grecia_muro', { en: [18, 0, -14], largo: 8, alto: 1, semilla: 9 }],
    ['grecia_anfora', { en: [-5.6, 0, -0.2], alto: 0.9 }],
    ['grecia_anfora', { en: [4.8, 0, -6.5], alto: 1.0, color: '#b24a28', gira: 20 }],
    ['grecia_anfora', { en: [-1.4, 0, -6.0], alto: 0.8, color: '#d0703a' }],
    ['grecia_oveja', { en: [-16, 0, -14], semilla: 1, escala: 1.1 }],
    ['grecia_oveja', { en: [-14.6, 0, -15.4], semilla: 2, gira: 180 }],
    ['grecia_oveja', { en: [-17.5, 0, -15], semilla: 3 }],
    ['grecia_oveja', { en: [22, 0, -17], semilla: 4, gira: 180 }],
    // la tropa: carros, cañón y tanques
    ['tanque', { en: 'tanque1', id: 'tanque1' }],
    ['canon', { en: 'canon1', id: 'canon1', color: '#4f5a46', madera: '#7a5a3a' }],
    ['carro', { en: 'carro1', id: 'carro1', carga: 'sacos' }],
    ['tanque', { en: 'tanque2', gira: -28, id: 'tanque2' }],
    ['tanque', { en: 'tanque3', gira: -152, id: 'tanque3' }],
    // la bola de paja que rueda
    ['grecia_paja', { en: 'paja', id: 'paja', x0: -7, vel: 1.6, tramo: 14, desde: 51.8, periodo: 30 }],
  ],
  multitudes: {
    tropa: {
      tipo: 'formacion', en: 'tropa', filas: 6, columnas: 8, separa: [0.9, 0.62], accion: 'marcha', variantes: 6, semilla: 3, mira: 'der',
      mueve: { vel: [1.2, 0, -0.1], desde: 36.4 },
      base: { ropa: { color: '#79866a', color2: '#5d6a52' }, sombrero: 'casco', colorSombrero: '#7e8c6e', colorSombrero2: '#56634b', variantes: { colores: ['#79866a', '#6f7d62', '#838f74'] } },
      estado: { pose: 'abajo', expresion: 'serio' },
    },
    guardia: {
      tipo: 'formacion', en: 'guardia', filas: 2, columnas: 6, separa: [1.15, 1.1], accion: 'quieto', variantes: 6, semilla: 5, mira: 'mezcla',
      base: { ropa: { color: '#79866a', color2: '#5d6a52' }, sombrero: 'casco', colorSombrero: '#7e8c6e', colorSombrero2: '#56634b', variantes: { colores: ['#79866a', '#6f7d62', '#838f74'] } },
      estado: { pose: 'abajo', expresion: 'aburrido' },
    },
  },
  banco: {
    centro: [0, 0, -4], amplitud: 18,
    figurantes: [[-3.2, 0, 2.4], [4.6, 0, 2.2]],
    camaras: [
      { a: [-3, 1.2, 0], alto: 16, lado: 0, altura: 7, focal: 35 },
      { a: [4, 1.2, 0], alto: 16, lado: 0, altura: 7, focal: 35 },
      { pos: [0, 2.8, 15.5], mira: [0, 4, -12], focal: 26 },
      { a: [0, 1, -4], alto: 9, lado: 15, altura: 4, focal: 35 },
    ],
  },
};
