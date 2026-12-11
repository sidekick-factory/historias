// Tres latas de refresco de colores (alto 0,12 m), una tumbada. Para mesas y suelos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('habitacion_latas', { mundo: 'comun', desc: 'Tres latas de refresco de colores (0,12 m).', op: { colores: ['#ff3d8b', '#3de0ff', '#7bff6b'] } }, (o) => {
  const p = new Pieza('habitacion_latas');
  const pos = [[0, 0, 0], [0.1, 0, 0.05], [-0.09, 0, 0.06]];
  pos.slice(0, 2).forEach(([x, , z], i) => {
    p.cilindro({ radio: 0.032, alto: 0.12, en: [x, 0, z], color: o.colores[i], lados: 10 });
    p.cilindro({ radio: 0.026, alto: 0.01, en: [x, 0.12, z], color: '#d8dae8', lados: 10, funde: true });
  });
  p.cilindro({ radio: 0.032, alto: 0.12, en: [-0.09, 0.032, 0.06], gira: [0, 0, 90], centro: true, color: o.colores[2], lados: 10 });
  return p.fin();
});
