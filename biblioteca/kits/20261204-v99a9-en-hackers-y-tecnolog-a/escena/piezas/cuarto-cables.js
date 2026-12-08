// Cables tirados por el suelo (pegados, 1 cm). `x0,z0` → `x1,z1` con una curva de lado.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('cuarto_cables', { mundo: 'actual', desc: 'Dos cables por el suelo con curvas.', op: { largo: 1.6, color: '#14121c', color2: '#2fe0c8' } }, (o) => {
  const p = new Pieza('cuarto_cables');
  const L = o.largo;
  p.tubo({ puntos: [[0, 0.012, 0], [L * 0.3, 0.012, 0.25], [L * 0.6, 0.012, -0.1], [L, 0.012, 0.15]], radio: 0.011, lados: 6, curva: true, color: o.color });
  p.tubo({ puntos: [[0.05, 0.012, 0.04], [L * 0.35, 0.012, -0.2], [L * 0.7, 0.012, 0.22], [L * 0.95, 0.012, -0.1]], radio: 0.009, lados: 6, curva: true, color: o.color2 });
  return p.fin();
});
