// Plató fbi: perchero de pie con una gabardina colgada y un paraguas. Apoyado en y = 0.
import { Pieza, registrar } from '../motor/src/motor.js';
import { tono } from '../motor/src/util.js';

registrar('fbi_perchero', { mundo: 'actual', desc: 'Perchero de pie de madera (1,85 m) con gabardina beige colgada y paraguas negro apoyado.',
  op: { color: '#5a3220', gabardina: '#c9b48a', paraguas: '#2b2a3a' } }, (o) => {
  const p = new Pieza('fbi_perchero');
  for (let i = 0; i < 3; i++) { const a = i * 2.094; p.caja({ tam: [0.05, 0.05, 0.42], en: [Math.sin(a) * 0.17, 0, Math.cos(a) * 0.17], gira: i * 120, color: o.color }); }
  p.cilindro({ radio: 0.03, alto: 1.85, lados: 8, color: o.color });
  p.esfera({ radio: 0.05, en: [0, 1.87, 0], lados: 8, color: tono(o.color, 1.2) });
  for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.4; p.tubo({ puntos: [[0, 1.7, 0], [Math.sin(a) * 0.12, 1.74, Math.cos(a) * 0.12], [Math.sin(a) * 0.17, 1.82, Math.cos(a) * 0.17]], radio: 0.015, lados: 6, color: o.color }); }
  // gabardina colgada (de frente)
  p.extrusion({ forma: [[-0.13, 1.72], [0.13, 1.72], [0.3, 1.5], [0.27, 0.62], [-0.27, 0.62], [-0.3, 1.5]], fondo: 0.14, en: [0, 0, 0.12], color: o.gabardina });
  p.caja({ tam: [0.03, 1.0, 0.02], en: [0, 0.64, 0.195], color: tono(o.gabardina, 0.8), funde: true });
  p.caja({ tam: [0.5, 0.06, 0.03], en: [0, 1.04, 0.19], color: tono(o.gabardina, 0.75), funde: true });
  // paraguas apoyado
  p.cilindro({ radio: 0.07, radio2: 0.02, alto: 0.8, lados: 8, en: [0.3, 0.12, 0.05], gira: [0, 0, -8], color: o.paraguas });
  p.tubo({ puntos: [[0.27, 0.12, 0.05], [0.3, 0.02, 0.05], [0.36, 0.0, 0.05], [0.4, 0.05, 0.05]], radio: 0.012, lados: 6, color: '#6b3a22' });
  return p.fin();
});
