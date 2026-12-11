// museo_vitrina — vitrina baja de cristal sobre un pedestal, con un objeto dorado dentro (1,2 m de alto). Frente a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('museo_vitrina', { mundo: 'comun', desc: 'Vitrina de museo: pedestal oscuro, urna de cristal y una copa dorada dentro (1,2 m).', op: { color: '#2f2a3a', objeto: '#f2c230' } }, (o) => {
  const p = new Pieza('museo_vitrina');
  p.caja({ tam: [0.8, 0.8, 0.6], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.86, 0.05, 0.66], en: [0, 0.8, 0], color: '#6b5a3a' });
  p.caja({ tam: [0.66, 0.02, 0.46], en: [0, 0.85, 0], color: '#a52a3c', funde: true });
  p.torno({ perfil: [[0.01, 0], [0.07, 0.01], [0.02, 0.1], [0.02, 0.16], [0.09, 0.25], [0.08, 0.3], [0.03, 0.26]], lados: 12, en: [0, 0.87, 0], color: o.objeto });
  const C = 0.32, A = 0.7, F = 0.7, y0 = 0.85;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.caja({ tam: [0.02, C, 0.02], en: [sx * 0.33, y0 + 0.03, sz * 0.23], color: '#6b5a3a', tinta: false });
  p.cristal({ tam: [0.68, C], en: [0, y0 + C / 2 + 0.03, 0.245], opacidad: 0.18 });
  p.cristal({ tam: [0.68, C], en: [0, y0 + C / 2 + 0.03, -0.245], opacidad: 0.18 });
  p.cristal({ tam: [0.5, C], en: [0.335, y0 + C / 2 + 0.03, 0], gira: [0, 90, 0], opacidad: 0.18 });
  p.cristal({ tam: [0.5, C], en: [-0.335, y0 + C / 2 + 0.03, 0], gira: [0, 90, 0], opacidad: 0.18 });
  return p.fin();
});
