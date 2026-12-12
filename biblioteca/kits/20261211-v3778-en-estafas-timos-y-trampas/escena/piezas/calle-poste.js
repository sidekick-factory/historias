// Poste de la luz de carretera con travesaño y tres cables que cuelgan hasta el poste siguiente (a +X).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('calle_poste', {
  mundo: 'actual',
  desc: 'Poste de madera de 7,5 m con travesaño y aisladores; `vano` m a +X hasta el siguiente poste (los cables cuelgan y llegan hasta él, 0 = sin cables).',
  op: { alto: 7.5, vano: 14, color: '#6e4a2c', cable: '#1e2028' },
}, (o) => {
  const p = new Pieza('calle_poste');
  p.cilindro({ radio: 0.11, radio2: 0.09, alto: o.alto, lados: 10, color: o.color });
  const y = o.alto - 0.35;
  p.caja({ tam: [0.12, 0.12, 2.2], en: [0, y - 0.06, 0], color: o.color, funde: true });
  p.caja({ tam: [0.1, 0.1, 0.9], en: [0, y - 1.0, 0], gira: [0, 0, 0], color: o.color, funde: true });
  for (const z of [-0.9, 0, 0.9]) p.cilindro({ radio: 0.05, radio2: 0.04, alto: 0.2, lados: 8, en: [0, y, z], color: '#d9d4c4' });
  if (o.vano > 0) for (const z of [-0.9, 0, 0.9]) {
    const pts = [];
    for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push([k * o.vano, y + 0.2 - Math.sin(k * Math.PI) * 0.7, z]); }
    p.tubo({ puntos: pts, radio: 0.012, lados: 4, color: o.cable, tinta: false, sombra: false });
  }
  return p.fin();
});
