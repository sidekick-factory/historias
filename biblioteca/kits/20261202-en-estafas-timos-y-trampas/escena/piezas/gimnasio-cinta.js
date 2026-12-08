// Cinta de correr vacía. Larga en Z; la consola en −Z (quien corre mira al fondo, a los ventanales).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('gimnasio_cinta', {
  mundo: 'comun',
  desc: 'Cinta de correr (0,85 × 1,9 m, consola a 1,4 m). Larga en Z con la consola en −Z (quien corre mira al fondo); gira 180 para que mire a cámara. La pantallita emite.',
  op: { color: '#2b2e38', acento: '#f2c230', pantalla: '#5cf2c2' },
}, (o) => {
  const p = new Pieza('gimnasio_cinta');
  const met = '#b9bfca';
  p.caja({ tam: [0.82, 0.2, 1.75], en: [0, 0.01, 0.1], color: o.color });
  p.caja({ tam: [0.56, 0.03, 1.62], en: [0, 0.21, 0.12], color: '#15161c', funde: true });
  for (const s of [-1, 1]) p.caja({ tam: [0.12, 0.05, 1.7], en: [s * 0.35, 0.2, 0.1], color: met });
  p.caja({ tam: [0.86, 0.34, 0.42], en: [0, 0.01, -0.85], color: o.color });
  p.caja({ tam: [0.87, 0.07, 0.43], en: [0, 0.22, -0.85], color: o.acento, funde: true });
  for (const s of [-1, 1]) {
    p.tubo({ puntos: [[s * 0.38, 0.3, -0.92], [s * 0.38, 1.2, -0.78]], radio: 0.035, curva: false, color: met });
    p.tubo({ puntos: [[s * 0.38, 1.12, -0.74], [s * 0.4, 1.08, -0.3], [s * 0.38, 1.0, -0.22]], radio: 0.025, color: met });
  }
  p.caja({ tam: [0.86, 0.36, 0.1], en: [0, 1.22, -0.8], gira: [-28, 0, 0], color: o.color });
  p.caja({ tam: [0.38, 0.17, 0.02], en: [0, 1.31, -0.74], gira: [-28, 0, 0], color: '#0c1a2e', emite: o.pantalla, fuerza: 1.25, tinta: false });
  return p.fin();
});
