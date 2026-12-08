// Guarida: madeja de cables por el suelo (de colores, curvos: rompen las líneas rectas). `puntos` en metros relativos a
// `en`, a ras de suelo; cada cable sigue la lista con un pequeño desvío propio.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_cables', {
  mundo: 'comun',
  desc: 'Cables por el suelo: n cables de colores que siguen `puntos` ([[x, z], ...] relativos a `en`) con curvas. Radio 1,5 cm, pegados al suelo.',
  op: { puntos: [[0, 0], [0.6, 0.3], [1.2, 0.1], [1.8, 0.5]], n: 3, colores: ['#1d1f2a', '#f2c230', '#d62f2f'], radio: 0.016 },
}, (o) => {
  const p = new Pieza('guarida_cables');
  for (let k = 0; k < o.n; k++) {
    const d = (k - (o.n - 1) / 2) * 0.07;
    const pts = o.puntos.map(([x, z], i) => [x + (i % 2 ? d : -d) * 0.6, o.radio + 0.004, z + d + (i % 2 ? 0.05 : -0.03) * k]);
    p.tubo({ puntos: pts, radio: o.radio, curva: true, lados: 6, color: o.colores[k % o.colores.length], funde: k > 0 });
  }
  return p.fin();
});
