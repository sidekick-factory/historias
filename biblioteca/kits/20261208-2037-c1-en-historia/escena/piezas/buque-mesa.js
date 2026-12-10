// Mesa de acero de sala de radio (2 × 0,8 m, tablero a 0,8 m) con cajonera, papeles, libreta, lápiz y tintero encima. Mira a +Z.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('buque_mesa', { mundo: 'comun', desc: 'Mesa de acero 2×0,8 m (alto 0,8) con cajonera a la derecha, papeles sueltos, libreta, lápiz y tintero. Mira a +Z.', op: { largo: 2.0, fondo: 0.8, color: '#7f90ab' } }, (o) => {
  const p = new Pieza('buque_mesa');
  const L = o.largo, F = o.fondo, T = 0.8;
  p.caja({ tam: [L, 0.05, F], en: [0, T - 0.05, 0], textura: tex.chapa({ color: o.color, metros: 1 }) });
  p.caja({ tam: [L + 0.02, 0.025, F + 0.02], en: [0, T - 0.075, 0], color: '#47536a' });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.06, T - 0.075, 0.06], en: [sx * (L / 2 - 0.05), 0, sz * (F / 2 - 0.05)], color: '#47536a' });
  p.caja({ tam: [L - 0.1, 0.03, 0.04], en: [0, 0.22, -F / 2 + 0.05], color: '#47536a' });
  p.caja({ tam: [0.45, T - 0.1, F - 0.08], en: [-L / 2 + 0.3, 0, 0], color: '#59667f' });
  for (const y of [0.1, 0.33, 0.56]) {
    p.caja({ tam: [0.4, 0.2, 0.02], en: [-L / 2 + 0.3, y, F / 2 - 0.03], color: '#6d7c97' });
    p.caja({ tam: [0.12, 0.025, 0.03], en: [-L / 2 + 0.3, y + 0.1, F / 2 - 0.01], color: '#d9b45a' });
  }
  const y0 = T;   // tablero
  // papeles
  const hojas = [[0.15, 0.12, 12], [0.4, 0.2, -20], [0.0, 0.2, 38], [0.7, 0.2, 5], [0.55, 0.05, -34]];
  hojas.forEach(([x, z, g], i) => p.caja({ tam: [0.21, 0.004 + i * 0.0012, 0.3], en: [x + 0.1, y0 + 0.001, z], gira: g, color: i % 2 ? '#f5efd6' : '#fff8e1', sombra: false }));
  p.caja({ tam: [0.16, 0.05, 0.22], en: [0.95, y0, 0.05], gira: -10, color: '#f2ead0' });          // taco de partes
  p.caja({ tam: [0.2, 0.025, 0.28], en: [-0.55, y0 + 0.012, 0.2], gira: 24, color: '#c8352f' });   // libro de códigos rojo
  p.caja({ tam: [0.17, 0.018, 0.24], en: [-0.53, y0 + 0.037, 0.2], gira: 31, color: '#26457a' });
  p.cilindro({ radio: 0.007, alto: 0.17, en: [0.4, y0 + 0.01, 0.28], gira: [0, 0, 90], lados: 6, color: '#e8c030' });
  p.cilindro({ radio: 0.035, alto: 0.07, en: [0.8, y0, 0.25], lados: 10, color: '#20242e' });
  p.cilindro({ radio: 0.012, alto: 0.1, en: [0.8, y0 + 0.07, 0.25], gira: [0, 0, -14], lados: 6, color: '#a33' });
  return p.fin();
});
