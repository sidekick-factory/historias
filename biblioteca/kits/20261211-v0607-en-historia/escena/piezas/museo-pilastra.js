// museo_pilastra — pilastra de yeso con basa y capitel, pegada a una pared (trasera en z=0).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('museo_pilastra', { mundo: 'comun', desc: 'Pilastra de yeso pegada a la pared (trasera en z=0), de `alto` m y 0,5 de ancho.', op: { alto: 4.0, color: '#eadfc8' } }, (o) => {
  const p = new Pieza('museo_pilastra', { tinta: 'edificio' });
  const A = o.alto;
  p.caja({ tam: [0.6, 0.3, 0.14], en: [0, 0, 0.07], color: util.tono(o.color, 0.93) });
  p.caja({ tam: [0.46, A - 0.7, 0.1], en: [0, 0.3, 0.05], color: o.color });
  for (const sx of [-0.12, 0, 0.12]) p.caja({ tam: [0.04, A - 0.8, 0.04], en: [sx, 0.35, 0.11], color: util.tono(o.color, 0.88), funde: true });
  p.caja({ tam: [0.62, 0.22, 0.16], en: [0, A - 0.4, 0.08], color: util.tono(o.color, 0.93) });
  p.caja({ tam: [0.7, 0.08, 0.18], en: [0, A - 0.18, 0.09], color: o.color });
  return p.fin();
});
