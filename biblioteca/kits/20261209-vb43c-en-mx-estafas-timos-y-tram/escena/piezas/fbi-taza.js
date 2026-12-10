// Taza de café grande de sobremesa (0,2 m), blanca con franja azul. El origen es el centro de la base.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('fbi_taza', { mundo: 'comun', desc: 'Taza de café grande (0,2 m) con asa.', op: { color: '#f6f3ea', franja: '#2a57c9', tam: 1 } }, (o) => {
  const p = new Pieza('fbi_taza');
  const s = o.tam;
  p.torno({ perfil: [[0.001, 0], [0.07 * s, 0], [0.09 * s, 0.17 * s], [0.095 * s, 0.2 * s], [0.082 * s, 0.2 * s], [0.001, 0.19 * s]], lados: 14, color: o.color });
  p.cilindro({ radio: 0.0925 * s, alto: 0.04 * s, radio2: 0.09 * s, lados: 14, en: [0, 0.1 * s, 0], color: o.franja, tinta: false });
  p.cilindro({ radio: 0.08 * s, alto: 0.004, lados: 14, en: [0, 0.185 * s, 0], color: '#3a1d10', tinta: false });
  p.tubo({ puntos: [[0.09 * s, 0.17 * s, 0], [0.16 * s, 0.15 * s, 0], [0.16 * s, 0.07 * s, 0], [0.08 * s, 0.04 * s, 0]], radio: 0.014 * s, lados: 6, color: o.color });
  return p.fin();
});
