// Grúa de obra de madera con polea y un bloque de mármol colgando (7 m de alto, pluma de 4 m hacia +X). Mira a +Z.
import { Pieza, tex, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('obra_grua', { mundo: 'comun', desc: 'Grúa de madera con pluma, polea y bloque de mármol colgado (7 m); el bloque se mece solo.', op: { alto: 7, pluma: 4, color: '#8d6a40', bloque: '#efe7d6' } }, (o) => {
  const p = new Pieza('obra_grua');
  const H = o.alto, L = o.pluma, c = o.color;
  p.caja({ tam: [1.8, 0.2, 1.8], en: [0, 0, 0], color: tono(c, 0.8) });
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) p.caja({ tam: [0.12, H * 0.9, 0.12], en: [x * 0.6, 0.1, z * 0.6], gira: [-z * 4, 0, x * 4], color: c });
  p.caja({ tam: [0.5, 0.14, 0.14], en: [0, H * 0.45, 0.3], color: c }); p.caja({ tam: [0.5, 0.14, 0.14], en: [0, H * 0.7, 0.3], color: c });
  p.caja({ tam: [0.6, 0.6, 0.6], en: [0, H * 0.9, 0], color: tono(c, 0.7) });
  p.caja({ tam: [L + 0.8, 0.2, 0.2], en: [L / 2 - 0.4, H * 0.9 + 0.3, 0], color: c });
  const brazo = Math.hypot(L, 1.6), ang = (Math.atan2(1.6, L) * 180) / Math.PI;
  p.caja({ tam: [brazo, 0.1, 0.1], centro: true, en: [L / 2 - 0.2, H * 0.9 + 1.0, 0], gira: [0, 0, -ang], color: tono(c, 0.9) });
  const cab = p.parte('cabo', { en: [L - 0.2, H * 0.9 + 0.3, 0] });
  cab.cilindro({ radio: 0.012, alto: 2.4, lados: 4, en: [0, -2.4, 0], color: '#2a2230' });
  cab.cilindro({ radio: 0.14, alto: 0.1, lados: 10, en: [0, -0.1, 0], gira: [90, 0, 0], color: '#444a58' });
  cab.caja({ tam: [0.9, 0.55, 0.6], en: [0, -3.0, 0], textura: tex.sillares({ color: o.bloque, junta: '#a69d8c', metros: 1.2 }) });
  p.anima((t, g) => { g.userData.partes.cabo.rotation.z = Math.sin(t * 1.3) * 0.04; });
  return p.fin();
});
