// Fuente de agua de oficina con su garrafa azul boca abajo.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_dispensador', {
  mundo: 'actual',
  desc: 'Fuente de agua de oficina de 1,45 m: mueble claro con grifos y garrafa azul translúcida. Mira a +Z.',
  op: { color: '#eef0f2', agua: '#5fb3f0' },
}, (o) => {
  const p = new Pieza('fbi_dispensador');
  p.caja({ tam: [0.34, 0.95, 0.34], color: o.color });
  p.caja({ tam: [0.2, 0.05, 0.06], en: [0, 0.4, 0.19], color: tono(o.color, 0.7) });
  p.caja({ tam: [0.04, 0.05, 0.04], en: [-0.06, 0.72, 0.19], color: '#3d7fd9' });
  p.caja({ tam: [0.04, 0.05, 0.04], en: [0.06, 0.72, 0.19], color: '#e23b3b' });
  p.torno({ perfil: [[0.04, 0.95], [0.06, 1.0], [0.15, 1.06], [0.16, 1.32], [0.13, 1.42], [0.02, 1.45]], lados: 16, color: o.agua, emite: o.agua, fuerza: 0.12 });
  p.cilindro({ radio: 0.03, alto: 0.08, lados: 8, en: [0.22, 0.6, 0.1], color: '#f6f3ea' });
  return p.fin();
});
