// Prado con columpio y una colina, Italia (campo cerca de Roma), 354 d. C.: escena de comparación
import '../piezas/prado-columpio.js';
import '../piezas/prado-flor.js';

// azar determinista
let s = 7;
const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const ent = (a, b) => a + (b - a) * r();

// colina principal: centro, radio, alto, fondo (z)
const C = { x: 0, z: -20, R: 8.5, H: 7.5, F: 0.9 };
const yColina = (x, z) => {
  const q = 1 - ((x - C.x) / C.R) ** 2 - ((z - C.z) / (C.R * C.F)) ** 2;
  return q > 0 ? C.H * Math.sqrt(q) : 0;
};
const COLUMPIO = [4.8, 0, -8];

const piezas = [
  ['colina', { en: [C.x, 0, C.z], radio: C.R, alto: C.H, fondo: C.F, color: '#3fae2a', id: 'colina' }],
  // colinas laterales más bajas: dan capas
  ['colina', { en: [-15, 0, -25], radio: 10, alto: 4.5, fondo: 0.8, color: '#2e9a40' }],
  ['colina', { en: [16, 0, -27], radio: 11, alto: 5.5, fondo: 0.8, color: '#7cc82a' }],
  ['colina', { en: [-34, 0, -42], radio: 17, alto: 7, color: '#1f8f55' }],
  ['colina', { en: [36, 0, -44], radio: 17, alto: 8, color: '#4fb33a' }],

  // camino de tierra que va hacia la colina
  ['camino', { en: [0, 0.02, -2], largo: 18, ancho: 1.7, textura: 'tierra', color: '#e2a050' }],

  // columpio a la derecha
  ['prado_columpio', { en: COLUMPIO, id: 'columpio' }],
  ['prado_flor', { en: [3.0, 0, -6.4], ancho: 1.4, n: 10, colores: ['#ff3d6e', '#ffd21f', '#ffffff'], semilla: 1 }],
  ['prado_flor', { en: [6.8, 0, -9.4], ancho: 1.4, n: 10, colores: ['#b06cff', '#ff7a1f', '#ffffff'], semilla: 2 }],
  ['prado_flor', { en: [8.6, 0, -6.2], ancho: 1.2, n: 8, colores: ['#ffd21f', '#ff3d6e'], semilla: 3 }],
  ['hierba', { en: [3.2, 0, -9.6], ancho: 1.2, alto: 0.7 }],
  ['hierba', { en: [7.2, 0, -7.0], ancho: 1.2, alto: 0.7 }],
  ['roca', { en: [7.9, 0, -8.4], tam: 0.7, musgo: true, semilla: 3 }],
  ['tocon', { en: [2.2, 0, -7.4], alto: 0.4, radio: 0.3 }],

  // árboles: lo grande al fondo y a los lados
  ['arbol', { en: [-9, 0, -12], alto: 7.5, color: '#2fa84a', semilla: 2 }],
  ['arbol', { en: [-12.5, 0, -6], alto: 6, color: '#58bf2a', semilla: 5 }],
  ['arbol', { en: [10.5, 0, -15], alto: 8, color: '#3fb34a', semilla: 4 }],
  ['arbol', { en: [13.5, 0, -7], alto: 6.2, color: '#a4d82a', semilla: 9, frutos: '#ff4b3a' }],
  ['arbol', { en: [-14, 0, -17], alto: 9, tipo: 'pino', color: '#1f8f4f', semilla: 3 }],
  ['arbol', { en: [-17.5, 0, -10], alto: 7, tipo: 'pino', color: '#2aa05a', semilla: 6 }],
  ['arbol', { en: [16, 0, -18], alto: 8.5, tipo: 'pino', color: '#1f8f4f', semilla: 8 }],
  ['arbol', { en: [-5.5, 0, -4.5], alto: 4.5, color: '#9bd62a', semilla: 11, frutos: '#ffd21f' }],
  ['arbol', { en: [-24, 0, -22], alto: 10, color: '#2fa84a', semilla: 12 }],
  ['arbol', { en: [24, 0, -24], alto: 10, color: '#4fbf3a', semilla: 13 }],
  ['arbol', { en: [2.5, 0, -14], alto: 5.5, color: '#58bf2a', semilla: 14 }],
  ['arbol', { en: [8.5, 0, -12.5], alto: 4.2, color: '#ffb02a', semilla: 15 }],
];

