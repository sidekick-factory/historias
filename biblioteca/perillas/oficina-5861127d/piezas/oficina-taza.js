// Taza de café de oficina (0,1 m). Para sobre una mesa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_taza', {
  mundo: 'comun',
  desc: 'Taza grande de café con asa (0,1 m).',
  op: { color: '#fff6dc' },
}, (o) => {
  const p = new Pieza('oficina_taza');
  p.cilindro({ radio: 0.05, alto: 0.1, lados: 12, en: [0, 0, 0], color: o.color });
  p.cilindro({ radio: 0.042, alto: 0.01, lados: 12, en: [0, 0.092, 0], color: '#5b3a29', funde: true });
  p.caja({ tam: [0.04, 0.012, 0.012], en: [0.065, 0.065, 0], color: o.color, funde: true });
  p.caja({ tam: [0.012, 0.05, 0.012], en: [0.088, 0.03, 0], color: o.color, funde: true });
  return p.fin();
});
