// Bidón de aceite de 200 litros.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('granja_bidon', {
  mundo: 'comun',
  desc: 'Bidón metálico de aceite (0,88 m, radio 0,29) con dos aros y tapa con tapón. `tumbado` lo acuesta a lo largo de X.',
  op: { color: '#e0302c', tapa: '#c9ced8', tumbado: false },
}, (o) => {
  const p = new Pieza('granja_bidon');
  const g = o.tumbado ? [0, 0, 90] : [0, 0, 0], en = (y) => (o.tumbado ? [y - 0.44, 0.3, 0] : [0, y, 0]);
  p.cilindro({ radio: 0.29, alto: 0.88, lados: 16, en: en(0.44), gira: g, centro: true, color: o.color });
  for (const y of [0.29, 0.59]) p.cilindro({ radio: 0.302, alto: 0.035, lados: 16, en: en(y), gira: g, centro: true, color: o.tapa, funde: true });
  p.cilindro({ radio: 0.27, alto: 0.012, lados: 16, en: en(0.886), gira: g, centro: true, color: o.tapa, funde: true });
  if (!o.tumbado) p.cilindro({ radio: 0.04, alto: 0.03, lados: 8, en: [0.15, 0.89, 0], color: '#3f4254' });
  return p.fin();
});
