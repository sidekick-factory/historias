// Mesilla de noche de 0,9 × 0,56 m y 0,55 de alto, con dos cajones al frente (+Z) y tiradores.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('nathan_mesilla', {
  mundo: 'comun',
  desc: 'Mesilla de noche de 0,9 x 0,56 m y 0,55 m de alto, dos cajones al frente.',
  op: { color: '#e8a23a', tirador: '#fff2c4', ancho: 0.9, fondo: 0.56, alto: 0.55 },
}, (o) => {
  const p = new Pieza('nathan_mesilla');
  const { ancho: w, fondo: f, alto: h } = o;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.05, 0.12, 0.05], en: [sx * (w / 2 - 0.05), 0, sz * (f / 2 - 0.05)], color: '#6b3a1a' });
  p.caja({ tam: [w, h - 0.18, f], en: [0, 0.1, 0], color: o.color });
  p.caja({ tam: [w + 0.04, 0.05, f + 0.04], en: [0, h - 0.05, 0], textura: tex.madera({ color: '#c9792a' }) });
  for (const [y, k] of [[0.14, 0], [0.34, 1]]) {
    p.caja({ tam: [w - 0.1, 0.17, 0.02], en: [0, y, f / 2 + 0.005], color: k ? '#f2b84e' : '#f2b84e' });
    p.caja({ tam: [0.2, 0.03, 0.03], en: [0, y + 0.07, f / 2 + 0.03], color: o.tirador, funde: true });
  }
  return p.fin();
});
