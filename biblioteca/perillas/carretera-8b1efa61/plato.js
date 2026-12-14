// carretera — una carretera de montaña de noche (Sierra de Puebla, México, 2026)
// Carretera que viene en curva desde el fondo hacia la cámara entre montañas y pinos; el coche (id `coche`) sube desde
// `coche_ini` hasta `coche_fin` con alFotograma (posición [x, 0, z]; ya mira a +Z con los faros encendidos).

import '../piezas/carretera-coche.js';
import '../piezas/carretera-baliza.js';

// Trazado: recto de z=16 a z=-34 (centro x=0) y luego curva a la derecha en tramos de 12 m.
const TRAMOS = [{ x: 0, z: -9, a: 0, largo: 52 }];
{
  let x = 0, z = -35, a = 0;
  for (let i = 0; i < 9; i++) {
    a += 9;
    const r = (a * Math.PI) / 180, L = 12;
    x += Math.sin(r) * L / 2; z -= Math.cos(r) * L / 2;
    TRAMOS.push({ x, z, a, largo: L + 2.2 });
    x += Math.sin(r) * L / 2; z -= Math.cos(r) * L / 2;
  }
}
const libre = [];
for (let z = 18; z > -36; z -= 6) libre.push([0, z, 5.6]);
for (const t of TRAMOS.slice(1)) libre.push([t.x, t.z, 6.2]);
// el sitio del peatón
libre.push([2.5, 3, 1.6]);

const carretera = TRAMOS.map((t, i) => ['carretera', {
  en: [t.x, i * 0.004, t.z], gira: 90 - t.a, largo: t.largo, ancho: 5.4, aceras: false, color: '#3a3e7e', raya: '#ffd23a',
}]);

