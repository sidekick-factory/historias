// Pieza de plató «morgue»: carrito de instrumental de acero con bandeja, escalpelos, pinzas, cuenco y frascos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('morgue_carrito', { mundo: 'comun', desc: 'Carrito de instrumental (0,95×0,6 m, 0,95 de alto, a lo largo de X) con dos bandejas, instrumentos grandes, cuenco y frascos.', op: { color: '#d3dde6' } }, (o) => {
  const p = new Pieza('morgue_carrito');
  const A = '#8d9bab';
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    p.cilindro({ radio: 0.022, alto: 0.78, lados: 6, en: [sx * 0.43, 0.12, sz * 0.25], color: '#aab6c3' });
    p.cilindro({ radio: 0.06, alto: 0.05, lados: 10, en: [sx * 0.43, 0.04, sz * 0.25], color: '#2d323c' });
    p.cilindro({ radio: 0.025, alto: 0.04, lados: 6, en: [sx * 0.43, 0.0, sz * 0.25], color: '#2d323c' });
  }
  // bandejas
  p.caja({ tam: [0.95, 0.03, 0.6], en: [0, 0.3, 0], color: o.color });
  p.caja({ tam: [0.95, 0.04, 0.6], en: [0, 0.88, 0], color: o.color });
  p.caja({ tam: [0.95, 0.05, 0.025], en: [0, 0.9, 0.29], color: A, funde: true });
  p.caja({ tam: [0.95, 0.05, 0.025], en: [0, 0.9, -0.29], color: A, funde: true });
  // asa
  p.caja({ tam: [0.04, 0.2, 0.04], en: [-0.5, 0.9, 0.0], color: '#aab6c3' });
  p.cilindro({ radio: 0.02, alto: 0.6, lados: 6, gira: [90, 0, 0], centro: true, en: [-0.5, 1.12, 0], color: '#aab6c3' });
  // paño verde y instrumentos grandes
  p.caja({ tam: [0.7, 0.012, 0.42], en: [0.05, 0.92, 0.02], color: '#2fa07f', sombra: false });
  for (let i = 0; i < 4; i++) {
    p.caja({ tam: [0.34 - i * 0.03, 0.014, 0.025], en: [-0.18 + i * 0.01, 0.935, -0.12 + i * 0.075], gira: [0, i * 7 - 10, 0], color: '#f2f5f8' });
    p.caja({ tam: [0.09, 0.02, 0.035], en: [0.0 + 0.13 + i * 0.0, 0.935, -0.12 + i * 0.075], gira: [0, i * 7 - 10, 0], color: '#2a2f38' });
  }
  p.caja({ tam: [0.05, 0.02, 0.3], en: [0.24, 0.935, 0.0], gira: [0, 30, 0], color: '#e1e8ee' });
  p.cilindro({ radio: 0.12, radio2: 0.09, alto: 0.05, lados: 14, en: [0.27, 0.92, -0.12], color: '#eef3f7' });
  p.cilindro({ radio: 0.1, alto: 0.004, lados: 14, en: [0.27, 0.968, -0.12], color: '#7a1f2c', sombra: false });
  // frascos en la bandeja baja
  p.cilindro({ radio: 0.07, alto: 0.24, lados: 10, en: [-0.2, 0.33, 0.05], color: '#46b86a' });
  p.cilindro({ radio: 0.03, alto: 0.08, lados: 8, en: [-0.2, 0.57, 0.05], color: '#e8ddc2' });
  p.cilindro({ radio: 0.055, alto: 0.2, lados: 10, en: [0.0, 0.33, -0.1], color: '#e8a53a' });
  p.cilindro({ radio: 0.09, alto: 0.12, lados: 12, en: [0.28, 0.33, 0.1], color: '#c5d0da' });
  return p.fin();
});
