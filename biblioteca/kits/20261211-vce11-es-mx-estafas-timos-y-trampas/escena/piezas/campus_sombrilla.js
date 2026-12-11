// Mesa de patio redonda con dos sillas y sombrilla de rayas (corro de descanso del campus). Sombrilla a 2,3 m.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('campus_sombrilla', {
  mundo: 'comun',
  desc: 'Mesa redonda de patio con sombrilla de rayas y dos sillas (2,3 m de alto, 2,4 m de diámetro).',
  op: { color: '#e23b8a', color2: '#ffffff', mesa: '#f0f0f6' },
}, (o) => {
  const p = new Pieza('campus_sombrilla');
  p.cilindro({ radio: 0.5, alto: 0.04, lados: 16, en: [0, 0.72, 0], color: o.mesa });
  p.cilindro({ radio: 0.04, alto: 0.72, lados: 8, en: [0, 0, 0], color: '#6b7184' });
  p.cilindro({ radio: 0.28, alto: 0.04, lados: 10, en: [0, 0, 0], color: '#6b7184', funde: true });
  p.cilindro({ radio: 0.025, alto: 1.6, lados: 6, en: [0, 0.74, 0], color: '#6b7184', funde: true });
  p.cilindro({ radio: 1.2, radio2: 0.05, alto: 0.5, lados: 12, en: [0, 2.0, 0], textura: tex.tela({ color: o.color, color2: o.color2, rayas: 6, metros: 1.2 }) });
  p.esfera({ radio: 0.06, lados: 6, en: [0, 2.52, 0], color: '#6b7184' });
  for (const [x, z, g] of [[-0.8, 0.25, 70], [0.75, 0.4, -75]]) {
    p.cilindro({ radio: 0.2, alto: 0.04, lados: 10, en: [x, 0.45, z], color: tono(o.color, 0.9) });
    p.cilindro({ radio: 0.018, alto: 0.45, lados: 6, en: [x, 0, z], color: '#6b7184', funde: true });
    p.caja({ tam: [0.4, 0.34, 0.04], en: [x + Math.sign(x) * 0.18, 0.5, z], gira: [0, 0, Math.sign(x) * -8], color: tono(o.color, 0.9), funde: true });
  }
  return p.fin();
});
