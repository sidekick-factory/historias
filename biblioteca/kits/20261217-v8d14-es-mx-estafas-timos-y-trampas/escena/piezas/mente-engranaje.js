// Engranaje grande de pared (los mecanismos de la mente): gira solo. Mira a +Z; el origen es el centro.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('mente_engranaje', { mundo: 'comun', desc: 'Engranaje de pared de `radio` m con dientes y radios; gira solo (`vel` rad/s, negativo al revés). Origen en su centro.', op: { radio: 1, dientes: 12, color: '#e0a83a', eje: '#6b4a1e', vel: 0.35, fase: 0 } }, (o) => {
  const p = new Pieza('mente_engranaje');
  const r = o.radio, g = p.parte('rueda', { en: [0, 0, 0] });
  g.cilindro({ radio: r * 0.86, alto: 0.16, lados: 28, gira: [90, 0, 0], centro: true, color: o.color });
  for (let i = 0; i < o.dientes; i++) { const a = (i / o.dientes) * Math.PI * 2; g.caja({ tam: [r * 0.3, r * 0.3, 0.16], en: [Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, 0], gira: [0, 0, a * 57.2958], centro: true, color: o.color }); }
  g.cilindro({ radio: r * 0.62, alto: 0.2, lados: 24, gira: [90, 0, 0], centro: true, en: [0, 0, 0.02], color: '#2c1d4a' });   // hueco oscuro
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; g.caja({ tam: [r * 1.2, r * 0.13, 0.22], en: [0, 0, 0.03], gira: [0, 0, a * 57.2958], centro: true, color: o.color }); }
  g.cilindro({ radio: r * 0.2, alto: 0.3, lados: 14, gira: [90, 0, 0], centro: true, en: [0, 0, 0.04], color: o.eje });
  p.anima((t, gr) => { gr.userData.partes.rueda.rotation.z = o.fase + t * o.vel; });
  return p.fin();
});
