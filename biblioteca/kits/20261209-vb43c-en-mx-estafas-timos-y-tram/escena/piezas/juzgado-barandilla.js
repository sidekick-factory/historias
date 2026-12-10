// Plató «juzgado»: barandilla de roble con balaústres torneados (a lo largo de X, `largo` m, centrada). Separa la sala
// de la galería del público.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado-barandilla', {
  mundo: 'comun',
  desc: 'Barandilla de roble con pasamanos, balaústres torneados y postes con bola dorada.',
  op: { largo: 5, alto: 1.0, color: '#8a5228', paso: 0.2 },
}, (o) => {
  const p = new Pieza('juzgado-barandilla');
  const L = o.largo, A = o.alto;
  p.caja({ tam: [L, 0.1, 0.16], en: [0, 0.01, 0], color: '#5e3518' });
  p.caja({ tam: [L, 0.08, 0.16], en: [0, A - 0.08, 0], color: o.color });
  const n = Math.max(2, Math.round(L / o.paso));
  for (let i = 1; i < n; i++) {
    const x = -L / 2 + (i * L) / n;
    p.torno({ perfil: [[0.04, 0], [0.04, 0.1], [0.06, 0.25], [0.03, 0.45], [0.05, 0.6], [0.03, A - 0.25], [0.035, A - 0.19]], en: [x, 0.1, 0], color: '#b07a44', lados: 8 });
  }
  for (const sx of [-1, 1]) {
    p.caja({ tam: [0.16, A + 0.1, 0.2], en: [sx * (L / 2 - 0.08), 0.01, 0], color: '#5e3518' });
    p.esfera({ radio: 0.09, en: [sx * (L / 2 - 0.08), A + 0.2, 0], color: '#e0b23a' });
  }
  return p.fin();
});
