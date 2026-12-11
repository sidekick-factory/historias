// Maraña de cables negros y blancos por el suelo, de una regleta a la mesa.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('piso_cables', {
  mundo: 'comun',
  desc: 'Maraña de cables (negro, blanco, azul) tirados por el suelo en unos 1,2 × 0,8 m, con una regleta y su piloto. Pegada al suelo.',
  op: { color: '#1f2230' },
}, (o) => {
  const p = new Pieza('piso_cables');
  const cab = (pts, c) => p.tubo({ puntos: pts.map(([x, z]) => [x, 0.012, z]), radio: 0.009, color: c, lados: 6, curva: true });
  cab([[-0.6, 0.1], [-0.3, 0.3], [0.0, 0.0], [0.3, 0.25], [0.6, -0.1]], o.color);
  cab([[-0.6, 0.1], [-0.35, -0.2], [-0.05, -0.3], [0.2, -0.05], [0.5, 0.2]], '#eceef4');
  cab([[-0.5, 0.0], [-0.1, 0.15], [0.15, 0.35], [0.4, 0.3]], '#3d7fd9');
  p.caja({ tam: [0.36, 0.035, 0.07], en: [0.6, 0, -0.1], gira: [0, 20, 0], color: '#eceef4' });
  p.caja({ tam: [0.025, 0.012, 0.025], en: [0.72, 0.035, -0.12], gira: [0, 20, 0], emite: '#ff3b30', fuerza: 3, tinta: false });
  return p.fin();
});
