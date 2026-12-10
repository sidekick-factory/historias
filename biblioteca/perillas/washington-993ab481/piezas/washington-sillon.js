// Sillón de cuero de almirante (plató washington): respaldo alto y abombado con botones de latón, brazos, asiento acolchado y
// base giratoria de cinco patas. Asiento a 0,5 m; respaldo hasta 1,35 m. Quien se sienta mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('washington_sillon', {
  mundo: 'comun',
  desc: 'Sillón de cuero de despacho (asiento a 0,5 m, respaldo alto con botones de latón, brazos). Quien se sienta mira a +Z.',
  op: { color: '#8a2f1c', laton: '#d9a92f' },
}, (o) => {
  const p = new Pieza('washington_sillon');
  const c = o.color, osc = tono(c, 0.78);
  // base giratoria
  p.cilindro({ radio: 0.05, alto: 0.3, lados: 8, en: [0, 0.1, 0], color: '#2c2a33' });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    p.caja({ tam: [0.34, 0.035, 0.05], en: [Math.cos(a) * 0.17, 0.07, Math.sin(a) * 0.17], gira: -a * 180 / Math.PI, color: '#2c2a33', funde: i > 0 });
    p.cilindro({ radio: 0.03, alto: 0.05, lados: 6, en: [Math.cos(a) * 0.33, 0.0, Math.sin(a) * 0.33], color: '#15141a' });
  }
  // asiento
  p.caja({ tam: [0.62, 0.14, 0.6], en: [0, 0.4, 0], color: c });
  p.caja({ tam: [0.54, 0.05, 0.5], en: [0, 0.54, 0.02], color: tono(c, 1.14) });
  // respaldo alto
  p.caja({ tam: [0.62, 0.78, 0.14], en: [0, 0.55, -0.28], color: c });
  p.esfera({ radio: 0.31, achata: 0.5, en: [0, 1.33, -0.28], lados: 14, color: c });
  p.caja({ tam: [0.5, 0.64, 0.05], en: [0, 0.6, -0.2], color: tono(c, 1.12) });
  // botones de latón
  for (let f = 0; f < 3; f++) for (let k = 0; k < 3; k++) p.esfera({ radio: 0.018, en: [(k - 1) * 0.15, 0.78 + f * 0.17, -0.168], lados: 6, color: o.laton, funde: false });
  // brazos
  for (const s of [-1, 1]) {
    p.caja({ tam: [0.1, 0.3, 0.46], en: [s * 0.36, 0.5, -0.04], color: osc });
    p.caja({ tam: [0.14, 0.07, 0.5], en: [s * 0.36, 0.78, -0.04], color: tono(c, 0.92) });
  }
  return p.fin();
});
