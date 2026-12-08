// Montaña de fajos de billetes («lo que ya ofreciste»): ~1,25 m de ancho y 1,1 m de alto, base en y = 0.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono, azar } = util;

registrar('mente_montana', {
  mundo: 'dinero',
  desc: 'Montaña de fajos de billetes apilados en pirámide (1,25 x 1,1 m), con dos monedas encima.',
  op: { color: '#4fc46a', semilla: 3, escala: 1 },
}, (o) => {
  const p = new Pieza('mente_montana');
  const r = azar(o.semilla);
  const capas = [3, 3, 3, 2, 2, 2, 1, 1];
  const fx = 0.4, fy = 0.14, fz = 0.22;
  capas.forEach((n, j) => {
    for (let k = 0; k < n; k++) {
      for (const sz of [-1, 1]) {
        const x = (k - (n - 1) / 2) * (fx + 0.015) + r.entre(-0.03, 0.03);
        const z = sz * (fz / 2 + 0.01) + r.entre(-0.02, 0.02);
        const gira = r.entre(-9, 9);
        const c = (j + k + (sz > 0 ? 1 : 0)) % 3 === 0 ? tono(o.color, 0.86) : o.color;
        p.caja({ tam: [fx, fy, fz], en: [x, j * fy, z], gira, color: c });
        p.caja({ tam: [fx * 0.2, fy * 1.04, fz * 1.03], en: [x, j * fy, z], gira, color: '#fff6dc', funde: true });
      }
    }
  });
  p.cilindro({ radio: 0.14, alto: 0.03, lados: 14, en: [0.1, capas.length * fy, 0], color: '#f6c32c', emite: '#f6c32c', fuerza: 0.3 });
  return p.fin();
});
