// Toallero de pared con una toalla de rayas colgada. Origen = el centro de la barra; trasera en z = 0.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('bano_toalla', { mundo: 'comun', desc: 'Toallero de pared con toalla de rayas colgada (`ancho` × `largo`). Origen en la barra, trasera en z = 0. `doblada` la cuelga doblada a la mitad.',
  op: { ancho: 0.5, largo: 0.75, color: '#3fc47a', raya: '#ffffff', metal: '#dfe7f0', doblada: false } }, (o) => {
  const p = new Pieza('bano_toalla');
  const W = o.ancho, L = o.doblada ? o.largo / 2 : o.largo, z = 0.08;
  p.cilindro({ radio: 0.014, alto: W + 0.16, lados: 8, en: [-(W + 0.16) / 2, 0, z], gira: [0, 0, -90], color: o.metal });
  for (const s of [-1, 1]) p.caja({ tam: [0.03, 0.03, z], en: [s * (W / 2 + 0.06), -0.015, z / 2], color: o.metal, funde: true });
  // la tela: delante y detrás de la barra
  p.caja({ tam: [W, L, 0.025], en: [0, -L + 0.01, z + 0.02], color: o.color });
  p.caja({ tam: [W, L * 0.55, 0.025], en: [0, -L * 0.55 + 0.01, z - 0.02], color: o.color, funde: true });
  p.cilindro({ radio: 0.028, alto: W, lados: 10, en: [-W / 2, 0, z], gira: [0, 0, -90], color: o.color, funde: true });
  for (const f of [0.18, 0.24]) p.caja({ tam: [W + 0.004, 0.035, 0.028], en: [0, -L * (1 - f), z + 0.02], color: o.raya, funde: true });
  p.caja({ tam: [W + 0.004, 0.03, 0.028], en: [0, -L + 0.04, z + 0.02], color: o.raya, funde: true });
  return p.fin();
});
