// banco · perchero de pie con gabardina, bombín y paraguas (rompe las líneas rectas del despacho).
import { Pieza, registrar, util } from '../motor/src/motor.js';

registrar('banco-perchero', {
  mundo: 'comun',
  desc: 'Perchero de pie de madera (1,85 m) con una gabardina, un bombín arriba y un paraguas apoyado.',
  op: { color: '#6b3a1e', abrigo: '#d9a23a', sombrero: '#3a2a22', paraguas: '#1f6f8b' },
}, (o) => {
  const p = new Pieza('banco-perchero');
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; p.tubo({ puntos: [[0, 0.22, 0], [Math.cos(a) * 0.32, 0.02, Math.sin(a) * 0.32]], radio: 0.025, lados: 6, curva: false, color: o.color }); }
  p.cilindro({ radio: 0.03, alto: 1.8, lados: 8, en: [0, 0.02, 0], color: o.color });
  p.esfera({ radio: 0.05, en: [0, 1.84, 0], lados: 8, color: util.tono(o.color, 1.2) });
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.78; p.tubo({ puntos: [[0, 1.6, 0], [Math.cos(a) * 0.16, 1.7, Math.sin(a) * 0.16]], radio: 0.015, lados: 5, curva: false, color: o.color }); }
  // gabardina colgada
  p.cilindro({ radio: 0.12, radio2: 0.26, alto: 1.05, lados: 10, en: [0.04, 0.5, 0.1], escala: [1, 1, 0.55], color: o.abrigo });
  p.cilindro({ radio: 0.07, radio2: 0.12, alto: 0.1, lados: 10, en: [0.04, 1.55, 0.1], escala: [1, 1, 0.55], color: util.tono(o.abrigo, 0.85) });
  p.caja({ tam: [0.04, 0.9, 0.01], en: [0.04, 0.55, 0.18], color: util.tono(o.abrigo, 0.7), funde: true, tinta: false });
  // bombín
  p.cilindro({ radio: 0.16, alto: 0.02, lados: 14, en: [-0.12, 1.66, 0], gira: [0, 0, 18], color: o.sombrero });
  p.esfera({ radio: 0.11, media: true, en: [-0.12, 1.67, 0], gira: [0, 0, 18], lados: 12, color: o.sombrero });
  // paraguas apoyado
  p.cilindro({ radio: 0.015, radio2: 0.065, alto: 0.75, lados: 8, en: [0.3, 0.06, 0.12], gira: [0, 0, 10], color: o.paraguas });
  p.tubo({ puntos: [[0.17, 0.82, 0.12], [0.16, 0.92, 0.12], [0.21, 0.96, 0.12], [0.24, 0.9, 0.12]], radio: 0.012, lados: 5, color: '#5b3a29' });
  return p.fin();
});
