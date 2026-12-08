// Inodoro con cisterna y rollo de papel. La cisterna contra la pared (z = 0); la taza mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bano_vater', { mundo: 'comun', desc: 'Inodoro blanco con cisterna (0,8 m) y tapa; la cisterna contra la pared en z = 0, la taza hacia +Z. `papel` pone el rollo en su soporte a la derecha.',
  op: { color: '#f6f8fc', tapa: '#f6f8fc', papel: true } }, (o) => {
  const p = new Pieza('bano_vater');
  const C = o.color;
  p.cilindro({ radio: 0.13, radio2: 0.16, alto: 0.3, lados: 16, en: [0, 0, 0.36], escala: [1, 1, 1.25], color: C });
  p.cilindro({ radio: 0.2, radio2: 0.21, alto: 0.12, lados: 20, en: [0, 0.3, 0.38], escala: [1, 1, 1.3], color: C, funde: true });
  p.cilindro({ radio: 0.205, alto: 0.03, lados: 20, en: [0, 0.42, 0.38], escala: [1, 1, 1.3], color: o.tapa });
  p.caja({ tam: [0.44, 0.42, 0.18], en: [0, 0.38, 0.1], color: C });
  p.caja({ tam: [0.47, 0.04, 0.2], en: [0, 0.8, 0.1], color: C, funde: true });
  p.caja({ tam: [0.08, 0.02, 0.04], en: [0.12, 0.84, 0.13], color: '#dfe7f0' });
  if (o.papel) {
    p.caja({ tam: [0.03, 0.03, 0.1], en: [0.42, 0.66, 0.05], color: '#dfe7f0' });
    p.cilindro({ radio: 0.06, alto: 0.11, lados: 14, en: [0.37, 0.67, 0.1], gira: [0, 0, -90], color: '#ffffff' });
  }
  return p.fin();
});
