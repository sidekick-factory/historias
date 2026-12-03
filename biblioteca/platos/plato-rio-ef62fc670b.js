// Plató `rio`: un río de dibujos con una roca grande en medio. El agua baja alejándose de la cámara y un poco hacia la
// derecha (giro 65°); detrás de la roca (aguas abajo, más lejos de la cámara) queda el remanso liso y claro donde las
// hojas se quedan girando y se posa el montoncito de arena. El soldado mira desde la orilla izquierda.
//
// Marco del río: R(x, z) da el punto del mundo a `x` metros aguas abajo de la roca y `z` metros a su través (+z = orilla
// derecha, la de la derecha de la pantalla; −z = orilla izquierda, la del soldado). El agua ocupa |z| < 2,7; la orilla
// de tierra llega a |z| = 3,4.
import '../piezas/rio-remanso.js';
import '../piezas/rio-hojas.js';
import '../piezas/rio-montoncito.js';

const GIRO = 65;
const C = Math.cos((GIRO * Math.PI) / 180), S = Math.sin((GIRO * Math.PI) / 180);
const R = (x, z, y = 0) => [+(x * C + z * S).toFixed(2), y, +(-x * S + z * C).toFixed(2)];
const ANCHO = 5.4;

// azar con semilla (el plató se monta igual siempre)
let semilla = 7;
const azar = () => { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; };
const entre = (a, b) => a + (b - a) * azar();

const piezas = [
  // el río y lo que pasa en él
  ['rio', { en: [0, 0, 0], gira: GIRO, largo: 90, ancho: ANCHO, color: '#2f8fd8', orilla: '#a59c88', velocidad: 0.7 }],
  ['roca', { id: 'roca_rio', en: [0, 0, 0], tam: 2, escala: [1, 1.15, 1], semilla: 3, color: '#8e8aa3' }],
  ['rio_remanso', { en: [0, 0, 0], gira: GIRO, centro: 3.0, largo: 3.4 }],
  ['rio_hojas', { id: 'hojas', en: [0, 0, 0], gira: GIRO, centro: 3.0 }],
  ['rio_montoncito', { id: 'montoncito', en: R(2.05, 0), gira: GIRO, radio: 0.4, alto: 0.22 }],

  // piedras que asoman del agua, lejos del camino de las hojas
  ['roca', { en: R(-5.5, 2.3), tam: 0.55, semilla: 5, color: '#8e8aa3' }],
  ['roca', { en: R(-9.5, -2.25), tam: 0.6, semilla: 8, color: '#9a98a6' }],
  ['roca', { en: R(11, 2.2), tam: 0.7, semilla: 11, color: '#8e8aa3', musgo: true }],
  ['roca', { en: R(13.5, -2.3), tam: 0.5, semilla: 2, color: '#9a98a6' }],

  // orilla izquierda (la del soldado)
  ['roca', { en: R(-1.2, -3.35), tam: 0.5, semilla: 4, color: '#a3a0ad' }],
  ['roca', { en: R(2.4, -3.3), tam: 0.38, semilla: 9, color: '#a3a0ad' }],
  ['tronco', { en: R(3.2, -4.6), gira: GIRO + 12, largo: 2.6, radio: 0.32 }],
  ['tocon', { en: R(-1.8, -5.0), alto: 0.45 }],
  ['seta', { en: R(-1.3, -5.3), tam: 0.32 }],
  ['seta', { en: R(-2.2, -5.45), tam: 0.22 }],
  ['flores', { en: R(1.9, -5.4), ancho: 1.3, colores: ['#ffd23f', '#ffffff', '#b06cff', '#ff7ab8'], semilla: 2 }],
  ['flores', { en: R(-4.2, -4.4), ancho: 1.0, colores: ['#ffffff', '#ffd23f', '#6fb8ff'], semilla: 5 }],
  ['arbusto', { en: R(5.6, -5.4), alto: 1.2, flores: '#ffffff', semilla: 3 }],
  ['arbol', { en: R(6.5, -8.2), alto: 6.5, semilla: 2 }],
  ['arbol', { en: R(1.0, -9.0), alto: 5.5, tipo: 'pino', color: '#3f8f4a', semilla: 4 }],
  ['arbol', { en: R(11, -7.0), alto: 6, semilla: 6, frutos: '#ffb347' }],
  ['arbol', { en: R(-3.5, -8.5), alto: 5, semilla: 8 }],
  ['arbusto', { en: R(-5.2, -6.3), alto: 1.0, flores: '#ff7ab8', semilla: 7 }],
  ['roca', { en: R(-3.4, -5.6), tam: 0.7, semilla: 14, color: '#a3a0ad' }],
  ['flores', { en: R(-2.6, -6.6), ancho: 1.2, colores: ['#ffd23f', '#ffffff'], semilla: 9 }],
  ['tienda', { en: R(16, -9.5), radio: 1.6, alto: 3, color: '#f3e8cf', color2: '#c8892c' }],

  // orilla derecha
  ['roca', { en: R(0.8, 3.4), tam: 0.6, semilla: 6, color: '#a3a0ad', musgo: true }],
  ['roca', { en: R(4.5, 3.35), tam: 0.4, semilla: 12, color: '#a3a0ad' }],
  ['flores', { en: R(2.8, 4.6), ancho: 1.4, colores: ['#ff7ab8', '#ffd23f', '#ffffff'], semilla: 3 }],
  ['flores', { en: R(8.5, 4.3), ancho: 1.1, colores: ['#b06cff', '#ffffff'], semilla: 7 }],
  ['arbusto', { en: R(-1.5, 4.9), alto: 1.1, flores: '#ffd23f', semilla: 2 }],
  ['arbusto', { en: R(6.8, 5.2), alto: 1.3, semilla: 5 }],
  ['arbol', { en: R(3.5, 7.4), alto: 6, semilla: 3 }],
  ['arbol', { en: R(-2.5, 8.2), alto: 5.5, tipo: 'pino', color: '#3f8f4a', semilla: 5 }],
  ['arbol', { en: R(9.5, 8.0), alto: 7, semilla: 7 }],
  ['arbol', { en: R(15, 6.5), alto: 5.5, tipo: 'pino', color: '#3f8f4a', semilla: 9 }],
  ['tronco', { en: R(-4.5, 4.2), gira: GIRO - 20, largo: 2, radio: 0.28 }],

  // aguas abajo, al fondo del plano
  ['arbol', { en: R(22, -5.5), alto: 7, semilla: 10 }],
  ['arbol', { en: R(25, 5.0), alto: 6.5, semilla: 11 }],
  ['arbol', { en: R(30, -6.5), alto: 6, tipo: 'pino', color: '#3f8f4a', semilla: 12 }],
  ['nenufar', { en: R(18, 2.1, 0.03), flor: true }],
  ['nenufar', { en: R(19.2, 2.35, 0.03), radio: 0.25, flor: false }],
  ['colina', { en: R(34, -14), radio: 12, alto: 3.2, fondo: 0.7 }],
  ['colina', { en: R(30, 16), radio: 10, alto: 2.6, fondo: 0.8 }],
];

