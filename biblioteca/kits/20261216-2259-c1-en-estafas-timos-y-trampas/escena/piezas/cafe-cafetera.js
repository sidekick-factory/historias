// Cafetera de peltre con pico y asa de madera (0,26 m) para la mesa de un café de 1849. El pico mira a -X.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('cafe_cafetera', { mundo: 'comun', desc: 'Cafetera de metal con tapa, pico y asa (0,26 m); pico a -X.', op: { color: '#c9a24a', asa: '#4a2a16' } }, (o) => {
  const p = new Pieza('cafe_cafetera');
  p.torno({ perfil: [[0.001, 0], [0.07, 0], [0.085, 0.04], [0.075, 0.17], [0.055, 0.2], [0.001, 0.2]], lados: 14, color: o.color });
  p.cilindro({ radio: 0.052, radio2: 0.03, alto: 0.04, lados: 12, en: [0, 0.2, 0], color: tono(o.color, 1.12) });
  p.esfera({ radio: 0.02, en: [0, 0.255, 0], lados: 8, color: o.asa });
  p.tubo({ puntos: [[-0.075, 0.05, 0], [-0.14, 0.12, 0], [-0.15, 0.2, 0]], radio: 0.014, lados: 6, color: tono(o.color, 0.9) });
  p.tubo({ puntos: [[0.07, 0.18, 0], [0.14, 0.17, 0], [0.145, 0.08, 0], [0.08, 0.05, 0]], radio: 0.012, lados: 6, color: o.asa });
  return p.fin();
});
