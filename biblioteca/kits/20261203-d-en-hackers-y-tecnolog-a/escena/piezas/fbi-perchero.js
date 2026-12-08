// Plató fbi · perchero de pie con una gabardina y un sombrero colgados.
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('fbi_perchero', {
  mundo: 'comun',
  desc: 'Plató fbi: perchero de madera de 1,85 m con gabardina y sombrero colgados. Mira a +Z.',
  op: { color: '#5a3820', gabardina: '#c9b27e', sombrero: '#3a3340' },
}, (o) => {
  const p = new Pieza('fbi_perchero');
  for (let i = 0; i < 3; i++) { const a = (i / 3) * 360 + 30; p.caja({ tam: [0.05, 0.04, 0.34], en: [Math.sin(a * Math.PI / 180) * 0.15, 0, Math.cos(a * Math.PI / 180) * 0.15], gira: a, color: o.color }); }
  p.cilindro({ radio: 0.03, alto: 1.8, lados: 10, en: [0, 0.03, 0], color: o.color });
  p.esfera({ radio: 0.05, en: [0, 1.85, 0], color: o.color });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.6; p.tubo({ puntos: [[0, 1.7, 0], [Math.cos(a) * 0.12, 1.74, Math.sin(a) * 0.12], [Math.cos(a) * 0.17, 1.8, Math.sin(a) * 0.17]], radio: 0.012, color: o.color }); }
  // gabardina (cuelga por delante, hacia +Z)
  const g = o.gabardina;
  p.torno({ perfil: [[0.22, 0.62], [0.2, 0.9], [0.17, 1.3], [0.12, 1.58], [0.04, 1.66]], lados: 14, en: [0.02, 0, 0.11], escala: [1, 1, 0.55], color: g });
  p.caja({ tam: [0.04, 0.9, 0.02], en: [0.02, 0.66, 0.235], color: util.tono(g, 0.8), funde: true });
  p.caja({ tam: [0.3, 0.05, 0.02], en: [0.02, 1.05, 0.215], color: util.tono(g, 0.75), funde: true });
  for (const s of [-1, 1]) p.tubo({ puntos: [[s * 0.15, 1.5, 0.12], [s * 0.2, 1.2, 0.13], [s * 0.19, 0.85, 0.12]], radio: 0.05, color: util.tono(g, 0.92) });
  // sombrero en el gancho de arriba
  p.cilindro({ radio: 0.17, alto: 0.015, lados: 18, en: [-0.05, 1.83, 0.06], gira: [0, 0, -14], color: o.sombrero });
  p.cilindro({ radio: 0.1, radio2: 0.085, alto: 0.11, lados: 16, en: [-0.05, 1.84, 0.06], gira: [0, 0, -14], color: o.sombrero, funde: true });
  p.cilindro({ radio: 0.102, alto: 0.025, lados: 16, en: [-0.048, 1.845, 0.06], gira: [0, 0, -14], color: '#d62839', funde: true });
  return p.fin();
});
