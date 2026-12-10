// Pila de papeles y carpetas de colores para una mesa (0,3 × 0,22 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('oficina_papeles', { mundo: 'comun', desc: 'Pila desordenada de papeles con dos carpetas de colores encima; para mesas.',
  op: { n: 7, colores: ['#e8b93a', '#d9534f', '#3d7fd9'] } }, (o) => {
  const p = new Pieza('oficina_papeles');
  let y = 0;
  for (let i = 0; i < o.n; i++) {
    const c = i < o.n - 2 ? '#f6f1e2' : o.colores[i % o.colores.length];
    p.caja({ tam: [0.3 - (i % 3) * 0.01, 0.012, 0.22], en: [((i * 7) % 5 - 2) * 0.006, y, ((i * 3) % 5 - 2) * 0.005], gira: [0, ((i * 11) % 9 - 4) * 1.5, 0], color: c });
    y += 0.012;
  }
  return p.fin();
});
