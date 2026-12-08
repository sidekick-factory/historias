// Cables telefónicos tendidos por el suelo (pegados, a 1 cm) desde un punto de origen hasta otro, con su curva.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_cables', {
  mundo: 'actual',
  desc: 'Haz de 4 cables de teléfono de colores sobre el suelo. `desde` y `hasta` son [x, z] locales; `curva` los abomba.',
  op: { desde: [0, 0], hasta: [0, 3], curva: 0.8, colores: ['#ff3b4e', '#ffd21f', '#35d0ff', '#1d1d28'] },
}, (o) => {
  const p = new Pieza('centralita_cables');
  o.colores.forEach((col, i) => {
    const [x0, z0] = o.desde, [x1, z1] = o.hasta;
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
    const pts = [];
    for (let s = 0; s <= 6; s++) {
      const u = s / 6, b = Math.sin(u * Math.PI) * o.curva + Math.sin(u * 9 + i * 1.7) * 0.05 + (i - 1.5) * 0.07;
      pts.push([x0 + dx * u + nx * b, 0.013, z0 + dz * u + nz * b]);
    }
    p.tubo({ puntos: pts, radio: 0.013, color: col, tramos: 40, lados: 6, tinta: false });
  });
  return p.fin();
});
