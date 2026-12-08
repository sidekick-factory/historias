// Plató cocina: cocina de gas esmaltada de los sesenta con horno, mandos y una olla.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-fogon', { mundo: 'cocina', desc: 'Cocina de gas esmaltada de los sesenta (0,76 × 0,64 m; encimera a 0,92) con cuatro fuegos, respaldo con reloj, horno con ventanilla y tirador, mandos rojos y una olla. Frente a +Z.', op: { color: '#fbf7ee', olla: '#e23b3b' } }, (o) => {
  const p = new Pieza('cocina-fogon');
  const W = 0.76, F = 0.64, A = 0.92;
  p.caja({ tam: [W - 0.04, 0.08, F - 0.08], en: [0, 0, -0.04], color: '#2a3140' });
  p.caja({ tam: [W, A - 0.08, F], en: [0, 0.08, 0], color: o.color });
  p.caja({ tam: [W, 0.3, 0.06], en: [0, A, -F / 2 + 0.03], color: o.color });                               // respaldo
  p.cilindro({ radio: 0.07, alto: 0.02, lados: 18, en: [0, A + 0.15, -F / 2 + 0.06], gira: [90, 0, 0], color: '#fff6dc' });
  p.caja({ tam: [W - 0.12, 0.42, 0.02], en: [0, 0.2, F / 2], color: '#e9e2d0' });                           // puerta del horno
  p.caja({ tam: [W - 0.3, 0.16, 0.01], en: [0, 0.34, F / 2 + 0.012], color: '#2b2f45', tinta: false });     // ventanilla
  p.cilindro({ radio: 0.015, alto: W - 0.2, lados: 8, en: [-(W - 0.2) / 2, 0.66, F / 2 + 0.05], gira: [0, 0, -90], color: '#d8dde6' });
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.03, alto: 0.03, lados: 10, en: [-0.27 + i * 0.18, 0.78, F / 2], gira: [90, 0, 0], color: '#d23a2a' });
  for (const [x, z] of [[-0.19, -0.13], [0.19, -0.13], [-0.19, 0.14], [0.19, 0.14]]) {
    p.cilindro({ radio: 0.11, alto: 0.012, lados: 14, en: [x, A, z], color: '#2b2f3c' });
    p.cilindro({ radio: 0.05, alto: 0.018, lados: 10, en: [x, A, z], color: '#4a4f60', funde: true });
  }
  // olla
  p.cilindro({ radio: 0.13, alto: 0.15, lados: 18, en: [-0.19, A + 0.012, -0.13], color: o.olla });
  p.cilindro({ radio: 0.135, alto: 0.02, lados: 18, en: [-0.19, A + 0.16, -0.13], color: '#f2efe6' });
  p.esfera({ radio: 0.025, lados: 8, en: [-0.19, A + 0.19, -0.13], color: '#2b2f3c' });
  for (const s of [-1, 1]) p.caja({ tam: [0.06, 0.02, 0.03], en: [-0.19 + s * 0.16, A + 0.12, -0.13], color: '#2b2f3c' });
  return p.fin();
});
