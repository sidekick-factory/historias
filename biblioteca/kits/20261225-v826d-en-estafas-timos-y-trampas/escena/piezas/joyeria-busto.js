// joyeria_busto: busto de terciopelo (0,45 m) sobre peana, con un collar de oro y gemas que brillan (0,25 m de pecho). Mira a +Z.
import { Pieza, registrar, util } from '../motor/src/motor.js';

const ORO = '#e0b030';
registrar('joyeria_busto', { mundo: 'comun', desc: 'Busto de terciopelo con collar de oro y gemas (0,5 m de alto) para vitrinas y mostradores.', op: { color: '#2a3fae', gema: '#ff2d55', alto: 0.5 } }, (o) => {
  const p = new Pieza('joyeria_busto');
  const k = o.alto / 0.5;
  p.cilindro({ radio: 0.11, radio2: 0.09, alto: 0.04, lados: 14, color: '#3a1408' });
  p.torno({ perfil: [[0.0, 0.04], [0.1, 0.05], [0.13, 0.12], [0.135, 0.2], [0.09, 0.26], [0.05, 0.3], [0.055, 0.4], [0.0, 0.43]].map(([r, y]) => [r * k, y * k]), lados: 14, color: o.color });
  const pts = [[-0.13, 0.22, 0.04], [-0.1, 0.17, 0.1], [0, 0.145, 0.125], [0.1, 0.17, 0.1], [0.13, 0.22, 0.04]].map(([x, y, z]) => [x * k, y * k, z * k]);
  p.tubo({ puntos: pts, radio: 0.007, color: ORO, emite: '#ffd26a', fuerza: 0.6 });
  p.cilindro({ radio: 0.004, radio2: 0.026, alto: 0.04, lados: 6, en: [0, 0.09 * k, 0.13 * k], plana: true, color: o.gema, emite: o.gema, fuerza: 2.0 });
  p.cilindro({ radio: 0.026, radio2: 0.014, alto: 0.016, lados: 6, en: [0, 0.13 * k, 0.13 * k], plana: true, color: util.mezclaColor(o.gema, '#ffffff', 0.45), emite: o.gema, fuerza: 2.2, funde: true });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.014, en: [sx * 0.07 * k, 0.155 * k, 0.115 * k], lados: 6, color: '#ffffff', emite: '#ffffff', fuerza: 2.0 });
  return p.fin();
});
