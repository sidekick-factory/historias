// Granero rojo de tejado de mansarda con puertas en aspa y un silo al lado (paisaje del Medio Oeste).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_granero', {
  mundo: 'naturaleza',
  desc: 'Granero rojo con tejado de mansarda, puertas blancas en aspa (frente a +Z, 7 × 5 m, ~6 m de alto) y un silo metálico a un lado (`silo: false` lo quita).',
  op: { color: '#c0392b', trazo: '#f6f1e6', tejado: '#5b6272', silo: true },
}, (o) => {
  const p = new Pieza('calle_granero', { tinta: 'edificio' });
  const W = 7, D = 5;
  const h = 3.2;
  p.extrusion({ forma: [[-W / 2, 0], [W / 2, 0], [W / 2, h], [W / 2 - 1.1, 4.5], [0, 5.55], [-W / 2 + 1.1, 4.5], [-W / 2, h]], fondo: D, color: o.color });
  const t = 0.22;
  const exter = [[-W / 2 - 0.2, h - 0.1], [-W / 2 + 1.1 - 0.18, 4.5 + 0.02], [0, 5.55 + 0.2], [W / 2 - 1.1 + 0.18, 4.5 + 0.02], [W / 2 + 0.2, h - 0.1]];
  const interior = exter.map(([x, y]) => [x, y - t]).reverse();
  p.extrusion({ forma: [...exter, ...interior], fondo: D + 0.7, color: o.tejado });
  // puertas grandes con marco blanco y aspas
  const z = D / 2 + 0.02;
  p.caja({ tam: [2.6, 2.4, 0.06], en: [0, 0, z], color: '#8e2a20' });
  for (const [x, y, w, hh] of [[0, 2.4, 2.8, 0.14], [-1.4, 0, 0.14, 2.4], [1.4, 0, 0.14, 2.4], [0, 0, 0.1, 2.4]]) p.caja({ tam: [w, hh, 0.08], en: [x, y, z + 0.02], color: o.trazo, funde: true });
  for (const s of [-1, 1]) for (const dx of [-0.65, 0.65]) p.caja({ tam: [0.1, 2.75, 0.07], centro: true, en: [dx, 1.2, z + 0.04], gira: [0, 0, s * 41], color: o.trazo, funde: true });
  // trampilla del pajar
  p.caja({ tam: [1.1, 1.0, 0.05], en: [0, 3.35, z], color: '#3a1d1a' });
  p.caja({ tam: [1.26, 0.1, 0.07], en: [0, 4.4, z + 0.01], color: o.trazo, funde: true });
  p.caja({ tam: [0.1, 1.2, 0.07], en: [0, 3.25, z + 0.01], color: o.trazo, funde: true });
  // zócalo blanco a los lados
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 3.2, 0.08], en: [s * (W / 2 - 0.07), 0, z - 0.02], color: o.trazo, funde: true });
  if (o.silo) {
    const sx = W / 2 + 1.5, sz = -0.6;
    p.cilindro({ radio: 1.15, alto: 7.4, lados: 20, en: [sx, 0, sz], color: '#dfe3ea' });
    for (const y of [1.5, 3.0, 4.5, 6.0]) p.cilindro({ radio: 1.18, alto: 0.1, lados: 20, en: [sx, y, sz], color: '#9aa3b4', funde: true });
    p.esfera({ radio: 1.15, media: true, en: [sx, 7.4, sz], color: o.tejado });
    p.cilindro({ radio: 0.2, alto: 0.35, en: [sx, 8.5, sz], color: '#9aa3b4' });
  }
  return p.fin();
});
