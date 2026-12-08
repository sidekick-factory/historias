// Plató «laboratorio»: mazos de cables gruesos que serpentean por el suelo (rompen las líneas rectas del plató).
// `trazos`: [[[x, z], [x, z], ...], ...] en coordenadas de la pieza; van pegados al suelo.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('laboratorio_cables', {
  mundo: 'actual',
  desc: 'Cables gruesos por el suelo: `trazos` = listas de puntos [x, z]; `colores` se reparten entre ellos.',
  op: { trazos: [[[0, 0], [1, 0.5], [2, 0]]], colores: ['#2b2f3c', '#3a6fd8', '#e0e0e6', '#d63a4a'], radio: 0.025 },
}, (o) => {
  const p = new Pieza('laboratorio_cables');
  o.trazos.forEach((tr, i) => {
    p.tubo({ puntos: tr.map(([x, z]) => [x, o.radio + 0.004, z]), radio: o.radio, curva: true, lados: 7, color: o.colores[i % o.colores.length] });
  });
  return p.fin();
});
