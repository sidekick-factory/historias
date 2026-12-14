// Montón de leña seca en haces (para atar a los cuernos) y un rastrillo de lanzas apoyadas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('campamento_lena', { mundo: 'medieval', desc: 'Pila de haces de leña seca atados con cuerda (1,4 × 0,7 m, alto 0,6).', op: { haces: 6 } }, (o) => {
  const p = new Pieza('campamento_lena');
  const tonos = ['#7a4a24', '#8a5a33', '#6a4020', '#9a6a3a'];
  for (let i = 0; i < o.haces; i++) {
    const fila = i % 3, piso = Math.floor(i / 3);
    const x = (fila - 1) * 0.5 + piso * 0.12, y = 0.14 + piso * 0.24, z = (i % 2 ? 0.06 : -0.04);
    for (let k = 0; k < 5; k++) p.cilindro({ radio: 0.04, alto: 0.95, centro: true, en: [x, y + 0.04 * Math.sin(k * 2), z + (k - 2) * 0.035], gira: [0, 0, 90 + (k - 2) * 3], lados: 6, color: tonos[(i + k) % 4] });
    p.cilindro({ radio: 0.085, alto: 0.07, centro: true, en: [x, y, z], gira: [0, 0, 90], lados: 8, color: '#e8d6a0' });
  }
  return p.fin();
});

registrar('campamento_lanzas', { mundo: 'medieval', desc: 'Rastrillo de lanzas cartaginesas apoyadas en un trípode (2,4 m).', op: { n: 6, asta: '#9a6a3a', punta: '#e8e8f4' } }, (o) => {
  const p = new Pieza('campamento_lanzas');
  for (let i = 0; i < o.n; i++) {
    const a = (i / o.n) * Math.PI * 2;
    const dx = Math.sin(a) * 0.3, dz = Math.cos(a) * 0.3;
    p.tubo({ puntos: [[dx * 1.6, 0, dz * 1.6], [dx * 0.2, 2.3, dz * 0.2]], radio: 0.025, lados: 5, curva: false, color: o.asta });
    p.cilindro({ radio: 0.05, radio2: 0, alto: 0.3, en: [dx * 0.2, 2.3, dz * 0.2], lados: 5, color: o.punta, funde: true });
  }
  p.tubo({ puntos: [[-0.3, 1.3, -0.22], [0, 1.3, 0.3], [0.3, 1.3, -0.22], [-0.3, 1.3, -0.22]], radio: 0.015, lados: 4, curva: false, color: '#c9a060' });
  return p.fin();
});
