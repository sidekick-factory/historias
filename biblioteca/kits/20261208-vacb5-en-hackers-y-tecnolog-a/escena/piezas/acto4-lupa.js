// Lupa grande de atrezo para el plano 20 (acto4): aro dorado en el plano XY con un mango (partes.mango) a lo largo de +X
// que el plano estira y gira hacia la mano del astrónomo. Origen = centro del aro; mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('acto4_lupa', { mundo: 'comun', desc: 'Lupa grande de atrezo (aro dorado y mango estirable en partes.mango).', op: { radio: 0.2, color: '#ffd23f' } }, (o) => {
  const p = new Pieza('acto4_lupa');
  const pts = [];
  for (let k = 0; k <= 28; k++) { const a = (k / 28) * Math.PI * 2; pts.push([Math.cos(a) * o.radio, Math.sin(a) * o.radio, 0]); }
  p.tubo({ puntos: pts, radio: 0.036, lados: 8, tramos: 56, color: o.color, emite: '#ffb800', fuerza: 0.6 });
  const m = p.parte('mango', { en: [0, 0, 0] });
  m.caja({ tam: [1, 0.06, 0.06], en: [0.5, 0, 0], centro: true, color: '#7a4a22' });
  return p.fin();
});
