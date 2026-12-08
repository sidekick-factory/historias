// Dos postes con cinta entre ellos (largo a lo largo de X), para formar una cola ordenada.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('porteria_cordon', {
  mundo: 'comun',
  desc: 'Cordón de cola: dos postes dorados y una cinta (largo en X).',
  op: { largo: 2.0, cinta: '#d6384a', poste: '#f2d64a' },
}, (o) => {
  const p = new Pieza('porteria_cordon');
  for (const s of [-1, 1]) {
    const x = s * o.largo / 2;
    p.cilindro({ radio: 0.17, alto: 0.03, en: [x, 0, 0], lados: 14, color: '#3a3f6a' });
    p.cilindro({ radio: 0.03, alto: 0.95, en: [x, 0.03, 0], lados: 8, color: o.poste });
    p.esfera({ radio: 0.055, en: [x, 1.0, 0], color: o.poste });
  }
  p.caja({ tam: [o.largo, 0.07, 0.015], en: [0, 0.76, 0], color: o.cinta });
  return p.fin();
});
