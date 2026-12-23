// Aparador de comedor (1,8 × 0,5 m, 0,9 de alto): cuerpo de caoba con puertas talladas, tapa de mármol, campana de plata
// con langosta y dos botellas con cubo de hielo encima. Frente a +Z, espalda en z = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('restaurante_aparador', { mundo: 'comun', desc: 'Aparador de caoba con tapa de mármol, campana de plata, botellas y cubo de hielo.', op: { ancho: 1.8, color: '#7a3a22', oro: '#e3a92a' } }, (o) => {
  const p = new Pieza('restaurante_aparador');
  const W = o.ancho, D = 0.5, H = 0.9;
  p.caja({ tam: [W, H - 0.05, D], en: [0, 0.0, D / 2], color: o.color });
  p.caja({ tam: [W + 0.1, 0.05, D + 0.08], en: [0, H - 0.05, D / 2], color: '#f1ece0' });
  for (const s of [-1, 0, 1]) {
    const cx = s * (W / 3.1);
    p.caja({ tam: [W / 3.4, H - 0.2, 0.02], en: [cx, 0.08, D + 0.005], color: '#9a4e2c' });
    p.caja({ tam: [W / 3.4 - 0.16, H - 0.36, 0.02], en: [cx, 0.16, D + 0.02], color: o.color });
    p.esfera({ radio: 0.025, en: [cx + 0.1, 0.45, D + 0.045], color: o.oro, lados: 8 });
  }
  p.caja({ tam: [W + 0.08, 0.06, D + 0.04], en: [0, 0, D / 2], color: '#4d2514' });
  // campana de plata
  const cx = -W * 0.28;
  p.cilindro({ radio: 0.2, alto: 0.015, lados: 16, en: [cx, H, D / 2], color: '#dfe3ee' });
  p.esfera({ radio: 0.18, media: true, en: [cx, H + 0.015, D / 2], color: '#e9ecf5', lados: 16 });
  p.esfera({ radio: 0.03, en: [cx, H + 0.2, D / 2], color: '#e9ecf5', lados: 8 });
  // cubo de hielo con botellas
  const bx = W * 0.25;
  p.cilindro({ radio: 0.14, radio2: 0.17, alto: 0.24, lados: 14, en: [bx, H, D / 2], color: '#c9ccd8' });
  p.cilindro({ radio: 0.145, alto: 0.03, lados: 14, en: [bx, H + 0.22, D / 2], color: '#e9f6ff', tinta: false });
  for (const [dx, c, g] of [[-0.05, '#1f6b3a', -10], [0.05, '#2f8f4a', 8]]) {
    p.cilindro({ radio: 0.04, alto: 0.3, lados: 8, en: [bx + dx, H + 0.2, D / 2], gira: [0, 0, g], color: c });
    p.cilindro({ radio: 0.018, alto: 0.12, lados: 8, en: [bx + dx - Math.sin(g * 0.0175) * 0.3, H + 0.49, D / 2], gira: [0, 0, g], color: c });
    p.cilindro({ radio: 0.02, alto: 0.025, lados: 8, en: [bx + dx - Math.sin(g * 0.0175) * 0.4, H + 0.6, D / 2], color: o.oro });
  }
  // copas
  for (const dx of [-0.1, 0.0, 0.1]) { p.cilindro({ radio: 0.015, alto: 0.12, lados: 6, en: [W * 0.02 + dx, H + 0.02, D / 2 + 0.05], color: '#d6ecff', emite: '#cfeaff', fuerza: 0.6, tinta: false }); p.cilindro({ radio: 0.045, radio2: 0.03, alto: 0.09, lados: 10, en: [W * 0.02 + dx, H + 0.13, D / 2 + 0.05], color: '#d6ecff', emite: '#cfeaff', fuerza: 0.6, tinta: false }); }
  return p.fin();
});
