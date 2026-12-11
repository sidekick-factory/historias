// museo_busto — busto de mármol sobre un plinto blanco (1,75 m en total). Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('museo_busto', { mundo: 'comun', desc: 'Busto de mármol sobre plinto (1,75 m).', op: { color: '#efe9dc', plinto: '#d9d2c2', alto: 1.1 } }, (o) => {
  const p = new Pieza('museo_busto');
  const A = o.alto;
  p.caja({ tam: [0.46, 0.08, 0.46], en: [0, 0, 0], color: util.tono(o.plinto, 0.85) });
  p.caja({ tam: [0.38, A - 0.16, 0.38], en: [0, 0.08, 0], color: o.plinto });
  p.caja({ tam: [0.46, 0.08, 0.46], en: [0, A - 0.08, 0], color: util.tono(o.plinto, 0.85) });
  p.torno({ perfil: [[0.01, 0], [0.2, 0.02], [0.24, 0.14], [0.17, 0.24], [0.08, 0.3], [0.07, 0.36]], lados: 14, en: [0, A, 0], color: o.color });
  p.esfera({ radio: 0.12, achata: 1.2, en: [0, A + 0.5, 0], color: o.color });
  p.esfera({ radio: 0.03, en: [0, A + 0.49, 0.12], color: util.tono(o.color, 0.9) });
  p.esfera({ radio: 0.045, en: [0.0, A + 0.62, 0.0], color: util.tono(o.color, 0.95), funde: true });
  return p.fin();
});
