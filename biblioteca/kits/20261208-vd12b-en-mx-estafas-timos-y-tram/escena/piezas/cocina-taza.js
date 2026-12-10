// Taza con su plato (para la mesa).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cocina_taza', {
  mundo: 'comun',
  desc: 'Taza de 0,1 m con plato y asa hacia +X.',
  op: { color: '#3d7fd9' },
}, (o) => {
  const p = new Pieza('cocina_taza');
  p.cilindro({ radio: 0.085, radio2: 0.075, alto: 0.012, lados: 18, color: '#fbf7ee' });
  p.cilindro({ radio: 0.045, radio2: 0.055, alto: 0.09, en: [0, 0.012, 0], lados: 16, color: o.color });
  p.cilindro({ radio: 0.048, alto: 0.004, en: [0, 0.098, 0], lados: 16, color: '#6b3a1a', funde: true, tinta: false });
  p.tubo({ puntos: [[0.05, 0.085, 0], [0.085, 0.07, 0], [0.085, 0.04, 0], [0.05, 0.03, 0]], radio: 0.009, color: o.color, lados: 6 });
  return p.fin();
});
