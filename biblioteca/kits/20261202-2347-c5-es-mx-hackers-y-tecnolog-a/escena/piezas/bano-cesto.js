// Cesto de la ropa de mimbre con ropa asomando. Base en y = 0.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('bano_cesto', { mundo: 'comun', desc: 'Cesto de ropa de mimbre (0,6 m) con una camiseta asomando.',
  op: { alto: 0.6, color: '#d9a66a', ropa: '#3d7fd9' } }, (o) => {
  const p = new Pieza('bano_cesto');
  p.cilindro({ radio: 0.2, radio2: 0.24, alto: o.alto, lados: 18, textura: tex.paja({ color: o.color }) });
  p.cilindro({ radio: 0.25, alto: 0.04, lados: 18, en: [0, o.alto - 0.02, 0], color: o.color });
  p.esfera({ radio: 0.16, achata: 0.6, en: [0.03, o.alto, 0.02], color: o.ropa });
  p.caja({ tam: [0.14, 0.24, 0.03], en: [0.12, o.alto - 0.18, 0.22], gira: [10, 0, -14], color: o.ropa });
  return p.fin();
});
