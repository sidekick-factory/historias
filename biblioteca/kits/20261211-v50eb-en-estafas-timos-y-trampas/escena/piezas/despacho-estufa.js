import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('despacho_estufa', { mundo: 'comun', desc: 'Estufa alemana de azulejos (Kachelofen) de 2,3 m: zócalo, cuerpo de azulejos con cenefa, cornisa, puertecilla de hierro. Mira a +Z.', op: { ancho: 0.85, fondo: 0.7, alto: 2.3, color: '#f1e9d6', cenefa: '#2b6e9e', hierro: '#262329' } }, (o) => {
  const p = new Pieza('despacho_estufa');
  const { ancho: W, fondo: D, alto: H } = o;
  p.caja({ tam: [W + 0.1, 0.22, D + 0.1], en: [0, 0, 0], color: '#3a2c26' });
  p.caja({ tam: [W, H - 0.55, D], en: [0, 0.22, 0], textura: tex.baldosa({ color: o.color }) });
  p.caja({ tam: [W + 0.02, 0.1, D + 0.02], en: [0, 0.9, 0], color: o.cenefa, funde: true });
  p.caja({ tam: [W + 0.02, 0.1, D + 0.02], en: [0, H - 0.75, 0], color: o.cenefa, funde: true });
  p.caja({ tam: [W + 0.12, 0.14, D + 0.12], en: [0, H - 0.33, 0], color: tono(o.color, 0.96) });
  p.caja({ tam: [W - 0.1, 0.16, D - 0.1], en: [0, H - 0.19, 0], color: o.color, funde: true });
  p.caja({ tam: [W - 0.3, 0.1, D - 0.3], en: [0, H - 0.03, 0], color: o.cenefa, funde: true });
  // puertecilla de hierro
  p.caja({ tam: [0.36, 0.3, 0.04], en: [0, 0.4, D / 2 + 0.005], color: o.hierro });
  p.caja({ tam: [0.26, 0.2, 0.02], en: [0, 0.45, D / 2 + 0.03], color: tono(o.hierro, 1.5), funde: true });
  p.esfera({ radio: 0.025, en: [0.12, 0.55, D / 2 + 0.05], lados: 8, color: '#d9a21f', funde: true });
  return p.fin();
});
