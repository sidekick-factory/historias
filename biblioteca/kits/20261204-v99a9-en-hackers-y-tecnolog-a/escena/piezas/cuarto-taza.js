// Taza de café con asa y un poco de vaho (0,1 m). Para mesas.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_taza', { mundo: 'actual', desc: 'Taza de 10 cm con asa y café.', op: { color: '#f4f0ff', cafe: '#4a2a1a', gira: 0 } }, (o) => {
  const p = new Pieza('cuarto_taza');
  p.cilindro({ radio: 0.042, radio2: 0.048, alto: 0.095, lados: 14, color: o.color });
  p.cilindro({ radio: 0.039, alto: 0.004, lados: 14, en: [0, 0.09, 0], color: o.cafe, funde: true });
  p.tubo({ puntos: [[0.046, 0.075, 0], [0.085, 0.07, 0], [0.085, 0.03, 0], [0.043, 0.02, 0]], radio: 0.009, lados: 6, curva: true, color: o.color, funde: true });
  return p.fin();
});
