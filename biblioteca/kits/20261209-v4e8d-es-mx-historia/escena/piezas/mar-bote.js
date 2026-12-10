// Bote de remos de madera (2,5 m, proa a +X, visto de costado desde +Z), con un remo. Flota: casco 0,12 m bajo y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('mar_bote', { mundo: 'comun', desc: 'Bote de remos de madera de 2,5 m (proa a +X) con bancos y un remo. partes.remo.', op: { largo: 2.5, color: '#b9783a', color2: '#f2e4c6' } }, (o) => {
  const p = new Pieza('mar_bote');
  const L = o.largo, B = L * 0.46, y0 = -0.12, H = 0.6;
  // casco: suelo macizo (cara superior a y = 0,08: ahí pisa el actor) y borda en anillo (extrusión con agujero)
  const planta = [[-L / 2, -B * 0.38], [-L * 0.3, -B / 2], [L * 0.2, -B / 2], [L / 2, 0], [L * 0.2, B / 2], [-L * 0.3, B / 2], [-L / 2, B * 0.38]];
  const dentro = planta.map(([x, z]) => [x * 0.88, z * 0.8]);
  p.extrusion({ forma: planta, fondo: y0 * -1 + 0.08, en: [0, y0, 0], gira: [-90, 0, 0], color: tono(o.color, 0.6) });
  p.extrusion({ forma: planta, agujeros: [dentro], fondo: H + y0 * -1 - 0.08, en: [0, 0.08, 0], gira: [-90, 0, 0], color: o.color });
  p.extrusion({ forma: planta.map(([x, z]) => [x * 1.01, z * 1.02]), agujeros: [dentro], fondo: 0.04, en: [0, y0 + H, 0], gira: [-90, 0, 0], color: tono(o.color, 1.25) });   // regala clara
  p.caja({ tam: [0.06, 0.05, B * 0.86], en: [-L * 0.1, 0.38, 0], color: o.color2 });   // bancos
  p.caja({ tam: [0.06, 0.05, B * 0.7], en: [L * 0.16, 0.38, 0], color: o.color2 });
  p.caja({ tam: [L * 0.9, 0.05, 0.06], en: [0, y0 + H * 0.45, B / 2 + 0.005], color: '#e9d7b0' });   // franja clara en el costado
  // remo apoyado en el costado cercano: pala fuera, caña hacia dentro
  const r = p.parte('remo', { en: [-L * 0.02, y0 + H + 0.1, B / 2 + 0.02], gira: [0, 25, 8] });
  r.cilindro({ radio: 0.025, alto: 1.9, en: [0, 0, 0], gira: [0, 0, 90], centro: true, lados: 6, color: '#8a5a33' });
  r.caja({ tam: [0.5, 0.03, 0.17], en: [1.0, 0, 0], centro: true, color: '#e8c98a' });
  r.cilindro({ radio: 0.04, alto: 0.1, en: [-0.9, 0, 0], gira: [0, 0, 90], centro: true, lados: 6, color: '#5a3a1f' });
  return p.fin();
});
