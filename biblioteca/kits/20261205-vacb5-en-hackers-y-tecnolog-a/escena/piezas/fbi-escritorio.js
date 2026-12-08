import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

// Escritorio ejecutivo cerrado por delante (tapa las piernas de quien está detrás). Frente a +Z. Origen: centro, en el suelo.
registrar('fbi_escritorio', { mundo: 'actual', desc: 'Escritorio ejecutivo con frente cerrado (1,9 x 0,85 m, alto 0,8), cajones a los lados y vade verde.', op: { ancho: 1.9, fondo: 0.85, alto: 0.8, color: '#b0693a', patas: '#4a2a1a' } }, (o) => {
  const p = new Pieza('fbi_escritorio');
  const { ancho: w, fondo: d, alto: h } = o;
  p.caja({ tam: [w + 0.1, 0.06, d + 0.08], en: [0, h - 0.06, 0], textura: tex.madera({ color: o.color }) });
  p.caja({ tam: [w, h - 0.06, d - 0.04], en: [0, 0.04, 0], color: tono(o.color, 0.85) });
  p.caja({ tam: [w + 0.04, 0.05, d], en: [0, 0, 0], color: o.patas });
  // frente: tres cajones a cada lado y panel central hundido
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const y = 0.1 + i * 0.2;
    p.caja({ tam: [0.5, 0.17, 0.03], en: [s * (w / 2 - 0.3), y, d / 2 - 0.01], color: tono(o.color, 1.1) });
    p.caja({ tam: [0.16, 0.025, 0.03], en: [s * (w / 2 - 0.3), y + 0.08, d / 2 + 0.015], color: '#d9b13a' });
  }
  p.caja({ tam: [w - 1.3, h - 0.3, 0.03], en: [0, 0.1, d / 2 - 0.02], color: tono(o.color, 0.72) });
  // vade
  p.caja({ tam: [0.78, 0.012, 0.46], en: [0, h, 0.04], color: '#2f6f55' });
  p.caja({ tam: [0.82, 0.016, 0.03], en: [0, h, 0.29], color: '#7a4628' });
  return p.fin();
});
