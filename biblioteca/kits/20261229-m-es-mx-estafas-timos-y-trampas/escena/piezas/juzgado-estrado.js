// Pieza del plató juzgado: estrado alto del juez con su mostrador de madera panelada (4,6 × 1,8 m; suelo del juez a 0,5 m,
// mostrador a 1,45 m). El juez se pone detrás (−Z, a y = 0,5). El frente mira a +Z; el origen es el centro de la tarima.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('juzgado_estrado', {
  mundo: 'comun',
  desc: 'Estrado de juez con mostrador panelado (4,6 × 1,8 m; tarima 0,5 m, mostrador a 1,45 m), dos escalones y respaldo. Mira a +Z.',
  op: { color: '#5a3320', claro: '#7f4b2a', tapa: '#9a6236' },
}, (o) => {
  const p = new Pieza('juzgado_estrado');
  const tab = tex.tablones({ color: o.claro, tablas: 8, metros: 1.2 });
  p.caja({ tam: [4.6, 0.5, 1.8], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [4.6, 0.05, 1.8], en: [0, 0.5, 0], textura: tab });
  // escalones a la izquierda
  p.caja({ tam: [1.1, 0.25, 0.4], en: [-1.6, 0, 1.1], color: o.color });
  p.caja({ tam: [1.1, 0.03, 0.4], en: [-1.6, 0.25, 1.1], color: o.claro });
  // mostrador: frente, laterales y tapa
  p.caja({ tam: [3.8, 0.95, 0.14], en: [0, 0.5, 0.62], color: o.color });
  for (let i = 0; i < 6; i++) {
    const x = -1.5 + i * 0.6;
    p.caja({ tam: [0.46, 0.62, 0.05], en: [x, 0.66, 0.7], color: o.claro });
    p.caja({ tam: [0.3, 0.4, 0.03], en: [x, 0.77, 0.74], color: o.color, funde: true });
  }
  p.caja({ tam: [0.14, 0.95, 0.7], en: [-1.9, 0.5, 0.35], color: o.color });
  p.caja({ tam: [0.14, 0.95, 0.7], en: [1.9, 0.5, 0.35], color: o.color });
  p.caja({ tam: [4.05, 0.08, 0.86], en: [0, 1.45, 0.3], color: o.tapa });
  p.caja({ tam: [4.1, 0.05, 0.92], en: [0, 1.42, 0.3], color: o.color, funde: true });
  // respaldo del estrado: zócalo alto detrás del juez
  p.caja({ tam: [4.6, 1.6, 0.1], en: [0, 0.5, -0.85], color: o.color });
  p.caja({ tam: [4.6, 0.08, 0.14], en: [0, 2.1, -0.85], color: o.claro });
  return p.fin();
});
