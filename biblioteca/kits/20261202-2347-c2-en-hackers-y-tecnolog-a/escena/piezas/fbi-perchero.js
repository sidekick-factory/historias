// Perchero de pie con una gabardina y un sombrero de ala (fedora) colgados.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_perchero', {
  mundo: 'actual',
  desc: 'Perchero de pie de 1,85 m con una gabardina y un sombrero de ala colgados (la ropa cuelga hacia +Z).',
  op: { color: '#5b3420', abrigo: '#b89a6a', sombrero: '#4a4a58' },
}, (o) => {
  const p = new Pieza('fbi_perchero');
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; p.caja({ tam: [0.04, 0.04, 0.32], en: [Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14], gira: [0, -a * 180 / Math.PI + 90, 0], color: o.color }); }
  p.cilindro({ radio: 0.03, alto: 1.85, lados: 8, en: [0, 0.03, 0], color: o.color, funde: true });
  p.esfera({ radio: 0.045, en: [0, 1.9, 0], lados: 8, color: o.color, funde: true });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; p.tubo({ puntos: [[0, 1.7, 0], [Math.cos(a) * 0.12, 1.76, Math.sin(a) * 0.12], [Math.cos(a) * 0.18, 1.83, Math.sin(a) * 0.18]], radio: 0.014, lados: 5, color: o.color, funde: true }); }
  // gabardina: cuerpo con hombros, cuello y cinturón
  const c = o.abrigo;
  p.torno({ perfil: [[0.2, 0.62], [0.19, 0.9], [0.16, 1.25], [0.17, 1.45], [0.14, 1.6], [0.05, 1.7]], lados: 12, en: [0, 0, 0.14], escala: [1, 1, 0.55], color: c });
  p.caja({ tam: [0.36, 0.05, 0.06], en: [0, 1.2, 0.26], color: tono(c, 0.7), funde: true });
  p.caja({ tam: [0.06, 0.06, 0.02], en: [0, 1.195, 0.29], color: '#f2c230', funde: true });
  p.caja({ tam: [0.025, 0.95, 0.02], en: [0.03, 0.64, 0.255], gira: [-4, 0, 0], color: tono(c, 0.78), funde: true });
  p.extrusion({ forma: [[-0.13, 0], [0, -0.16], [0.13, 0]], fondo: 0.03, en: [0, 1.66, 0.26], gira: [-15, 0, 0], color: tono(c, 0.88) });
  // sombrero de ala en el otro gancho
  const s = o.sombrero;
  p.cilindro({ radio: 0.19, alto: 0.02, lados: 18, en: [-0.15, 1.78, -0.08], gira: [0, 0, 14], color: s });
  p.cilindro({ radio: 0.11, radio2: 0.09, alto: 0.12, lados: 14, en: [-0.15, 1.79, -0.08], gira: [0, 0, 14], color: s, funde: true });
  p.cilindro({ radio: 0.112, alto: 0.03, lados: 14, en: [-0.15, 1.8, -0.08], gira: [0, 0, 14], color: '#1c1c26', funde: true });
  return p.fin();
});
