// Maraña de cables de oficina por el suelo (teléfono, red y corriente) bajo una mesa. Pegados al suelo a 1,5 cm.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('soporte_cables', { mundo: 'actual', desc: 'Cables sueltos por el suelo (1,6 m de largo, a lo largo de X): negro, azul y naranja, con un par de curvas. Pegados al suelo.', op: { largo: 1.6, alto: 0.75 } }, (o) => {
  const p = new Pieza('soporte_cables');
  const L = o.largo, y = 0.016;
  const cs = ['#20222c', '#2f8fe0', '#ff7a3d'];
  cs.forEach((c, i) => {
    const k = i - 1;
    p.tubo({ puntos: [[-L / 2, y, k * 0.06], [-L * 0.2, y, k * 0.06 + 0.1], [L * 0.05, y, -k * 0.09], [L * 0.3, y, k * 0.12 - 0.04], [L / 2, y, k * 0.05 + 0.02]], radio: 0.011, curva: true, lados: 5, color: c, sombra: false });
  });
  // bajada desde el tablero (en la parte de atrás)
  p.tubo({ puntos: [[-L * 0.1, o.alto - 0.05, -0.2], [-L * 0.1, o.alto * 0.5, -0.22], [-L * 0.12, y, -0.1], [-L * 0.1, y, 0.0]], radio: 0.012, curva: true, lados: 5, color: '#20222c', sombra: false });
  return p.fin();
});
