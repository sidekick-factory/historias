// tribunal_balanza — emblema de la justicia para colgar de la pared: medallón granate con aro y rayos dorados y la balanza
// (la del kit) en el centro. Trasera en z = 0, origen en el centro del medallón; mira a +Z. `radio` 0,6 m por defecto.
// partes.balanza.partes.brazo gira en Z (grados → `inclina` de la balanza del kit).
import { Pieza, registrar, hacer, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('tribunal_balanza', {
  mundo: 'comun',
  desc: 'Emblema de pared de la justicia: medallón granate con rayos dorados y balanza. Trasera en z=0, origen en el centro. `inclina` en grados.',
  op: { radio: 0.6, oro: '#e8b230', fondo: '#6e1020', inclina: 0 },
}, (o) => {
  const p = new Pieza('tribunal_balanza');
  const R = o.radio;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 360;
    p.caja({ tam: [R * 0.07, R * (i % 2 ? 0.34 : 0.5), 0.03], centro: true, en: [-Math.sin((a * Math.PI) / 180) * (R + R * (i % 2 ? 0.2 : 0.28)), Math.cos((a * Math.PI) / 180) * (R + R * (i % 2 ? 0.2 : 0.28)), 0.02], gira: [0, 0, a], color: o.oro, tinta: false });
  }
  p.cilindro({ radio: R + 0.1, alto: 0.07, lados: 36, centro: true, en: [0, 0, 0.035], gira: [90, 0, 0], color: o.oro });
  p.cilindro({ radio: R, alto: 0.09, lados: 36, centro: true, en: [0, 0, 0.05], gira: [90, 0, 0], color: o.fondo });
  p.cilindro({ radio: R * 0.9, alto: 0.01, lados: 36, centro: true, en: [0, 0, 0.1], gira: [90, 0, 0], color: tono(o.fondo, 1.25), tinta: false });
  const b = hacer('balanza', { alto: R * 1.25, inclina: o.inclina, oro: false, color: '#f6c32c' });
  p.pon(b, { en: [0, -R * 0.62, 0.12] });
  return p.fin();
});
