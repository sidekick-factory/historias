// Cono de tráfico naranja con franja blanca (0,7 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('base_cono', {
  mundo: 'actual',
  desc: 'Cono de tráfico naranja de 0,7 m con franja reflectante.',
  op: { alto: 0.7, color: '#ff6a1a' },
}, (o) => {
  const p = new Pieza('base_cono');
  p.caja({ tam: [0.42, 0.04, 0.42], color: '#2a2c34' });
  p.cilindro({ radio: 0.17, radio2: 0.035, alto: o.alto - 0.04, lados: 14, en: [0, 0.04, 0], color: o.color });
  p.cilindro({ radio: 0.122, radio2: 0.095, alto: 0.12, lados: 14, en: [0, 0.04 + (o.alto - 0.04) * 0.38, 0], color: '#f6f3ea', funde: true });
  return p.fin();
});
