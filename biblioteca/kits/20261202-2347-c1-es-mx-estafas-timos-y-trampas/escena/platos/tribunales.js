// Plató «tribunales»: la escalinata de todos los tribunales de Francia. Tres tramos de 10 peldaños (huella 0,4 ·
// contrahuella 0,25) que suben hacia −Z con dos rellanos de 4 m y 8 m de ancho, hasta la terraza del Palacio de Justicia.
//   tramo 1: z 0..−4 (y 0→2,5) · rellano1: y 2,5, z −4..−8 · tramo 2: z −8..−12 · rellano2: y 5, z −12..−16
//   tramo 3: z −16..−20 · terraza (cima): y 7,5 desde z −20; el templo, con sus gradas desde z −24,1.
// En cada rellano y arriba, un estrado de juez (id estrado1..3) con montañas de legajos; el juez va en juez1..3.
import '../piezas/tribunales-papeles.js';
import '../piezas/tribunales-estrado.js';
import '../piezas/tribunales-bandera.js';
import '../piezas/tribunales-escalinata.js';
import { dados } from '../piezas/tribunales-escalinata.js';

const Y1 = 2.5, Y2 = 5, Y3 = 7.5;          // rellano1, rellano2, cima
const XZ = 4.4;                             // eje de las zancas

// farolas sobre los dados de las zancas (la de la izquierda con el brazo hacia dentro, +X; la de la derecha girada)
const farolas = [];
for (const [s, y] of dados()) for (const sx of [-1, 1]) {
  farolas.push(['farola', { en: [sx * XZ, y + 0.16, -s], gira: sx < 0 ? 0 : 180, alto: 3.6, brazo: 0.9, color: '#1f2a3a', fuerza: 2.4, alcance: 10 }]);
}

