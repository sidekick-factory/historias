// Mando de consola de atrezo (0,3 m), tumbado en el suelo o sobre un mueble, con botones de colores. `en` = su base.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('habitacion_mando', { mundo: 'comun', desc: 'Mando de consola de 0,3 m tumbado, con cable opcional.', op: { color: '#2b2f4a', cable: true } }, (o) => {
  const p = new Pieza('habitacion_mando');
  p.caja({ tam: [0.3, 0.05, 0.16], en: [0, 0, 0], color: o.color });
  p.caja({ tam: [0.08, 0.05, 0.12], en: [-0.15, 0, 0.04], gira: [0, 0, 0], color: o.color, funde: true });
  p.caja({ tam: [0.08, 0.05, 0.12], en: [0.15, 0, 0.04], color: o.color, funde: true });
  p.caja({ tam: [0.07, 0.012, 0.02], en: [-0.08, 0.05, 0], color: '#e8e8f4', funde: true });
  p.caja({ tam: [0.02, 0.012, 0.07], en: [-0.08, 0.05, 0], color: '#e8e8f4', funde: true });
  [['#ff4d6d', 0.05, 0.04], ['#3de0ff', 0.09, 0], ['#ffd23f', 0.05, -0.04], ['#3dff9b', 0.01, 0]].forEach(([c, x, z]) =>
    p.cilindro({ radio: 0.014, alto: 0.012, en: [0.08 + x - 0.03, 0.05, z], color: c, lados: 8, funde: true }));
  if (o.cable) p.tubo({ puntos: [[0, 0.02, -0.08], [0.1, 0.01, -0.3], [-0.1, 0.01, -0.5], [0.05, 0.01, -0.8]], radio: 0.008, lados: 5, color: '#111', tapas: false });
  return p.fin();
});
