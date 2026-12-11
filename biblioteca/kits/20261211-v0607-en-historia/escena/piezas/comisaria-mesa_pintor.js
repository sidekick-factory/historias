// comisaria_mesa_pintor — mesita de celda con la paleta, tarros de colores con pinceles y tubos de óleo (0,95 × 0,5 m, alto 0,8).
// El frente mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('comisaria_mesa_pintor', { mundo: 'comun', desc: 'Mesita con paleta, tarros de colores, pinceles y tubos de óleo. Mira a +Z.', op: { color: '#b2713a' } }, (o) => {
  const p = new Pieza('comisaria_mesa_pintor');
  const H = 0.8;
  p.caja({ tam: [0.95, 0.05, 0.5], en: [0, H - 0.05, 0], color: o.color });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, H - 0.05, 0.05], en: [sx * 0.42, 0, sz * 0.2], color: '#7a4a24' });
  p.caja({ tam: [0.85, 0.05, 0.04], en: [0, 0.25, 0.2], color: '#7a4a24', funde: true });
  // paleta
  p.cilindro({ radio: 0.17, alto: 0.015, lados: 16, en: [-0.25, H, 0.02], color: '#d9a15e' });
  const dabs = ['#e23b3b', '#2f6fe0', '#f2c230', '#3fbf5a', '#f6f1df', '#8e3fbf'];
  dabs.forEach((c, i) => { const a = i * 1.0 + 0.4; p.esfera({ radio: 0.032, achata: 0.5, en: [-0.25 + Math.cos(a) * 0.1, H + 0.02, 0.02 + Math.sin(a) * 0.09], color: c, lados: 8 }); });
  // tarros con pinceles
  const tarros = [[0.05, '#2f9fd8', 0.15], [0.2, '#e8553a', 0.18], [0.35, '#6fbf4a', 0.13]];
  tarros.forEach(([x, c, al], i) => {
    p.cilindro({ radio: 0.055, alto: al, lados: 10, en: [x, H, -0.05], color: c });
    for (let k = 0; k < 3; k++) p.cilindro({ radio: 0.008, alto: 0.3, lados: 5, en: [x - 0.02 + k * 0.02, H + al - 0.02, -0.05 + (k - 1) * 0.015], gira: [(k - 1) * 8, 0, (i - 1) * 6 + (k - 1) * 7], color: '#5a3a1e', funde: true });
  });
  // tubos de óleo tumbados
  ['#d62f2f', '#2a57c9', '#f6f1df'].forEach((c, i) => p.cilindro({ radio: 0.016, alto: 0.11, lados: 6, en: [0.0 + i * 0.05, H + 0.016, 0.17], gira: [0, 0, 90], color: c }));
  return p.fin();
});
