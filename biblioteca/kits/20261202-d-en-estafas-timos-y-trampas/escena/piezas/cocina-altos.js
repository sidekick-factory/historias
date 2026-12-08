// Muebles altos de cocina colgados de la pared (plató cocina): trasera en z = 0, base en y = 0 (súbelos con `en`).
// `vitrina` pone cristal en la puerta del medio con platos dentro.
//   ['cocina-altos', { en: [x, 1.55, zPared], ancho: 1.3 }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-altos', { mundo: 'comun', desc: 'Muebles altos de cocina (ancho × 0,7 m, 0,34 de fondo): trasera en z=0, base en y=0. Mira a +Z.', op: { ancho: 1.3, alto: 0.7, fondo: 0.34, color: '#7cc4ef', tirador: '#ffc93c', vitrina: true } }, (o) => {
  const p = new Pieza('cocina-altos');
  const W = o.ancho, H = o.alto, D = o.fondo;
  p.caja({ tam: [W, H, D], en: [0, 0, D / 2], color: o.color });
  p.caja({ tam: [W + 0.04, 0.04, D + 0.03], en: [0, H, D / 2 + 0.01], color: '#f3efe6' });
  const n = Math.max(1, Math.round(W / 0.45)), dw = W / n;
  for (let i = 0; i < n; i++) {
    const cx = -W / 2 + dw * (i + 0.5), vit = o.vitrina && i === Math.floor(n / 2);
    p.caja({ tam: [dw - 0.03, H - 0.04, 0.022], en: [cx, 0.02, D], color: o.color });
    if (vit) {
      p.caja({ tam: [dw - 0.13, H - 0.16, 0.006], en: [cx, 0.08, D + 0.012], color: '#2f4a66', funde: true, tinta: false });
      for (const y of [0.12, 0.38]) {
        p.caja({ tam: [dw - 0.14, 0.012, 0.01], en: [cx, y, D + 0.016], color: '#f3efe6', funde: true, tinta: false });
        for (let k = -1; k <= 1; k++) p.cilindro({ radio: 0.07, alto: 0.01, lados: 16, en: [cx + k * 0.1, y + 0.08, D + 0.02], gira: [90, 0, 0], centro: true, color: ['#ffffff', '#ffd23f', '#ff8a7a'][(k + 1 + (y > 0.2 ? 1 : 0)) % 3], tinta: false });
      }
      p.cristal({ tam: [dw - 0.13, H - 0.16], en: [cx, H / 2, D + 0.03], opacidad: 0.18 });
    } else p.caja({ tam: [dw - 0.15, H - 0.2, 0.01], en: [cx, 0.1, D + 0.015], color: '#a8dcfa', funde: true });
    p.esfera({ radio: 0.022, en: [cx + (i % 2 ? -1 : 1) * (dw / 2 - 0.07), 0.08, D + 0.035], lados: 10, color: o.tirador });
  }
  return p.fin();
});
