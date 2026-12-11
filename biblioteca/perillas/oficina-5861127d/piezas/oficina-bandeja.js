// Bandeja de entrada de oficina con papeles (para sobre un escritorio). Mira a +Z.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_bandeja', {
  mundo: 'comun',
  desc: 'Dos bandejas apiladas con papeles y un bote de lápices (0,3 m).',
  op: { color: '#2b2f3c', papel: '#fffdf4' },
}, (o) => {
  const p = new Pieza('oficina_bandeja');
  for (let i = 0; i < 2; i++) {
    const y = i * 0.1;
    p.caja({ tam: [0.32, 0.03, 0.24], en: [0, y, 0], color: o.color });
    p.caja({ tam: [0.32, 0.06, 0.02], en: [0, y, 0.11], color: o.color, funde: true });
    p.caja({ tam: [0.28, 0.025 + i * 0.012, 0.2], en: [0, y + 0.03, -0.01], gira: [0, i * 7 - 3, 0], color: o.papel });
  }
  p.caja({ tam: [0.28, 0.012, 0.2], en: [0.01, 0.185, 0], gira: [0, 9, 0], color: '#ffd23f' });
  p.cilindro({ radio: 0.04, alto: 0.12, lados: 10, en: [0.24, 0, 0], color: '#e23b3b' });
  for (let i = 0; i < 3; i++) p.cilindro({ radio: 0.005, alto: 0.07, lados: 5, en: [0.225 + i * 0.015, 0.12, 0], gira: [0, 0, i * 10 - 10], color: ['#ffd23f', '#3d7fd9', '#2c2e3a'][i], funde: true });
  return p.fin();
});
