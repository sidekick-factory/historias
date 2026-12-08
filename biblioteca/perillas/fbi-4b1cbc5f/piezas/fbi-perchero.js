import { Pieza, registrar } from '../motor/src/motor.js';

// Perchero de pie de 1,8 m con una gabardina y un sombrero de fieltro colgados. Mira a +Z.
registrar('fbi_perchero', {
  mundo: 'comun',
  desc: 'Perchero de pie (1,8 m) con gabardina beige y sombrero de fieltro. Mira a +Z.',
  op: { madera: '#4a2817', gabardina: '#c9a05a', sombrero: '#3a3f66' },
}, (o) => {
  const p = new Pieza('fbi_perchero');
  p.cilindro({ radio: 0.22, radio2: 0.17, alto: 0.05, lados: 14, color: o.madera });
  p.cilindro({ radio: 0.03, radio2: 0.025, alto: 1.75, lados: 8, en: [0, 0.05, 0], color: o.madera });
  p.esfera({ radio: 0.05, en: [0, 1.82, 0], lados: 8, color: '#c9962f' });
  // ganchos
  for (let i = 0; i < 4; i++) {
    const a = i * 90 + 45;
    p.cilindro({ radio: 0.012, alto: 0.17, lados: 5, en: [0, 1.62, 0], gira: [0, a, 62], color: '#c9962f' });
  }
  // gabardina colgada del lado de la cámara
  p.caja({ tam: [0.44, 0.7, 0.09], en: [0.02, 0.85, 0.15], color: o.gabardina });
  p.caja({ tam: [0.5, 0.12, 0.1], en: [0.02, 1.5, 0.15], color: o.gabardina, funde: true });
  p.caja({ tam: [0.12, 0.58, 0.08], en: [-0.26, 0.93, 0.15], color: o.gabardina, gira: [0, 0, 6] });
  p.caja({ tam: [0.12, 0.58, 0.08], en: [0.3, 0.93, 0.15], color: o.gabardina, gira: [0, 0, -6] });
  p.caja({ tam: [0.04, 0.5, 0.012], en: [0.02, 0.9, 0.2], color: '#7a5a2c', tinta: false });
  p.caja({ tam: [0.44, 0.06, 0.10], en: [0.02, 0.8, 0.15], color: '#7a5a2c', tinta: false });
  // sombrero
  p.cilindro({ radio: 0.14, radio2: 0.11, alto: 0.11, lados: 14, en: [-0.02, 1.74, -0.1], gira: [0, 0, 8], color: o.sombrero });
  p.cilindro({ radio: 0.2, alto: 0.015, lados: 16, en: [-0.02, 1.73, -0.1], gira: [0, 0, 8], color: o.sombrero });
  p.cilindro({ radio: 0.142, alto: 0.03, lados: 14, en: [-0.02, 1.76, -0.1], gira: [0, 0, 8], color: '#c9272a', funde: false });
  return p.fin();
});