// juncos y matas de hierba a lo largo de las dos orillas (en la tierra, sin entrar en el agua)
for (let x = -12; x <= 20; x += 2.1) {
  for (const lado of [-1, 1]) {
    const xx = x + entre(-0.6, 0.6);
    if (lado === -1 && xx > -1.8 && xx < 0.8) continue;          // claro donde se pone el soldado
    if (azar() < 0.55) piezas.push(['juncos', { en: R(xx, lado * entre(2.95, 3.3)), alto: entre(1.0, 1.5), n: 7, semilla: Math.floor(entre(1, 50)) }]);
    else piezas.push(['hierba', { en: R(xx, lado * entre(3.0, 3.5)), alto: entre(0.4, 0.6), ancho: 0.9, semilla: Math.floor(entre(1, 50)) }]);
  }
}
// hierba alta suelta en la tierra de las orillas
for (let i = 0; i < 10; i++) {
  const lado = i % 2 ? 1 : -1, x = entre(-10, 16), z = lado * entre(4, 7);
  if (lado === -1 && x > -1.5 && x < 2.5 && z > -4.6) continue;
  piezas.push(['hierba', { en: R(x, z), alto: entre(0.45, 0.7), ancho: 0.8, semilla: 60 + i }]);
}

export default {
  luz: { base: 'dia', sol: { az: 128, el: 30 } },
  cielo: { nubes: 8 },
  suelo: 'hierba',
  fondos: [
    { tipo: 'montanas', distancia: 420, alto: 120, base: -6, semilla: 3 },
    { tipo: 'colinas', distancia: 220, alto: 40, base: -2, semilla: 4 },
    { tipo: 'bosque', distancia: 110, alto: 16, base: -1, semilla: 5 },
  ],
  marcas: {
    roca: [0, 0, 0],
    remanso: R(2.5, 0),
    sold: R(-0.4, -3.7),
  },
  piezas,
  banco: {
    centro: [0, 0, 0],
    amplitud: 12,
    figurantes: [R(-0.4, -3.7), R(5, 3.8)],
    camaras: [
      // plano 17: medio picado a la roca desde la orilla izquierda; el soldado a la izquierda, la roca a la derecha y
      // el remanso detrás (arriba), con la corriente subiendo por el cuadro
      { pos: [-6.58, 6.2, 4.65], mira: [-0.5, 0, -2], focal: 26 },
      // plano 17, ráfaga en p150: detalle del remanso y el montoncito, la roca asomando a la derecha
      { pos: [-2.6, 4.4, 1.4], mira: [0.95, 0.1, -2.2], focal: 50 },
      // el medio picado más cerrado (roca y remanso, el soldado en el borde)
      { pos: [-6.58, 6.2, 4.65], mira: [-0.2, 0, -1.9], focal: 34 },
    ],
  },
};
