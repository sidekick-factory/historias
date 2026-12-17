// sotano-manta: manta y cojines arrugados sobre un sofá (origen: centro del asiento, y = altura del asiento).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('sotano_manta', {
  mundo: 'actual',
  desc: 'Manta a franjas y dos cojines para echar sobre un sofá de 2 m (origen en el asiento).',
  op: { color: '#f2c230', color2: '#2e86ab' },
}, (o) => {
  const p = new Pieza('sotano_manta');
  p.caja({ tam: [1.1, 0.07, 0.62], en: [0.1, 0, 0.12], gira: [0, 8, 0], color: o.color });
  p.caja({ tam: [1.1, 0.075, 0.1], en: [0.1, 0, 0.3], gira: [0, 8, 0], color: o.color2, funde: true });
  p.caja({ tam: [0.45, 0.14, 0.3], en: [-0.7, 0.02, -0.05], gira: [0, -12, 0], color: '#f4f0e6' });
  p.caja({ tam: [0.45, 0.14, 0.3], en: [0.72, 0.02, -0.05], gira: [0, 10, 0], color: '#f4f0e6' });
  return p.fin();
});