// árboles pequeños y flores en las laderas de la colina (la altura sale de la colina)
for (const [x, z, h, col, sem] of [[-5.6, -19, 3.0, '#37b24a', 21], [5.2, -21.5, 2.8, '#6bc42a', 22], [-3.4, -14.6, 2.0, '#58bf2a', 23], [6, -17, 2.2, '#2fa84a', 24]]) {
  piezas.push(['arbol', { en: [x, yColina(x, z) - 0.1, z], alto: h, color: col, semilla: sem }]);
}
const cols = [['#ff3d6e', '#ffd21f', '#ffffff'], ['#b06cff', '#ff7a1f', '#ffffff'], ['#ffd21f', '#ff3d6e'], ['#3d9bff', '#ffffff', '#ffd21f']];
for (let i = 0; i < 22; i++) {
  const a = ent(0, 6.283), d = ent(0.2, 0.9) * C.R * 0.85;
  const x = C.x + Math.cos(a) * d, z = C.z + 3 + Math.sin(a) * d * C.F * 0.8;
  if (Math.abs(x) < 1.5 && z > C.z - 1) continue; // despeja el frente de la cima (donde está el sol)
  piezas.push(['prado_flor', { en: [x, yColina(x, z) - 0.06, z], ancho: ent(1.0, 1.7), n: 9, colores: cols[i % 4], semilla: i + 10 }]);
}
for (const [x, z, k, sm] of [[3.6, -16.4, 0.9, 31], [-4.4, -23, 1.2, 32], [2.8, -24.5, 1.0, 33]]) piezas.push(['roca', { en: [x, yColina(x, z) - 0.15, z], tam: k, musgo: true, semilla: sm }]);
for (const [x, z, k] of [[-1.8, -15.4, 1.0], [2.0, -14.6, 0.8]]) piezas.push(['arbusto', { en: [x, yColina(x, z) - 0.1, z], alto: 1.2 * k, flores: '#ff5d73', color: '#2f9f3a', semilla: 5 }]);
// macizos y matas en primer y segundo término
for (let i = 0; i < 34; i++) {
  const x = ent(-15, 15), z = ent(-13, 8);
  if (Math.abs(x - COLUMPIO[0]) < 2.6 && z > -10.8 && z < -5.2) continue; // zona del columpio
  if (Math.abs(x) < 1.3 && z > -12) continue;                             // el camino
  piezas.push(i % 5 === 4
    ? ['hierba', { en: [x, 0, z], ancho: ent(0.7, 1.3), alto: ent(0.5, 0.9), semilla: i }]
    : ['prado_flor', { en: [x, 0, z], ancho: ent(1.1, 2), n: 10, colores: cols[i % 4], semilla: i + 40 }]);
}
// arbustos y rocas que rompen las líneas rectas
for (const [x, z, k] of [[-7, -5, 1], [-10.5, -13, 1.4], [12, -10.5, 1.2], [9, -4, 1], [-3, -10, 0.9], [15.5, -12, 1.6], [-13, -20, 1.5], [-2.8, -7.6, 0.8], [3.8, -11.5, 1.1], [-6.5, -16, 1.3]]) {
  piezas.push(['arbusto', { en: [x, 0, z], alto: 1.1 * k, flores: x > 0 ? '#ff5d73' : '#ffd23f', color: '#3fae3a', semilla: Math.floor(x * 3 + z) }]);
}
piezas.push(['roca', { en: [-8.2, 0, -3.2], tam: 1.0, musgo: true, semilla: 5 }]);
piezas.push(['roca', { en: [10.6, 0, -16.4], tam: 1.5, musgo: true, semilla: 6 }]);
piezas.push(['roca', { en: [-6.4, 0, -2.2], tam: 0.5, semilla: 7 }]);
piezas.push(['seta', { en: [-2.6, 0, -3.4], tam: 0.35 }]);
piezas.push(['seta', { en: [-2.2, 0, -3.1], tam: 0.25 }]);
piezas.push(['tronco', { en: [-9.5, 0, -8.5], largo: 2.6, gira: 25 }]);
// valla de estacas al fondo derecho
piezas.push(['valla', { en: [9.5, 0, -2.5], largo: 4, alto: 1.1, tipo: 'estacas' }]);
piezas.push(['valla', { en: [13.5, 0, -2.5], largo: 4, alto: 1.1, tipo: 'estacas' }]);
// banderines de fiesta entre dos árboles (rompen el cielo y dan color)
piezas.push(['banderines', { en: [-12.5, 4.6, -6.5], largo: 9, caida: 1.0, gira: -25 }]);

export default {
  luz: 'dia',
  cielo: { nubes: 24 },
  suelo: { textura: { tipo: 'hierba', color: '#45bc2a' } },
  fondos: [
    { tipo: 'montanas', distancia: 620, alto: 330, base: -20, color: '#7a4fd0', color2: '#a06ae6', bruma: 0, semilla: 4 },
    { tipo: 'montanas', distancia: 470, alto: 170, base: -10, color: '#2f8fc8', color2: '#4fb0d8', bruma: 0, semilla: 9 },
    { tipo: 'colinas', distancia: 330, alto: 60, base: -4, color: '#2f9f50', color2: '#7bd13a', semilla: 3 },
  ],
  marcas: {
    centro: [0, 0, -6],
    colina: [C.x, 0, C.z],
    sol: [C.x, C.H, C.z],
    columpio: COLUMPIO,
    asiento: [COLUMPIO[0], 0.57, COLUMPIO[2]],
  },
  piezas,
  multitudes: {},
  banco: {
    centro: [2, 3, -10],
    amplitud: 18,
    figurantes: [[COLUMPIO[0], 0.57, COLUMPIO[2]], [C.x, C.H, C.z]],
    camaras: [
      // p15: plano general que se acerca al sol sobre la colina
      { pos: [-0.5, 2.2, 3], mira: [0, 6.5, -20], focal: 28 },
      // p16: medio lateral del columpio (la niña, 1,2 m, sentada en el asiento)
      { pos: [7.4, 1.2, -5.0], mira: [4.8, 1.4, -8], focal: 40 },
      // p17: contrapicado, el columpio arriba del todo
      { pos: [5.7, 0.3, -4.7], mira: [5.4, 2.3, -8], focal: 22 },
      // p18: plano general fijo de la colina con el cielo
      { pos: [0, 2.0, 6], mira: [0, 8.5, -20], focal: 24 },
    ],
  },
};
