// Bandeja de cables colgada del techo (15,6 m a lo largo de X, origen en su centro) con manojos de cables que cuelgan en lazos.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('centralita_bandeja', { mundo: 'actual', desc: 'Bandeja de cables de techo de 15,6 m (eje X) con lazos de colores que cuelgan; varillas hasta el techo (0,65 m).', op: { largo: 15.6, techo: 0.65 } }, (o) => {
  const p = new Pieza('centralita_bandeja'), L = o.largo;
  p.caja({ tam: [L, 0.1, 0.62], color: '#5b6c88' });
  for (const z of [-0.3, 0.3]) p.caja({ tam: [L, 0.14, 0.04], en: [0, 0.1, z], color: '#8d96a6' });
  for (let x = -L / 2 + 1; x < L / 2; x += 3) for (const z of [-0.28, 0.28]) p.caja({ tam: [0.04, o.techo, 0.04], en: [x, 0.1, z], color: '#8d96a6' });
  const C = ['#ff8a1f', '#ffd23f', '#ff4d8a', '#35d0ff', '#7dff5c'];
  for (let i = 0; i < 11; i++) {
    const x0 = -L / 2 + 1.2 + i * 1.3 + (i % 3) * 0.2, d = 0.9 + (i % 4) * 0.25, z = ((i * 7) % 5 - 2) * 0.1;
    p.tubo({ puntos: [[x0, 0.05, z], [x0 + d * 0.3, -0.35 - (i % 3) * 0.12, z + 0.1], [x0 + d * 0.65, -0.4 - (i % 2) * 0.15, z + 0.12], [x0 + d, 0.05, z]], radio: 0.045, color: C[i % 5], lados: 6 });
  }
  return p.fin();
});
