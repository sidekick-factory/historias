// Fila de asientos de plástico de sala de espera sobre una viga de acero.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('hospital_sillas_espera', {
  mundo: 'actual',
  desc: 'Banco de sala de espera de hospital: `n` asientos de plástico de colores sobre viga metálica (0,5 m cada uno; el asiento mira a +Z).',
  op: { n: 4, colores: ['#e23b3b', '#1fb5a5', '#2f7fd6', '#f6f3ea'] },
}, (o) => {
  const p = new Pieza('hospital_sillas_espera');
  const L = o.n * 0.52;
  p.caja({ tam: [L, 0.06, 0.07], en: [0, 0.25, -0.02], color: '#aeb9c7' });
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.06, 0.28, 0.06], en: [s * (L / 2 - 0.1), 0, -0.02], color: '#aeb9c7' });
    p.caja({ tam: [0.06, 0.04, 0.5], en: [s * (L / 2 - 0.1), 0, -0.02], color: '#8f9bab', funde: true });
  }
  for (let i = 0; i < o.n; i++) {
    const x = -L / 2 + 0.26 + i * 0.52, c = o.colores[i % o.colores.length];
    p.caja({ tam: [0.46, 0.06, 0.44], en: [x, 0.3, 0.1], color: c });
    p.caja({ tam: [0.46, 0.4, 0.05], en: [x, 0.36, -0.1], gira: [-8, 0, 0], color: c, funde: true });
  }
  for (let i = 0; i <= o.n; i++) p.caja({ tam: [0.03, 0.2, 0.05], en: [-L / 2 + i * 0.52, 0.36, 0.1], color: '#8f9bab' });
  return p.fin();
});
