// Plató cocina: armario alto de pared de los sesenta.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina-alacena', { mundo: 'cocina', desc: 'Armario alto de pared (`largo` × `alto` × 0,34 m) con puertas y tiradores cromados. Trasera en z = 0; `en` = centro de su borde inferior (súbelo a 1,5 m). Mira a +Z.', op: { largo: 1.2, alto: 0.7, color: '#36b3a4' } }, (o) => {
  const p = new Pieza('cocina-alacena', { tinta: 'edificio' });
  const L = o.largo, A = o.alto, F = 0.34;
  p.caja({ tam: [L, A, F], en: [0, 0, F / 2], color: o.color });
  const n = Math.max(1, Math.round(L / 0.45)), w = L / n;
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + w * (i + 0.5);
    p.caja({ tam: [w - 0.04, A - 0.06, 0.02], en: [x, 0.03, F + 0.01], color: o.color });
    p.caja({ tam: [0.022, 0.1, 0.03], en: [x + (i % 2 ? -1 : 1) * (w / 2 - 0.07), 0.1, F + 0.03], color: '#e3e7ee' });
  }
  p.caja({ tam: [L + 0.04, 0.03, F + 0.03], en: [0, A, F / 2], color: '#f3efe6' });
  return p.fin();
});
