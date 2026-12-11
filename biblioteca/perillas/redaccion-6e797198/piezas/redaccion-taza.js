// Taza de café de oficina (para mesas).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('redaccion_taza', {
  mundo: 'comun',
  desc: 'Taza grande de 0,11 m con asa hacia +X, con café humeante (la base en y = 0).',
  op: { color: '#e2434b' },
}, (o) => {
  const p = new Pieza('redaccion_taza');
  p.cilindro({ radio: 0.05, radio2: 0.056, alto: 0.11, lados: 14, color: o.color });
  p.cilindro({ radio: 0.048, alto: 0.004, en: [0, 0.104, 0], lados: 14, color: '#4a2a14', funde: true, tinta: false });
  p.tubo({ puntos: [[0.052, 0.09, 0], [0.09, 0.08, 0], [0.09, 0.04, 0], [0.054, 0.025, 0]], radio: 0.01, color: o.color, lados: 6 });
  return p.fin();
});
