// Dedo gigante pulsando: la punta en el origen, el dedo sube por +Y (1,1 m) y acaba en un trozo de mano.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('club_dedo', {
  mundo: 'actual',
  desc: 'Dedo índice gigante que pulsa hacia abajo; punta en [0,0,0], cuerpo hacia +Y.',
  op: { color: '#ffc7a3' },
}, (o) => {
  const p = new Pieza('club_dedo');
  p.esfera({ radio: 0.11, en: [0, 0.11, 0], color: o.color, lados: 14 });
  p.cilindro({ radio: 0.11, alto: 0.9, en: [0, 0.11, 0], lados: 14, color: o.color, funde: true });
  p.esfera({ radio: 0.075, escala: [1, 0.7, 0.5], en: [0, 0.16, 0.1], color: '#fff1e6', lados: 10 });
  p.esfera({ radio: 0.26, escala: [1.2, 0.9, 0.8], en: [0, 1.06, 0], color: o.color, lados: 14 });
  p.cilindro({ radio: 0.2, alto: 0.6, en: [0, 1.15, 0], lados: 14, color: '#2b2f3c' });
  return p.fin();
});
