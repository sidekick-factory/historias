// Cable verde del rastreo tendido por el suelo de los racks hacia el centro de la sala (queda un cabo suelto con conector).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('lab_cable_rastreo', { mundo: 'comun', desc: 'Cable verde de rastreo por el suelo (de los racks al centro); el cabo suelto acaba en un conector.', op: { color: '#4dff7a', radio: 0.022 } }, (o) => {
  const p = new Pieza('lab_cable_rastreo');
  const pts = o.puntos || [[2.0, 0.04, -2.6], [1.5, 0.03, -2.2], [0.5, 0.03, -1.0], [-0.3, 0.03, -0.1], [-0.9, 0.03, 0.3], [-1.4, 0.03, 0.2]];
  p.tubo({ puntos: pts, radio: o.radio, lados: 8, color: o.color, emite: o.color, fuerza: 0.5, tapas: true });
  const f = pts[pts.length - 1];
  p.caja({ tam: [0.08, 0.04, 0.05], en: [f[0] - 0.05, 0.0, f[2] - 0.02], color: '#2f3340' });
  return p.fin();
});
