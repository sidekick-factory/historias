// Cocina de fogones con horno, de esmalte de color, con su panel de mandos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_fogon', {
  mundo: 'comun',
  desc: 'Cocina de cuatro fuegos con horno (0,76 × 0,9 m, 0,64 de fondo; la encimera a 0,9). El frente mira a +Z; trasera en z = −0,32. Panel trasero con reloj.',
  op: { color: '#3d6fe0', ancho: 0.76 },
}, (o) => {
  const p = new Pieza('cocina_fogon');
  const W = o.ancho, D = 0.64, H = 0.9, z = D / 2;
  p.caja({ tam: [W, H - 0.1, D], en: [0, 0.1, 0], color: o.color });
  p.caja({ tam: [W - 0.06, 0.1, D - 0.06], en: [0, 0, -0.02], color: '#2f3340' });
  // horno: puerta con ventana y tirador
  p.caja({ tam: [W - 0.1, 0.5, 0.03], en: [0, 0.16, z], color: '#f3efe6' });
  p.caja({ tam: [W - 0.28, 0.24, 0.01], en: [0, 0.26, z + 0.03], color: '#2a2d3e' });
  p.caja({ tam: [0.1, 0.03, 0.006], en: [-0.12, 0.43, z + 0.036], color: '#6e7fa0', tinta: false, sombra: false });
  p.cilindro({ radio: 0.014, alto: W - 0.2, en: [-(W - 0.2) / 2, 0.6, z + 0.06], gira: [0, 0, -90], lados: 8, color: '#e9eef5' });
  // mandos
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.026, alto: 0.03, en: [-0.27 + i * 0.18, 0.78, z], gira: [90, 0, 0], lados: 12, color: '#f3efe6' });
  // encimera de fuegos
  p.caja({ tam: [W, 0.025, D], en: [0, H - 0.025, 0], color: '#2b2e3a' });
  for (const [x, zz, r] of [[-0.18, 0.13, 0.085], [0.18, 0.13, 0.07], [-0.18, -0.15, 0.07], [0.18, -0.15, 0.085]]) {
    p.cilindro({ radio: r, alto: 0.02, en: [x, H, zz], lados: 16, color: '#4a4d5e' });
    p.cilindro({ radio: r * 0.45, alto: 0.026, en: [x, H, zz], lados: 12, color: '#1d1f28', funde: true });
  }
  // panel trasero con reloj
  p.caja({ tam: [W, 0.2, 0.05], en: [0, H, -z + 0.025], color: o.color });
  p.cilindro({ radio: 0.055, alto: 0.01, en: [0, H + 0.1, -z + 0.05], gira: [90, 0, 0], lados: 16, color: '#fff9ea' });
  return p.fin();
});
