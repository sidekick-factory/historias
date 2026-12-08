// Cables por el suelo y colgando: tubos negros con enchufes de colores.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_cables', { mundo: 'actual', desc: 'Cable gordo por el suelo siguiendo `puntos: [[x, z], ...]` (en m, relativos a `en`), pegado a 1,5 cm.', op: { puntos: [[0, 0], [0.6, 0.3], [1.2, 0.1]], color: '#14141c', radio: 0.016, y: 0.018 } }, (o) => {
  const p = new Pieza('guarida_cables');
  p.tubo({ puntos: o.puntos.map(([x, z]) => [x, o.y, z]), radio: o.radio, lados: 6, color: o.color, tramos: 24 });
  const e = o.puntos[o.puntos.length - 1];
  p.caja({ tam: [0.05, 0.03, 0.04], en: [e[0], 0, e[1]], color: '#e8e8f0' });
  return p.fin();
});
