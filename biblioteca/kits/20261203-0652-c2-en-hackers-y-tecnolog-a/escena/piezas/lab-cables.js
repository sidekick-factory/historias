// Cables negros (y de colores) por el suelo. `trazos`: lista de caminos [[x, z], ...] en metros (con `en` = [0,0,0]).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('lab_cables', { mundo: 'actual', desc: 'Maraña de cables por el suelo siguiendo `trazos`.', op: { trazos: [[[0, 0], [1, 0.5], [2, 0]]], radio: 0.022, colores: ['#1c1c24', '#1c1c24', '#e23b3b', '#1c1c24', '#ffd23f'] } }, (o) => {
  const p = new Pieza('lab_cables');
  o.trazos.forEach((t, i) => p.tubo({ puntos: t.map(([x, z]) => [x, o.radio + 0.004, z]), radio: o.radio, lados: 6, color: o.colores[i % o.colores.length], tapas: true }));
  return p.fin();
});
