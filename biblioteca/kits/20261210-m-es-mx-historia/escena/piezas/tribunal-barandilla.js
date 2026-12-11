// tribunal_barandilla — barandilla de madera torneada con pasamanos dorado, a lo largo de X (`largo` m, 1,0 m de alto).
// Separa el público del tribunal. Origen: centro del tramo, en el suelo.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_barandilla', {
  mundo: 'comun',
  desc: 'Barandilla de balaustres de madera con pasamanos y remates dorados, a lo largo de X (1 m de alto).',
  op: { largo: 3, color: '#7a3414', oro: '#e8b230' },
}, (o) => {
  const p = new Pieza('tribunal_barandilla');
  const L = o.largo;
  p.caja({ tam: [L, 0.14, 0.14], en: [0, 0, 0], color: tono(o.color, 0.8) });
  p.caja({ tam: [L, 0.09, 0.16], en: [0, 0.91, 0], textura: tex.madera({ color: tono(o.color, 1.3) }) });
  p.caja({ tam: [L, 0.025, 0.18], en: [0, 1.0, 0], color: o.oro });
  const n = Math.max(2, Math.round(L / 0.17));
  for (let i = 0; i <= n; i++) {
    const x = -L / 2 + 0.06 + ((L - 0.12) * i) / n;
    p.cilindro({ radio: 0.032, radio2: 0.022, alto: 0.77, lados: 6, en: [x, 0.14, 0], color: o.color });
    p.esfera({ radio: 0.045, en: [x, 0.5, 0], color: tono(o.color, 1.15), lados: 6, funde: true });
  }
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.14, 1.0, 0.14], en: [s * (L / 2 - 0.02), 0, 0], color: tono(o.color, 0.85) });
    p.esfera({ radio: 0.075, en: [s * (L / 2 - 0.02), 1.06, 0], color: o.oro, lados: 8 });
  }
  return p.fin();
});
