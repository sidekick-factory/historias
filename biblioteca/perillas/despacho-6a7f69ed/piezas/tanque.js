// Pieza compartida: tanque de dibujos (4,2 m, morro hacia +X). La usan despacho (maqueta), grecia y el remate.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('tanque', { mundo: 'comun', desc: 'Tanque de dibujos de 4,2 m, morro a +X: orugas, casco, torreta y cañón. partes.torreta, partes.oruga_i/oruga_d.', op: { color: '#6f7a58', color2: '#4d5540', escala: 1 } }, (o) => {
  const p = new Pieza('tanque');
  for (const s of [-1, 1]) {
    p.caja({ tam: [4.0, 0.75, 0.55], en: [0, 0.42, s * 0.95], color: '#3b3a40' });
    for (let i = 0; i < 5; i++) p.cilindro({ radio: 0.28, alto: 0.12, gira: [90, 0, 0], centro: true, en: [-1.5 + i * 0.75, 0.42, s * 1.24], color: '#8a8a94', lados: 12 });
    p.caja({ tam: [4.2, 0.14, 0.62], en: [0, 0.82, s * 0.95], color: o.color2 });
  }
  p.caja({ tam: [3.4, 0.55, 1.5], en: [0, 0.62, 0], color: o.color });
  p.caja({ tam: [0.9, 0.35, 1.5], en: [1.9, 0.62, 0], color: o.color });
  const t = p.parte('torreta', { en: [-0.1, 1.17, 0] });
  t.cilindro({ radio: 0.78, alto: 0.5, lados: 14, color: o.color });
  t.cilindro({ radio: 0.09, alto: 2.0, gira: [0, 0, 90], centro: true, en: [1.5, 0.28, 0], color: o.color2, lados: 10 });
  t.cilindro({ radio: 0.16, alto: 0.4, gira: [0, 0, 90], centro: true, en: [0.78, 0.28, 0], color: o.color2, lados: 10 });
  t.cilindro({ radio: 0.2, alto: 0.12, en: [-0.25, 0.5, 0.2], color: '#2f3236', lados: 10 });
  p.caja({ tam: [0.1, 0.25, 0.5], en: [0.1, 0.9, 0.5], color: '#e8d8a0', sombra: false });
  return p.fin();
});
