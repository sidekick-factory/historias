// Plató «juzgado»: la tarimita de pruebas del centro de la sala (1,5 × 1,2 m, 0,14 de alto) con paño granate y cuatro
// postes de latón con cordón (a los lados y detrás: el frente queda libre). La caja va encima, en y = 0,14.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('juzgado-pruebas', {
  mundo: 'comun',
  desc: 'Tarimita baja de pruebas con paño granate y postes de latón con cordón rojo.',
  op: { ancho: 1.5, fondo: 1.2, alto: 0.14, color: '#6e3e1e', pano: '#6a1a2a', cordon: true },
}, (o) => {
  const p = new Pieza('juzgado-pruebas');
  const W = o.ancho, D = o.fondo, A = o.alto;
  p.caja({ tam: [W, A - 0.02, D], en: [0, 0.01, 0], color: o.color });
  p.caja({ tam: [W - 0.1, 0.02, D - 0.1], en: [0, A - 0.01, 0], color: o.pano, funde: true });
  if (o.cordon) {
    const X = W / 2 + 0.25, Z = D / 2 + 0.2, Y = 0.88;
    const postes = [[-X, Z], [-X, -Z], [X, -Z], [X, Z]];
    for (const [x, z] of postes) {
      p.cilindro({ radio: 0.14, alto: 0.04, lados: 16, en: [x, 0.01, z], color: '#c9962f' });
      p.cilindro({ radio: 0.03, alto: 0.86, lados: 8, en: [x, 0.05, z], color: '#e0b23a', funde: true });
      p.esfera({ radio: 0.06, en: [x, 0.93, z], color: '#e0b23a' });
    }
    for (let i = 0; i < 3; i++) {
      const [x0, z0] = postes[i], [x1, z1] = postes[i + 1];
      p.tubo({ puntos: [[x0, Y, z0], [(x0 + x1) / 2, Y - 0.2, (z0 + z1) / 2], [x1, Y, z1]], radio: 0.025, curva: true, color: '#c0222e' });
    }
  }
  return p.fin();
});
