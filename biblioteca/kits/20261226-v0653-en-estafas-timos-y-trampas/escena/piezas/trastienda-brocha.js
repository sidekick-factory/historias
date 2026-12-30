// Brocha de pintor de brocha gorda: mango de madera, virola de lata y cerdas teñidas. Se apoya de pie en el suelo
// (0,32 m); con `gira: [0, 0, -25]` queda recostada en un cubo. Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('trastienda_brocha', {
  mundo: 'dinero',
  desc: 'Brocha gorda de pintor (0,32 m), con las cerdas teñidas de `pintura`; de pie o recostada en un cubo.',
  op: { largo: 0.34, pintura: '#15100d', mango: '#c9904f' },
}, (o) => {
  const p = new Pieza('trastienda_brocha');
  const L = o.largo;
  p.cilindro({ radio: 0.016, radio2: 0.011, alto: L * 0.62, lados: 8, en: [0, L * 0.38, 0], color: o.mango });
  p.cilindro({ radio: 0.028, alto: L * 0.1, lados: 8, en: [0, L * 0.28, 0], color: '#9aa4b2' });
  p.caja({ tam: [0.075, L * 0.28, 0.026], en: [0, 0, 0], color: '#e8dcc0' });
  p.caja({ tam: [0.075, L * 0.12, 0.026], en: [0, 0, 0], color: o.pintura, funde: true });
  return p.fin();
});
