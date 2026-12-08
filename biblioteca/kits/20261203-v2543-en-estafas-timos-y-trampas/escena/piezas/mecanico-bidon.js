// Bidón metálico de aceite (tambo de 200 l) con sus aros y una etiqueta.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('mecanico_bidon', {
  mundo: 'comun',
  desc: 'Bidón metálico de aceite de 0,9 m (radio 0,29) con aros, tapón y franja de etiqueta.',
  op: { alto: 0.9, radio: 0.29, color: '#2f6fd8', franja: '#ffd23f' },
}, (o) => {
  const p = new Pieza('mecanico_bidon');
  const R = o.radio, H = o.alto;
  p.cilindro({ radio: R, alto: H, en: [0, 0, 0], color: o.color, lados: 20 });
  for (const k of [0.33, 0.66]) p.cilindro({ radio: R + 0.012, alto: 0.03, en: [0, H * k, 0], color: util.tono(o.color, 0.7), lados: 20, funde: true });
  p.cilindro({ radio: R + 0.004, alto: H * 0.16, en: [0, H * 0.42, 0], color: o.franja, lados: 20, funde: true });
  p.cilindro({ radio: R + 0.01, alto: 0.03, en: [0, H - 0.03, 0], color: util.tono(o.color, 0.75), lados: 20, funde: true });
  p.cilindro({ radio: 0.04, alto: 0.03, en: [R * 0.5, H, 0], color: '#1d1f28', lados: 8 });
  return p.fin();
});
