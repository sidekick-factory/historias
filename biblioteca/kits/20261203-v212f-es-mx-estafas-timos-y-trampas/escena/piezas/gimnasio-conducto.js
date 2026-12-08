// Conducto de ventilación de chapa colgado del techo (rompe el techo liso).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_conducto', {
  mundo: 'comun',
  desc: 'Conducto redondo de chapa a lo largo de X (`largo` m, radio 0,28) con juntas y colgadores: `en` es el punto del techo; el tubo cuelga `baja` m por debajo.',
  op: { largo: 11, radio: 0.28, baja: 0.5, color: '#aeb6c4' },
}, (o) => {
  const p = new Pieza('gimnasio_conducto');
  const y = -o.baja, L = o.largo;
  p.cilindro({ radio: o.radio, alto: L, centro: true, gira: [0, 0, 90], en: [0, y, 0], color: o.color, lados: 16 });
  const n = Math.max(2, Math.round(L / 1.6));
  for (let i = 0; i <= n; i++) {
    const x = -L / 2 + 0.2 + (i * (L - 0.4)) / n;
    p.cilindro({ radio: o.radio + 0.025, alto: 0.06, centro: true, gira: [0, 0, 90], en: [x, y, 0], color: '#8d95a6', lados: 16 });
    if (i % 2 === 0) p.caja({ tam: [0.03, o.baja - o.radio, 0.03], en: [x, y + o.radio, 0], color: '#3a3f55' });
  }
  return p.fin();
});
