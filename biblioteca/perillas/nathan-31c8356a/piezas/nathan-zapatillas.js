// Par de zapatillas de deporte tiradas en el suelo, de unos 0,28 m cada una (puntera hacia +Z).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('nathan_zapatillas', {
  mundo: 'comun',
  desc: 'Par de zapatillas de deporte tiradas, punteras hacia +Z.',
  op: { color: '#e23b3b', suela: '#fff6dc', cordon: '#ffffff' },
}, (o) => {
  const p = new Pieza('nathan_zapatillas');
  [[-0.1, 0, 0], [0.12, 0.03, 18]].forEach(([x, z, giro], i) => {
    const s = p.parte('z' + i, { en: [x, 0, z], gira: [0, giro, 0] });
    s.caja({ tam: [0.1, 0.035, 0.28], en: [0, 0.005, 0], color: o.suela });
    s.caja({ tam: [0.095, 0.06, 0.2], en: [0, 0.04, 0.03], color: o.color });
    s.caja({ tam: [0.09, 0.09, 0.09], en: [0, 0.04, -0.09], color: o.color, funde: true });
    s.caja({ tam: [0.06, 0.03, 0.08], en: [0, 0.1, -0.09], color: '#3a1a22' });
    s.caja({ tam: [0.07, 0.012, 0.09], en: [0, 0.1, 0.06], color: o.cordon, funde: true, tinta: false });
  });
  return p.fin();
});
