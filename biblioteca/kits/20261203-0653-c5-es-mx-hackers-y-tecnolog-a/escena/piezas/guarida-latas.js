// Latas de refresco aplastadas y de pie, para escritorios y suelos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('guarida_latas', { mundo: 'actual', desc: 'Grupo de n latas de refresco (12 cm) de colores, unas de pie y otras tumbadas.', op: { n: 4, semilla: 1, colores: ['#22c7e8', '#e83fa0', '#7be04a', '#f2f2f6'] } }, (o) => {
  const p = new Pieza('guarida_latas');
  for (let i = 0; i < o.n; i++) {
    const c = o.colores[(i + o.semilla) % o.colores.length];
    const x = (i - (o.n - 1) / 2) * 0.1 + (((i * 7 + o.semilla) % 5) - 2) * 0.012;
    const z = (((i * 3 + o.semilla) % 4) - 1.5) * 0.06;
    if ((i + o.semilla) % 3 === 2) {
      p.cilindro({ radio: 0.032, alto: 0.12, lados: 10, gira: [0, 20 + i * 40, 90], centro: true, en: [x, 0.032, z], color: c });
    } else {
      p.cilindro({ radio: 0.032, alto: 0.12, lados: 10, en: [x, 0, z], color: c });
      p.cilindro({ radio: 0.029, alto: 0.008, lados: 10, en: [x, 0.12, z], color: '#d0d4de', funde: true });
      p.cilindro({ radio: 0.033, alto: 0.03, lados: 10, en: [x, 0.04, z], color: '#ffffff', funde: true });
    }
  }
  return p.fin();
});
