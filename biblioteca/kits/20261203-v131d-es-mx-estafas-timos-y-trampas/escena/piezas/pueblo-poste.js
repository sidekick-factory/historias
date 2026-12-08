// Poste de telégrafo de madera (6 m) con un travesaño y aisladores verdes. Para alinearlos junto a la vía.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('pueblo-poste', {
  mundo: 'comun',
  desc: 'Poste de telégrafo de 6 m con travesaño y aisladores.',
  op: { alto: 6, color: '#7a5236' },
}, (o) => {
  const p = new Pieza('pueblo-poste');
  p.cilindro({ radio: 0.11, radio2: 0.08, alto: o.alto, lados: 8, color: o.color });
  p.caja({ tam: [1.4, 0.12, 0.12], en: [0, o.alto - 0.6, 0.1], color: o.color });
  for (const x of [-0.55, -0.2, 0.2, 0.55]) p.cilindro({ radio: 0.05, alto: 0.14, lados: 8, en: [x, o.alto - 0.48, 0.1], color: '#3fae8a' });
  return p.fin();
});
