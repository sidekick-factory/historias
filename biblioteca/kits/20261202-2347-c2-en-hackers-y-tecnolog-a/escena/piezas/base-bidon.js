// Bidón metálico de 200 litros con dos aros y tapa con tapón.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('base_bidon', {
  mundo: 'actual',
  desc: 'Bidón de 200 l (0,88 m de alto, radio 0,29) con aros; `franja` pinta una banda de otro color.',
  op: { color: '#4f6a3a', franja: null },
}, (o) => {
  const p = new Pieza('base_bidon');
  p.cilindro({ radio: 0.29, alto: 0.88, lados: 16, color: o.color });
  for (const y of [0.29, 0.59]) p.cilindro({ radio: 0.305, alto: 0.035, lados: 16, en: [0, y, 0], color: util.tono(o.color, 0.75), funde: true });
  if (o.franja) p.cilindro({ radio: 0.295, alto: 0.12, lados: 16, en: [0, 0.68, 0], color: o.franja, funde: true });
  p.cilindro({ radio: 0.3, alto: 0.03, lados: 16, en: [0, 0.87, 0], color: util.tono(o.color, 0.7), funde: true });
  p.cilindro({ radio: 0.045, alto: 0.03, lados: 8, en: [0.15, 0.9, 0.05], color: '#c9ced8' });
  return p.fin();
});
