// Perchero de pie con chistera y abrigo (1,9 m), para la entrada de un café de 1849.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('cafe_perchero', { mundo: 'comun', desc: 'Perchero de pie de madera torneada con chistera y abrigo colgados (1,9 m).', op: { color: '#4a2a16', abrigo: '#8a2a3a', sombrero: '#1e1a24' } }, (o) => {
  const p = new Pieza('cafe_perchero');
  p.cilindro({ radio: 0.2, radio2: 0.07, alto: 0.1, lados: 10, en: [0, 0, 0], color: o.color });
  p.torno({ perfil: [[0.001, 0.1], [0.04, 0.1], [0.03, 0.5], [0.04, 0.6], [0.025, 1.4], [0.04, 1.62], [0.001, 1.66]], lados: 8, color: tono(o.color, 1.1) });
  for (const a of [0, 90, 180, 270]) p.tubo({ puntos: [[0, 1.55, 0], [Math.cos(a / 57.3) * 0.12, 1.62, Math.sin(a / 57.3) * 0.12], [Math.cos(a / 57.3) * 0.2, 1.72, Math.sin(a / 57.3) * 0.2]], radio: 0.014, lados: 5, color: '#c9962f' });
  // abrigo colgado de un brazo (a +X) y chistera en el de -X
  p.caja({ tam: [0.1, 0.8, 0.28], en: [0.2, 0.9, 0.02], color: o.abrigo });
  p.caja({ tam: [0.14, 0.18, 0.3], en: [0.2, 1.62, 0.02], color: tono(o.abrigo, 1.1) });
  p.cilindro({ radio: 0.14, alto: 0.015, lados: 12, en: [-0.2, 1.72, 0], color: o.sombrero });
  p.cilindro({ radio: 0.095, radio2: 0.085, alto: 0.2, lados: 12, en: [-0.2, 1.735, 0], color: o.sombrero });
  return p.fin();
});
