// Máquina de escribir de oficina con una hoja metida.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_maquina', {
  mundo: 'actual',
  desc: 'Máquina de escribir de 0,45 × 0,36 m con hoja metida y teclado; el teclado mira a +Z.',
  op: { color: '#4a6b5a' },
}, (o) => {
  const p = new Pieza('fbi_maquina');
  const c = o.color;
  p.extrusion({ forma: [[-0.18, 0], [0.18, 0], [0.18, 0.05], [0.0, 0.12], [-0.18, 0.13]], fondo: 0.42, bisel: 0.01, en: [0, 0.005, 0], gira: [0, -90, 0], color: c });
  p.cilindro({ radio: 0.04, alto: 0.5, centro: true, gira: [0, 0, 90], lados: 12, en: [0, 0.17, -0.1], color: '#2b2b33' });
  p.caja({ tam: [0.26, 0.24, 0.006], en: [0, 0.17, -0.12], gira: [-12, 0, 0], color: '#f8f6ee' });
  for (let f = 0; f < 3; f++) for (let k = 0; k < 9; k++) p.cilindro({ radio: 0.012, alto: 0.012, lados: 8, en: [(k - 4) * 0.034 + f * 0.01, 0.128 - (0.04 + f * 0.035) * 0.39, 0.04 + f * 0.035], color: '#f6f3ea' });
  p.caja({ tam: [0.2, 0.012, 0.025], en: [0, 0.07, 0.165], color: '#f6f3ea' });
  return p.fin();
});
