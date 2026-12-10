import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('velero_dos_mastiles', { mundo: 'comun', desc: 'Velero grande de dos mástiles, de costado (15 m de eslora, cubierta a 1,6 m).', op: { casco: '#1f3a78', vela: '#f4e6c4' } }, (o) => {
  const p = new Pieza('velero');
  p.caja({ tam: [15, 1.9, 3.4], en: [0, -0.3, 0], color: o.casco });
  p.caja({ tam: [15.2, 0.12, 3.6], en: [0, 1.5, 0], color: '#e8892b' });
  p.caja({ tam: [15.2, 0.25, 0.1], en: [0, 0.7, 1.72], color: '#f0b030' });
  p.caja({ tam: [3, 1.2, 3.2], en: [-6, 1.6, 0], color: '#8a4b22' });
  p.caja({ tam: [2.4, 0.5, 2.2], en: [7.7, 1.2, 0], color: o.casco });
  p.cilindro({ radio: 0.07, alto: 3, en: [8, 1.7, 0], gira: [0, 0, -60], color: '#6a3b1a' });
  for (const [x, h] of [[-2.2, 9.5], [2.8, 10.5]]) {
    p.cilindro({ radio: 0.16, alto: h, en: [x, 1.6, 0], color: '#6a3b1a' });
    p.caja({ tam: [4.6, 0.14, 0.14], en: [x, 1.6 + h * 0.8, 0.3], color: '#6a3b1a' });
    p.caja({ tam: [4.4, h * 0.5, 0.08], en: [x, 1.6 + h * 0.3, 0.3], color: o.vela });
    p.caja({ tam: [4.6, 0.14, 0.14], en: [x, 1.6 + h * 0.28, 0.3], color: '#6a3b1a' });
  }
  p.caja({ tam: [0.9, 0.5, 0.05], en: [2.8, 11.2, 0], color: '#e8472b' });
  return p.fin();
});
