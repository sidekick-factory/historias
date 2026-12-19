// Circo Máximo: la spina (barrera central) con canal de agua, metas doradas y marcador de vueltas.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';

const { tono } = util;
const ORO = '#f2c230';

registrar('circo_spina', {
  mundo: 'comun',
  desc: 'Spina de un circo romano (largo m a lo largo de X, 2,2 de ancho, 0,9 de alto): mármol, banda roja, canal de agua, dos metas de tres conos dorados y siete huevos marcadores.',
  op: { largo: 18, color: '#fff0d8', banda: '#d8264f', agua: '#33b5f2', metas: 'ambos', huevos: true },
}, (o) => {
  const p = new Pieza('circo_spina', { tinta: 'edificio' });
  const L = o.largo, h = 0.9, m = tex.marmol({ color: o.color, metros: 3 });
  p.caja({ tam: [L - 2.2, h, 2.2], en: [0, 0, 0], textura: m });
  for (const s of [-1, 1]) p.cilindro({ radio: 1.1, alto: h, lados: 16, en: [s * (L / 2 - 1.1), 0, 0], textura: m, funde: true });
  p.caja({ tam: [L - 1.4, 0.16, 2.5], en: [0, h, 0], color: o.banda });
  p.caja({ tam: [L - 2.6, 0.05, 1.35], en: [0, h + 0.16, 0], color: o.agua, tinta: false });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.68, alto: 0.05, lados: 14, en: [s * (L / 2 - 1.3), h + 0.16, 0], color: o.agua, tinta: false });
  for (const s of [-1, 1]) {
    if (!(o.metas === 'ambos' || (o.metas === 'izq' && s < 0) || (o.metas === 'der' && s > 0))) continue;
    const x = s * (L / 2 - 0.9);
    p.cilindro({ radio: 0.95, alto: 0.9, lados: 12, en: [x, h + 0.16, 0], color: '#fff0d8' });
    p.cilindro({ radio: 0.98, alto: 0.12, lados: 12, en: [x, h + 0.16, 0], color: o.banda });
    for (let k = -1; k <= 1; k++) {
      p.cilindro({ radio: 0.34, radio2: 0.07, alto: 2.9, lados: 10, en: [x + (k === 0 ? 0 : 0), h + 1.06, k * 0.55], color: ORO, emite: ORO, fuerza: 0.3 });
      p.esfera({ radio: 0.1, en: [x, h + 3.98, k * 0.55], color: o.banda, lados: 8 });
    }
  }
  if (o.huevos) {
    const x0 = -L / 2 + 4.2;
    for (const s of [-1, 1]) p.cilindro({ radio: 0.1, alto: 1.7, lados: 8, en: [x0 + s * 1.7, h + 0.16, 0.55], color: '#6e4a2c' });
    p.caja({ tam: [3.8, 0.1, 0.1], en: [x0, h + 1.6, 0.55], color: '#6e4a2c' });
    for (let i = 0; i < 7; i++) p.esfera({ radio: 0.19, escala: [0.8, 1.15, 0.8], en: [x0 - 1.5 + i * 0.5, h + 1.38, 0.55], color: i % 2 ? '#ffffff' : o.banda, lados: 10 });
  }
  return p.fin();
});
