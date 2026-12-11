// Oreja enorme (1,2 m) de dibujos, de frente (mira a +Z), centrada en el origen: sale sobre el iPhone del cartel (remate).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('valla_oreja', {
  mundo: 'actual',
  desc: 'Oreja grande de dibujos (1,2 m de alto), centrada en [0,0,0], de frente. Para el remate de la valla.',
  op: { color: '#ffc7a3', interior: '#ec9a78' },
}, (o) => {
  const p = new Pieza('valla_oreja');
  p.esfera({ radio: 0.6, escala: [0.64, 1, 0.3], en: [0, 0, 0], color: o.color, lados: 18 });
  p.esfera({ radio: 0.42, escala: [0.55, 0.9, 0.3], en: [0.02, 0.02, 0.12], color: o.interior, lados: 16 });
  p.esfera({ radio: 0.13, escala: [0.7, 1, 0.4], en: [0.0, -0.02, 0.22], color: '#7a3b2a', lados: 12 });
  p.esfera({ radio: 0.2, escala: [1, 1, 0.55], en: [0, -0.6, 0.02], color: o.color, lados: 12 });
  return p.fin();
});
