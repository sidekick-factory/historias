// Mampara de cubículo de oficina (tela de color con marco y notas pegadas). Mira a +Z; apoyada en y = 0.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('oficina_mampara', {
  mundo: 'comun',
  desc: 'Mampara baja de cubículo con tela de color, remate metálico y notas adhesivas por delante (+Z).',
  op: { largo: 2.4, alto: 1.15, color: '#1f4aa8', notas: true },
}, (o) => {
  const p = new Pieza('oficina_mampara');
  const { largo: L, alto: H } = o;
  p.caja({ tam: [L, H - 0.1, 0.07], en: [0, 0.1, 0], textura: tex.tela({ color: o.color }) });
  p.caja({ tam: [L + 0.04, 0.05, 0.1], en: [0, H - 0.05, 0], color: '#3a3d4a' });
  for (const s of [-1, 1]) p.caja({ tam: [0.05, 0.1, 0.4], en: [s * (L / 2 - 0.1), 0, 0], color: '#3a3d4a' });
  if (o.notas) {
    const cols = ['#ffe45c', '#ff8fb1', '#8ff0c0', '#ffb04a', '#fffdf2'];
    const n = Math.max(3, Math.round(L * 2));
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + 0.25 + (i / (n - 1)) * (L - 0.5);
      const y = 0.45 + ((i * 37) % 5) * 0.11;
      p.caja({ tam: [0.14, 0.14, 0.01], en: [x, y, 0.04], gira: [0, 0, ((i * 53) % 17) - 8], color: cols[i % cols.length], funde: true });
    }
  }
  return p.fin();
});
