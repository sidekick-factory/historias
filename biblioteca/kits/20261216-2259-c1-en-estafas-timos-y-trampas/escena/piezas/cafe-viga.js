// Viga de techo de madera con dos cartelas en los extremos (a lo largo de X). `largo` m; origen en el centro de la cara inferior.
import { Pieza, registrar, tex, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('cafe_viga', { mundo: 'comun', desc: 'Viga de techo de madera oscura a lo largo de X (centro de la cara superior en el origen, cuelga 0,2 m).', op: { largo: 5.6, color: '#3a2010' } }, (o) => {
  const p = new Pieza('cafe_viga');
  p.caja({ tam: [o.largo, 0.2, 0.24], en: [0, -0.2, 0], textura: tex.madera({ color: o.color }) });
  for (const s of [-1, 1]) for (const d of [-0.18, 0.18]) p.caja({ tam: [0.3, 0.16, 0.08], en: [s * (o.largo / 2 - 0.3), -0.34, d * 0.5 * 1], color: tono(o.color, 0.9), tinta: false });
  return p.fin();
});