export default {
  luz: { base: 'atardecer', sol: { az: 58, el: 15 } },
  cielo: { nubes: 7 },
  suelo: { textura: { tipo: 'adoquin', color: '#b7a6a0' }, y: 0 },
  fondos: [
    { tipo: 'colinas', distancia: 420, alto: 60, base: -4, color: '#8d6fae' },
    { tipo: 'ciudad', distancia: 230, alto: 48, base: -2, color: '#6d5f8f', luces: true, encendidas: 0.35, semilla: 4 },
    { tipo: 'ciudad', distancia: 140, alto: 30, base: -1, color: '#9a7f98', luces: true, encendidas: 0.3, semilla: 9 },
  ],
  marcas: {
    pie: [0, 0, 2],
    rellano1: [-1.3, Y1, -5.3],
    rellano2: [1.3, Y2, -13.3],
    cima: [-2.4, Y3, -21],
    juez1: [2.3, Y1 + 0.3, -6.55],
    juez2: [-2.3, Y2 + 0.3, -14.55],
    juez3: [0, Y3 + 0.3, -22.85],
  },
  piezas: [
    ['tribunales-escalinata', { en: [0, 0, 0], id: 'escalinata' }],
    ['templo', { en: [0, Y3, -32], id: 'templo', ancho: 14, fondo: 14, alto: 7, columnas: 8, color: '#f1e7d2', tejado: '#3f5a8c' }],
    ['cartel', { en: [0, Y3 + 8.08, -24.85], tipo: 'pared', texto: 'JUSTICIA', ancho: 5.2, altoCartel: 0.52, fondo: '#f6ecd2', colorTexto: '#2a2540' }],
    ['reloj_pared', { en: [0, Y3 + 9.25, -24.83], radio: 0.62, hora: 5.55, anda: true, velocidad: 60, color: '#fff6dc', marco: '#c9962f', id: 'reloj' }],
    // los estrados
    ['tribunales-estrado', { en: [2.3, Y1, -6.0], id: 'estrado1', papeles: 0.9, semilla: 2 }],
    ['tribunales-estrado', { en: [-2.3, Y2, -14.0], id: 'estrado2', papeles: 1.15, semilla: 5 }],
    ['tribunales-estrado', { en: [0, Y3, -22.3], id: 'estrado3', papeles: 1.5, semilla: 9 }],
    // montañas de papeles por el suelo
    ['tribunales-papeles', { en: [-3.0, Y1, -7.2], torres: 3, alto: 1.0, semilla: 3 }],
    ['tribunales-papeles', { en: [3.0, Y2, -15.2], torres: 3, alto: 1.3, semilla: 6 }],
    ['tribunales-papeles', { en: [3.4, Y3, -22.6], torres: 4, alto: 1.6, ancho: 1.6, semilla: 8 }],
    ['tribunales-papeles', { en: [-4.6, Y3, -23.0], torres: 3, alto: 1.4, semilla: 11 }],
    ['tribunales-papeles', { en: [2.8, 0, 3.6], torres: 2, alto: 0.8, ancho: 0.9, sueltos: 8, semilla: 13 }],
    ['tribunales-papeles', { en: [-3.0, 0, 4.4], torres: 2, alto: 0.7, ancho: 0.8, sueltos: 6, semilla: 16 }],
    ['tribunales-papeles', { en: [3.0, 0.75, -1.0], torres: 1, alto: 0.5, ancho: 0.5, sueltos: 0, pergaminos: 1, semilla: 14 }],
    ['tribunales-papeles', { en: [-3.1, 4.25, -10.6], torres: 1, alto: 0.6, ancho: 0.5, sueltos: 0, pergaminos: 1, semilla: 15 }],
    // farolas y banderas
    ...farolas,
    ['tribunales-bandera', { en: [-6.2, Y3, -22.5], alto: 6 }],
    ['tribunales-bandera', { en: [6.2, Y3, -22.5], alto: 6 }],
    ['tribunales-bandera', { colgada: true, fila: { desde: [-16.5, 6.8, -19.98], hasta: [-7.5, 6.8, -19.98], n: 3 } }],
    ['tribunales-bandera', { colgada: true, fila: { desde: [7.5, 6.8, -19.98], hasta: [16.5, 6.8, -19.98], n: 3 } }],
    // a pie de calle: árboles y setos delante del muro de la terraza, bancos
    ['arbol', { fila: { desde: [-11, 0, -16], hasta: [-11, 0, -2], n: 3 }, alto: 6.5, color: '#3f9a4a', semilla: 2 }],
    ['arbol', { fila: { desde: [11, 0, -16], hasta: [11, 0, -2], n: 3 }, alto: 6.5, color: '#3f9a4a', semilla: 7 }],
    ['arbusto', { fila: { desde: [-18, 0, -18.8], hasta: [-6.5, 0, -18.8], n: 6 }, color: '#3f8f3a' }],
    ['arbusto', { fila: { desde: [6.5, 0, -18.8], hasta: [18, 0, -18.8], n: 6 }, color: '#3f8f3a' }],
    ['banco_calle', { en: [-7, 0, 0.5], gira: 0 }],
    ['banco_calle', { en: [7, 0, 0.5], gira: 0 }],
    ['farola', { en: [-7.8, 0, 5], luz: false, color: '#1f2a3a' }],
    ['farola', { en: [7.8, 0, 5], gira: 180, luz: false, color: '#1f2a3a' }],
    // arriba: árboles y edificios a los lados del palacio
    ['arbol', { fila: { desde: [-10, Y3, -24], hasta: [-10, Y3, -40], n: 3 }, alto: 6, tipo: 'redondo', color: '#4faa3c', semilla: 4 }],
    ['arbol', { fila: { desde: [10, Y3, -24], hasta: [10, Y3, -40], n: 3 }, alto: 6, tipo: 'redondo', color: '#4faa3c', semilla: 8 }],
    ['edificio', { en: [-19, Y3, -36], ancho: 12, fondo: 10, pisos: 4, color: '#e8d6b4', ventana: '#6f9bd6', encendidas: 0.3, semilla: 3 }],
    ['edificio', { en: [19, Y3, -36], ancho: 12, fondo: 10, pisos: 4, color: '#e3cfae', ventana: '#6f9bd6', encendidas: 0.3, semilla: 6 }],
  ],
  banco: {
    centro: [0, Y1, -8],
    figurantes: [[-1.3, Y1, -5.3], [-2.4, Y3, -21]],
    camaras: [
      { pos: [0, 2.0, 8.5], mira: [0, 6.4, -16], focal: 28 },              // plano 14, arranque desde el pie
      { pos: [0.3, 9.3, -16.6], mira: [-0.9, 8.7, -22.3], focal: 22 },  // plano 14, llegada a la cima
      { pos: [0.5, 4.3, -0.6], mira: [0.5, 3.6, -6.4], focal: 26 },       // de camino: el rellano 1 y su juez
    ],
  },
};
