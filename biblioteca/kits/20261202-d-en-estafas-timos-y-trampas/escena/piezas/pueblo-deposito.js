// Depósito de agua de estación del Oeste: tonel de duelas sobre una torre de cuatro patas arriostradas, con tejadillo
// cónico y el caño basculante hacia +X. Alto total ~9 m.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('pueblo-deposito', {
  mundo: 'comun',
  desc: 'Depósito de agua de estación (torre de madera de 5 m y tonel de 3,4 m de diámetro). ~9 m.',
  op: { color: '#b0703e', tejado: '#8a3b2a', aros: '#3a3646' },
}, (o) => {
  const p = new Pieza('pueblo-deposito');
  const h = 5, r = 1.7, a = 1.3;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.22, h, 0.22], en: [sx * a, 0, sz * a], color: '#7a4f33' });
  for (const y of [1.6, 3.4]) for (const s of [-1, 1]) {
    p.caja({ tam: [2 * a + 0.2, 0.12, 0.08], en: [0, y, s * a], color: '#8a5a3a' });
    p.caja({ tam: [0.08, 0.12, 2 * a + 0.2], en: [s * a, y, 0], color: '#8a5a3a' });
  }
  for (const s of [-1, 1]) p.caja({ tam: [0.08, 3.6, 0.08], centro: true, en: [0, 2.5, s * (a + 0.02)], gira: [0, 0, 52], color: '#8a5a3a' });
  p.caja({ tam: [2 * a + 0.6, 0.18, 2 * a + 0.6], en: [0, h, 0], color: '#7a4f33' });
  p.cilindro({ radio: r, alto: 3.2, lados: 22, en: [0, h + 0.18, 0], textura: tex.tablones({ color: o.color, tablas: 6, metros: 1.4 }) });
  for (const y of [0.4, 1.5, 2.7]) p.cilindro({ radio: r + 0.03, alto: 0.1, lados: 22, en: [0, h + 0.18 + y, 0], color: o.aros, funde: true });
  p.cilindro({ radio: r + 0.35, radio2: 0.1, alto: 1.3, lados: 22, en: [0, h + 3.38, 0], color: o.tejado });
  p.tubo({ puntos: [[r - 0.1, h + 0.6, 0], [r + 1.0, h + 0.2, 0], [r + 1.6, h - 0.6, 0]], radio: 0.14, lados: 8, curva: false, color: o.aros });
  return p.fin();
});
