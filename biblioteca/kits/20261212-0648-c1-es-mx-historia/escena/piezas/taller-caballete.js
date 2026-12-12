// taller_caballete — caballete de carpintero (1,2 m de largo, 0,8 de alto) con un tablón encima y un serrucho; a lo largo de X.
import { Pieza, tex, registrar } from '../motor/src/motor.js';

registrar('taller_caballete', { mundo: 'comun', desc: 'Caballete de carpintero con tablón (1,2 m × 0,8 m de alto). `serrucho`: pone un serrucho sobre el tablón.', op: { color: '#a9703c', serrucho: false, tablon: true } }, (o) => {
  const p = new Pieza('taller_caballete');
  p.caja({ tam: [1.3, 0.1, 0.12], en: [0, 0.7, 0], color: o.color });
  for (const sx of [-0.5, 0.5]) for (const sz of [-1, 1]) p.cilindro({ radio: 0.05, alto: 0.8, lados: 6, en: [sx + 0.0, 0, sz * 0.24], gira: [sz * -17, 0, 0], color: '#8a5a33' });
  p.caja({ tam: [1.0, 0.06, 0.08], en: [0, 0.3, 0], color: '#8a5a33' });
  if (o.tablon) p.caja({ tam: [1.5, 0.05, 0.3], en: [0, 0.77, 0], textura: tex.tablones({ color: '#d9b27a', tablas: 2, metros: 1 }) });
  if (o.serrucho) {
    p.caja({ tam: [0.5, 0.11, 0.012], en: [0.2, 0.82, 0.05], gira: [0, 0, 4], color: '#c3cbd9' });
    p.caja({ tam: [0.12, 0.1, 0.03], en: [-0.12, 0.82, 0.05], color: '#6e3a1c' });
  }
  return p.fin();
});