export default {
  luz: { base: 'noche', niebla: { cerca: 30, lejos: 190 }, grado: { vineta: 0.34, exposicion: 0.92, saturacion: 1.25 } },
  cielo: { nubes: 4 },
  suelo: { textura: { tipo: 'hierba', color: '#1f5a4a' }, y: 0 },
  fondos: [
    { tipo: 'montanas', distancia: 520, alto: 170, base: -10, color: '#2b3a9c', color2: '#4a3aa8', bruma: 0.3 },
    { tipo: 'montanas', distancia: 330, alto: 90, base: -6, color: '#1d2f80', color2: '#3b2f8e', semilla: 4 },
  ],
  marcas: {
    peaton: [2.5, 0, 3],
    coche_ini: [-1, 0, -30],
    coche_fin: [-1, 0, 2],
    curva: [3, 0, -52],
    senal: [-3.9, 0, -9],
  },
  piezas: [
    ...carretera,
    // el sitio del peatón: un arcén de tierra
    ['roca', { en: [4.6, 0, 3.4], tam: 0.8, semilla: 3, color: '#7a72b8' }],
    // balizas de arcén a ambos lados, hacia el fondo (líneas que llevan el ojo al coche)
    ['carretera_baliza', { fila: { desde: [-3.1, 0, 12], hasta: [-3.1, 0, -34], n: 9 } }],
    ['carretera_baliza', { fila: { desde: [3.9, 0, 11], hasta: [3.9, 0, -34], n: 9 } }],
    // primer término
    ['roca', { en: [-4.4, 0, 8.4], tam: 1.1, semilla: 5, color: '#6a64a8' }],
    ['roca', { en: [-5.4, 0, 7.6], tam: 0.7, semilla: 8, color: '#7a72b8' }],
    ['arbusto', { en: [-4.6, 0, 6.6], escala: 1.5, color: '#2f8f5a' }],
    ['arbusto', { en: [5.2, 0, 8.2], escala: 1.6, color: '#2f8f5a', semilla: 3 }],
    ['hierba', { en: [4.6, 0, 6.2], escala: 1.8, color: '#3fae6a' }],
    ['tronco', { en: [-6.2, 0, 3.6], gira: 70, color: '#6a4a52' }],
    // señal de curva y farola lejana
    ['senal', { en: [-3.9, 0, -9], tipo: 'aviso', id: 'senal', alto: 2.8, tam: 0.95 }],
    ['farola', { en: [-4.2, 0, -23], id: 'farola', alto: 5, fuerza: 3.4, alcance: 22, brazo: 1.6, colorLuz: '#ffc46a' }],
    ['farola', { en: [6.8, 0, -62], gira: 180, alto: 5, luz: false }],
    // valla de obra de madera en la curva (reflejos lejanos)
    ['valla', { en: [3.4, 0, -29], largo: 4, alto: 0.9, tipo: 'madera' }],
    ['valla', { en: [-0.5, 0, -50], gira: 20, largo: 4, alto: 0.9, tipo: 'madera' }],
    // coche lejano con faros
    ['carretera_coche', { en: [-1, 0, -30], color: '#e8452c', id: 'coche' }],
    // montañas de fondo medio
    ['montana', { en: [-60, 0, -120], radio: 52, alto: 58, color: '#2a3aa6', nieve: '#7f8cff', semilla: 2 }],
    ['montana', { en: [55, 0, -135], radio: 60, alto: 70, color: '#3a2d98', nieve: '#8a7cf0', semilla: 5 }],
    ['montana', { en: [0, 0, -190], radio: 80, alto: 88, color: '#1f2f90', nieve: '#7f8cff', semilla: 7 }],
    ['montana', { en: [-110, 0, -90], radio: 44, alto: 46, color: '#2d4aa8', nieve: '#7f8cff', semilla: 9 }],
    ['montana', { en: [115, 0, -100], radio: 46, alto: 50, color: '#35309c', nieve: '#8a7cf0', semilla: 11 }],
    // laderas oscuras a los lados
    ['colina', { en: [-20, 0, -28], radio: 15, alto: 6, color: '#1b4a58' }],
    ['colina', { en: [20, 0, -34], radio: 17, alto: 8, color: '#1d4056' }],
    ['colina', { en: [-26, 0, 6], radio: 12, alto: 3.5, color: '#1d5050' }],
    ['colina', { en: [24, 0, 10], radio: 11, alto: 3, color: '#1d4a58' }],
    // pinos: lo grande al fondo, mediano a los lados, y dos en primer término
    ['arbol', { tipo: 'pino', dispersa: { n: 40, zona: [-46, -80, -6, 6], semilla: 3, libre, separa: 3.2, escala: [1.1, 1.9] }, alto: 7, color: '#1c6f56', tronco: '#4a2f3c' }],
    ['arbol', { tipo: 'pino', dispersa: { n: 40, zona: [6, -80, 46, 6], semilla: 8, libre, separa: 3.2, escala: [1.1, 1.9] }, alto: 7, color: '#216a60', tronco: '#4a2f3c' }],
    ['arbol', { tipo: 'pino', dispersa: { n: 30, zona: [-60, -100, 60, -48], semilla: 12, libre, separa: 4, escala: [1.4, 2.4] }, alto: 8, color: '#17604f', tronco: '#3a2a40' }],
    ['arbol', { tipo: 'pino', en: [-7, 0, 6], alto: 9, color: '#1f7a5a', semilla: 2 }],
    ['arbol', { tipo: 'pino', en: [8.5, 0, 0.5], alto: 8, color: '#1f7a5a', semilla: 4 }],
    ['arbusto', { dispersa: { n: 16, zona: [-10, -34, 11, 12], semilla: 6, libre, separa: 2, escala: [0.8, 1.3] }, color: '#2f8f5a' }],
    ['roca', { dispersa: { n: 10, zona: [-14, -40, 14, 12], semilla: 9, libre, separa: 3, escala: [0.6, 1.6] }, color: '#6a64a8' }],
    ['hierba', { dispersa: { n: 22, zona: [-9, -30, 10, 12], semilla: 15, libre, separa: 1.5, escala: [1, 1.8] }, color: '#3fae6a' }],
  ],
  multitudes: {},
  banco: {
    centro: [0, 1.5, -12], amplitud: 30,
    figurantes: [[2.5, 0, 3], [-6, 0, 6]],
    camaras: [
      { pos: [0.6, 0.8, 10], mira: [-0.6, 3.8, -26], focal: 28 },
      { a: [2.5, 0, 3], plano: 'medio', lado: -25, altura: 4, focal: 40 },
      { pos: [0.6, 1.0, 10], mira: [-0.9, 1.0, -14], focal: 40 },
    ],
  },
};
