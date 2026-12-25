// joyeria_lupa: lupa de joyero de latón (0,22 m) tumbada sobre un mostrador, con el cristal hacia arriba.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('joyeria_lupa', { mundo: 'comun', desc: 'Lupa de joyero con mango de latón (0,22 m), tumbada sobre una mesa. Mira a +Z.', op: { color: '#d9a830' } }, (o) => {
  const p = new Pieza('joyeria_lupa');
  p.cilindro({ radio: 0.055, alto: 0.014, lados: 16, en: [0, 0, 0.0], color: o.color });
  p.cilindro({ radio: 0.043, alto: 0.006, lados: 16, en: [0, 0.012, 0], color: '#bfe9ff', emite: '#9fd8ff', fuerza: 0.5, funde: true });
  p.cilindro({ radio: 0.011, alto: 0.12, lados: 8, en: [0, 0.011, 0.055 + 0.06], gira: [90, 0, 0], centro: true, color: '#5a2a14' });
  return p.fin();
});
