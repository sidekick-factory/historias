// Botellero de pared de un café/taberna de 1849: alacena de madera con tres baldas de botellas de colores y vasos.
// 1,3 m de ancho, 2,1 de alto, 0,3 de fondo. Espalda en z = 0; el frente mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('cafe_botellero', { mundo: 'comun', desc: 'Alacena de pared con baldas de botellas y vasos (1,3 × 2,1 m; espalda en z=0).', op: { ancho: 1.3, alto: 2.1, color: '#5a3520', semilla: 1 } }, (o) => {
  const p = new Pieza('cafe_botellero');
  const W = o.ancho, H = o.alto, F = 0.3, r = azar(o.semilla);
  p.caja({ tam: [W, H, 0.04], en: [0, 0, 0.02], color: tono(o.color, 0.7) });
  for (const s of [-1, 1]) p.caja({ tam: [0.07, H, F], en: [s * (W / 2 - 0.035), 0, F / 2], color: o.color });
  p.caja({ tam: [W + 0.1, 0.1, F + 0.08], en: [0, H, F / 2 + 0.02], color: tono(o.color, 1.2) });
  const cols = ['#2f8a4a', '#d99a1c', '#9c2338', '#2a57c9', '#3f9a6a', '#c96f1a'];
  const ys = [0.08, 0.76, 1.44];
  ys.forEach((y, k) => {
    p.caja({ tam: [W - 0.14, 0.04, F], en: [0, y, F / 2], color: tono(o.color, 1.1) });
    const n = 7;
    for (let i = 0; i < n; i++) {
      const x = -W / 2 + 0.17 + (i + 0.5) * ((W - 0.34) / n), c = cols[Math.floor(r.entre(0, cols.length))];
      if (k === 2 && i % 3 === 1) {   // vasos
        p.cilindro({ radio: 0.035, radio2: 0.045, alto: 0.1, lados: 8, en: [x, y + 0.04, 0.15], color: '#cfe8f2' });
        p.cilindro({ radio: 0.035, radio2: 0.045, alto: 0.1, lados: 8, en: [x + 0.01, y + 0.04, 0.07], color: '#cfe8f2' });
        continue;
      }
      const h = r.entre(0.36, 0.5), z = 0.15 + r.entre(-0.03, 0.04);
      p.cilindro({ radio: 0.052, alto: h * 0.6, lados: 10, en: [x, y + 0.04, z], color: c });
      p.cilindro({ radio: 0.052, radio2: 0.018, alto: h * 0.25, lados: 10, en: [x, y + 0.04 + h * 0.6, z], color: c });
      p.cilindro({ radio: 0.018, alto: h * 0.15, lados: 8, en: [x, y + 0.04 + h * 0.85, z], color: tono(c, 0.9) });
      p.cilindro({ radio: 0.054, alto: 0.12, lados: 10, en: [x, y + 0.04 + 0.08, z], color: '#f2ead2', tinta: false });
      p.cilindro({ radio: 0.021, alto: 0.04, lados: 8, en: [x, y + 0.04 + h * 0.99, z], color: '#d8c9a5', tinta: false });
    }
  });
  p.caja({ tam: [W - 0.14, 0.04, F], en: [0, H - 0.04, F / 2], color: tono(o.color, 1.1) });
  return p.fin();
});
