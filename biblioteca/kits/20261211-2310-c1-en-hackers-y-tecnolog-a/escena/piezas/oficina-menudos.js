// Menudencias de despacho de 1994: taza de café y disquetes de 3,5 pulgadas.
import { Pieza, registrar } from '../motor/src/motor.js';
registrar('oficina_taza', { mundo: 'actual', desc: 'Taza de café (0,1 m) con el asa a +X.', op: { color: '#f2b11f' } }, (o) => {
  const p = new Pieza('oficina_taza');
  p.cilindro({ radio: 0.04, alto: 0.095, lados: 14, color: o.color });
  p.cilindro({ radio: 0.034, alto: 0.004, lados: 14, en: [0, 0.092, 0], color: '#4a2a14', funde: true });
  p.caja({ tam: [0.03, 0.05, 0.012], en: [0.05, 0.025, 0], color: o.color });
  return p.fin();
});
registrar('oficina_disquetes', { mundo: 'actual', desc: 'Montón de disquetes de colores (0,09 m cada uno), n piezas torcidas.', op: { n: 4 } }, (o) => {
  const p = new Pieza('oficina_disquetes');
  const cols = ['#2468d8', '#e23b3b', '#2a2a33', '#f0b020', '#2aa84a'];
  for (let i = 0; i < o.n; i++) {
    p.caja({ tam: [0.092, 0.006, 0.092], en: [((i * 7) % 5 - 2) * 0.004, 0.006 * i, ((i * 3) % 4 - 1.5) * 0.004], gira: [0, i * 23 - 30, 0], color: cols[i % cols.length], funde: i > 0 });
    p.caja({ tam: [0.05, 0.002, 0.02], en: [0, 0.006 * i + 0.006, -0.03], gira: [0, i * 23 - 30, 0], color: '#c9ced8', funde: true });
  }
  return p.fin();
});
