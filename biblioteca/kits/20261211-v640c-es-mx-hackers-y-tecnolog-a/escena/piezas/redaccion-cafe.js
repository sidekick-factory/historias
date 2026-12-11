// Rincón de café: mostrador con cafetera, tazas y botella de agua.
import { Pieza, registrar, tex } from '../motor/src/motor.js';

registrar('redaccion_cafe', {
  mundo: 'comun',
  desc: 'Mostrador de café de 1,6 m (0,9 de alto, frente a +Z) con cafetera de filtro, tazas colgadas y piloto verde.',
  op: { color: '#e9ebf0' },
}, (o) => {
  const p = new Pieza('redaccion_cafe');
  p.caja({ tam: [1.6, 0.86, 0.6], en: [0, 0, 0], color: '#4a4f5f' });
  p.caja({ tam: [1.64, 0.05, 0.64], en: [0, 0.86, 0], textura: tex.madera({ color: '#c79a66' }) });
  p.caja({ tam: [0.32, 0.4, 0.3], en: [-0.4, 0.91, -0.05], color: '#22242e' });
  p.caja({ tam: [0.34, 0.08, 0.32], en: [-0.4, 1.31, -0.05], color: '#b0b7c6' });
  p.cilindro({ radio: 0.07, alto: 0.18, en: [-0.4, 0.94, 0.12], lados: 12, color: '#cfeaff' });
  p.caja({ tam: [0.04, 0.04, 0.01], en: [-0.3, 1.12, 0.103], color: '#3dffb0', emite: '#3dffb0', fuerza: 2, tinta: false });
  p.cilindro({ radio: 0.09, alto: 0.34, en: [0.3, 0.91, 0.0], lados: 12, color: '#9ad0ff' });
  p.cilindro({ radio: 0.1, alto: 0.04, en: [0.3, 1.25, 0.0], lados: 12, color: '#3d7fd9' });
  const col = ['#e2434b', '#f6c32c', '#3d7fd9', '#fbf7ee'];
  for (let i = 0; i < 4; i++) p.cilindro({ radio: 0.04, radio2: 0.045, alto: 0.09, en: [0.55 + (i % 2) * 0.02, 0.91 + (i > 1 ? 0.1 : 0), -0.1 + (i % 2) * 0.12], lados: 10, color: col[i] });
  return p.fin();
});
