// Plató calle: boca de incendios de acera (0,75 m), roja con caperuza blanca.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('calle_hidrante', { mundo: 'actual', desc: 'Boca de incendios de acera (0,75 m), roja con caperuza y bocas laterales.', op: { color: '#d8262f', tapa: '#f4f1ea' } }, (o) => {
  const p = new Pieza('calle_hidrante');
  p.cilindro({ radio: 0.17, alto: 0.06, lados: 12, color: tono(o.color, 0.75) });
  p.cilindro({ radio: 0.12, alto: 0.5, lados: 14, en: [0, 0.06, 0], color: o.color });
  p.cilindro({ radio: 0.15, alto: 0.05, lados: 14, en: [0, 0.5, 0], color: tono(o.color, 0.85) });
  p.esfera({ radio: 0.13, media: true, lados: 14, en: [0, 0.55, 0], color: o.tapa });
  p.cilindro({ radio: 0.03, alto: 0.06, lados: 6, en: [0, 0.66, 0], color: o.tapa });
  for (const s of [-1, 1]) p.cilindro({ radio: 0.055, alto: 0.12, lados: 10, centro: true, en: [s * 0.15, 0.35, 0], gira: [0, 0, 90], color: tono(o.color, 1.08) });
  p.cilindro({ radio: 0.07, alto: 0.1, lados: 10, centro: true, en: [0, 0.32, 0.14], gira: [90, 0, 0], color: tono(o.color, 1.08) });
  p.cilindro({ radio: 0.05, alto: 0.03, lados: 6, centro: true, en: [0, 0.32, 0.2], gira: [90, 0, 0], color: o.tapa, funde: true });
  return p.fin();
});
