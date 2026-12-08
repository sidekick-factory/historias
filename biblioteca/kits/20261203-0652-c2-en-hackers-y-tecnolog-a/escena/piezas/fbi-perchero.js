// Perchero de pie con gabardina beige y sombrero de ala (1,9 m). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_perchero', { mundo: 'comun', desc: 'Perchero de pie con gabardina y sombrero (1,9 m).', op: { abrigo: '#d9a84a', sombrero: '#5a3a24' } }, (o) => {
  const p = new Pieza('fbi_perchero');
  p.cilindro({ radio: 0.24, radio2: 0.2, alto: 0.05, lados: 14, color: '#2a1810' });
  p.cilindro({ radio: 0.035, alto: 1.85, lados: 8, color: '#3a2014' });
  p.esfera({ radio: 0.06, en: [0, 1.88, 0], color: '#c9962f' });
  for (const [x, y, z] of [[0.14, 1.62, 0], [-0.14, 1.62, 0], [0, 1.62, 0.14], [0, 1.62, -0.14]]) p.tubo({ puntos: [[0, y - 0.04, 0], [x, y, z], [x * 1.4, y + 0.1, z * 1.4]], radio: 0.015, lados: 5, color: '#c9962f', tinta: false });
  // gabardina
  p.caja({ tam: [0.5, 0.95, 0.2], en: [0, 0.68, 0.11], color: o.abrigo });
  p.caja({ tam: [0.54, 0.08, 0.22], en: [0, 1.26, 0.11], color: '#b98a35' });
  p.caja({ tam: [0.52, 0.05, 0.22], en: [0, 0.95, 0.12], color: '#7a4a1c', tinta: false });
  for (const sx of [-1, 1]) p.caja({ tam: [0.13, 0.82, 0.14], en: [sx * 0.31, 0.7, 0.1], color: o.abrigo, gira: [0, 0, sx * 4] });
  // sombrero
  p.cilindro({ radio: 0.3, alto: 0.025, lados: 18, en: [0, 1.93, 0], color: o.sombrero });
  p.cilindro({ radio: 0.16, radio2: 0.14, alto: 0.15, lados: 14, en: [0, 1.95, 0], color: o.sombrero });
  p.cilindro({ radio: 0.162, alto: 0.04, lados: 14, en: [0, 1.96, 0], color: '#d62f2f', tinta: false });
  return p.fin();
});
