// Asta bandera del patio escolar con la bandera de México (plató «patio»): pedestal de dos escalones, mástil de 7 m y
// bandera de franjas verde, blanca y roja que ondea sola (partes.bandera). La bandera mira a +Z.
//   ['patio_asta', { en: [5, 0, -7], id: 'asta' }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('patio_asta', {
  mundo: 'comun',
  desc: 'Asta bandera de 7 m sobre pedestal con bandera de tres franjas (verde, blanca, roja) que ondea. partes.bandera.',
  op: { alto: 7, ancho: 2.1, colores: ['#1f9a52', '#fbf7ee', '#d42a35'] },
}, (o) => {
  const p = new Pieza('patio_asta');
  p.caja({ tam: [1.6, 0.25, 1.6], en: [0, 0, 0], color: '#d6d0c4' });
  p.caja({ tam: [1.0, 0.25, 1.0], en: [0, 0.25, 0], color: '#e7e2d8' });
  p.cilindro({ radio: 0.06, radio2: 0.04, alto: o.alto, en: [0, 0.5, 0], color: '#eef0f4', lados: 10 });
  p.esfera({ radio: 0.1, en: [0, o.alto + 0.55, 0], color: '#f6c32c' });
  const w = o.ancho, h = w * 4 / 7, f = w / 3, n = 4;
  const b = p.parte('bandera', { en: [0.05, o.alto + 0.4 - h / 2, 0] });
  // cada franja en dos tramos con un quiebro suave, para que parezca que ondea
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < n; j++) {
      const x = (i * f) + (j + 0.5) * (f / n);
      const z = Math.sin(x * 2.4) * 0.12;
      b.caja({ tam: [f / n + 0.004, h, 0.03], en: [x, -h / 2, z], gira: Math.cos(x * 2.4) * -16, color: o.colores[i], funde: j > 0 || i > 0 });
    }
  }
  b.esfera({ radio: h * 0.16, achata: 0.25, en: [w / 2, 0, Math.sin(w / 2 * 2.4) * 0.12 + 0.03], color: '#9a6535' });
  p.anima((t, g) => { const q = g.userData.partes.bandera; q.rotation.y = Math.sin(t * 1.7) * 0.12; q.rotation.z = Math.sin(t * 2.3) * 0.015; });
  return p.fin();
});
