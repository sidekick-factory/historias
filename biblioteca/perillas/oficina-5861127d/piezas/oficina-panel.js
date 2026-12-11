// Panel de luz de techo (troffer 1,2 x 0,6 m) para pegar al techo: el origen es la cara del techo, cuelga hacia abajo 4 cm.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_panel', {
  mundo: 'comun',
  desc: 'Panel luminoso de techo de oficina (1,2 x 0,6 m); apagado de forma natural, sin luz puntual.',
  op: { largo: 1.2, fondo: 0.6, color: '#f4f7ff' },
}, (o) => {
  const p = new Pieza('oficina_panel');
  p.caja({ tam: [o.largo + 0.08, 0.05, o.fondo + 0.08], en: [0, -0.05, 0], color: '#8d96a8' });
  p.caja({ tam: [o.largo, 0.02, o.fondo], en: [0, -0.06, 0], color: o.color, funde: true });
  return p.fin();
});
