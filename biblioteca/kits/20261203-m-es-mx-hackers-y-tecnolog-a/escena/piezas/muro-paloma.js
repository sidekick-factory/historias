// muro_paloma: paloma de plaza (0,3 m) posada, de perfil mirando a +X (usa `gira: 180` para que mire a −X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('muro_paloma', {
  mundo: 'comun',
  desc: 'Paloma gris posada (0,3 m), mira a +X.',
  op: { color: '#8e97b8', cuello: '#6fc2a4' },
}, (o) => {
  const p = new Pieza('muro_paloma');
  p.esfera({ radio: 0.11, achata: 0.8, en: [0, 0.15, 0], color: o.color });
  p.caja({ tam: [0.14, 0.02, 0.07], centro: true, en: [-0.16, 0.17, 0], gira: [0, 0, 12], color: '#5f678a' });
  p.esfera({ radio: 0.06, en: [0.09, 0.26, 0], color: o.cuello });
  p.esfera({ radio: 0.05, en: [0.13, 0.31, 0], color: o.color });
  p.cilindro({ radio: 0.014, radio2: 0, alto: 0.05, gira: [0, 0, -90], centro: true, en: [0.19, 0.31, 0], color: '#f2c230', tinta: false });
  p.cilindro({ radio: 0.008, alto: 0.07, en: [0.01, 0.0, 0.03], color: '#d9647a', tinta: false });
  p.cilindro({ radio: 0.008, alto: 0.07, en: [0.01, 0.0, -0.03], color: '#d9647a', tinta: false });
  return p.fin();
});
function tonoCola(c) { return '#5f678a'; }
