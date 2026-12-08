// Taza de café con asa.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_taza', {
  mundo: 'actual',
  desc: 'Taza de café de 11 cm con asa a +X.',
  op: { color: '#f6f3ea', franja: '#2456c8', cafe: '#4a2a18' },
}, (o) => {
  const p = new Pieza('fbi_taza');
  p.cilindro({ radio: 0.045, alto: 0.11, lados: 14, color: o.color });
  p.cilindro({ radio: 0.046, alto: 0.02, lados: 14, en: [0, 0.06, 0], color: o.franja, funde: true });
  p.cilindro({ radio: 0.04, alto: 0.004, lados: 14, en: [0, 0.1, 0], color: o.cafe, funde: true });
  p.tubo({ puntos: [[0.04, 0.085, 0], [0.075, 0.075, 0], [0.075, 0.035, 0], [0.04, 0.03, 0]], radio: 0.009, lados: 6, color: o.color });
  return p.fin();
});
