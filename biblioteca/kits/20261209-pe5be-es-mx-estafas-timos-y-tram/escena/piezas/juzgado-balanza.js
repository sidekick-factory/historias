// Plató «juzgado»: tapiz rojo con la balanza de la justicia en oro. `en` = la barra (arriba); la tela cuelga `alto` m.
// Espalda en z = 0, mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado-balanza', {
  mundo: 'comun',
  desc: 'Tapiz rojo colgado de una barra dorada, con borde de oro y una gran balanza dorada en relieve.',
  op: { ancho: 2.8, alto: 3.3, color: '#b3202c', oro: '#f2c230' },
}, (o) => {
  const p = new Pieza('juzgado-balanza');
  const W = o.ancho, H = o.alto, O = o.oro;
  // barra y remates
  p.cilindro({ radio: 0.05, alto: W + 0.5, lados: 10, en: [0, 0, 0.12], gira: [0, 0, 90], centro: true, color: O });
  for (const sx of [-1, 1]) p.esfera({ radio: 0.1, en: [sx * (W / 2 + 0.28), 0, 0.12], color: O });
  // tela con borde y punta abajo
  p.caja({ tam: [W, H, 0.04], en: [0, -H, 0.06], color: o.color });
  for (const sx of [-1, 1]) p.caja({ tam: [0.1, H - 0.1, 0.02], en: [sx * (W / 2 - 0.15), -H + 0.05, 0.09], color: O, tinta: false });
  p.caja({ tam: [W - 0.2, 0.1, 0.02], en: [0, -0.3, 0.09], color: O, tinta: false });
  p.caja({ tam: [W - 0.2, 0.1, 0.02], en: [0, -H + 0.15, 0.09], color: O, tinta: false });
  for (let i = 0; i < 7; i++) p.cilindro({ radio: 0.07, radio2: 0, alto: 0.22, lados: 4, en: [-W / 2 + 0.2 + i * (W - 0.4) / 6, -H - 0.22, 0.06], color: O });
  // la balanza
  const y0 = -H + 0.45, z = 0.11;
  p.caja({ tam: [0.9, 0.1, 0.05], en: [0, y0, z], color: O });
  p.caja({ tam: [0.5, 0.12, 0.05], en: [0, y0 + 0.1, z], color: O, funde: true });
  p.caja({ tam: [0.1, 1.9, 0.05], en: [0, y0 + 0.2, z], color: O, funde: true });
  p.esfera({ radio: 0.13, en: [0, y0 + 2.18, z], color: O });
  const yb = y0 + 1.85;
  p.caja({ tam: [1.9, 0.08, 0.05], en: [0, yb, z], color: O });
  for (const sx of [-1, 1]) {
    const x = sx * 0.9;
    p.esfera({ radio: 0.06, en: [x, yb + 0.04, z], color: O });
    p.tubo({ puntos: [[x, yb, z + 0.01], [x - 0.28, yb - 0.75, z + 0.01]], radio: 0.015, color: O });
    p.tubo({ puntos: [[x, yb, z + 0.01], [x + 0.28, yb - 0.75, z + 0.01]], radio: 0.015, color: O });
    p.cilindro({ radio: 0.36, radio2: 0.2, alto: 0.16, lados: 18, en: [x, yb - 0.9, z + 0.02], gira: [180, 0, 0], centro: true, color: O });
  }
  return p.fin();
});
