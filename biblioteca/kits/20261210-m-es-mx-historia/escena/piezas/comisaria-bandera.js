// comisaria_bandera — asta de rincón con la bandera tricolor holandesa (rojo, blanco, azul) colgando de un travesaño (2,6 m).
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('comisaria_bandera', { mundo: 'comun', desc: 'Asta con bandera tricolor holandesa (2,6 m). Mira a +Z.', op: { ancho: 1.0, alto: 0.7 } }, (o) => {
  const p = new Pieza('comisaria_bandera');
  p.cilindro({ radio: 0.22, radio2: 0.17, alto: 0.1, lados: 12, color: '#5b3a1f' });
  p.cilindro({ radio: 0.025, alto: 2.6, lados: 8, color: '#8a5a2e' });
  p.esfera({ radio: 0.05, en: [0, 2.65, 0], color: '#f2c230', lados: 10 });
  p.caja({ tam: [o.ancho + 0.06, 0.035, 0.035], en: [o.ancho / 2 + 0.025, 2.4, 0.0], color: '#8a5a2e', funde: true });
  const h = o.alto / 3, top = 2.4;
  ['#c8202f', '#f6f3ea', '#1f3f9a'].forEach((c, i) => p.caja({ tam: [o.ancho, h, 0.015], en: [o.ancho / 2 + 0.04, top - (i + 1) * h, 0.03], color: c, funde: i > 0 }));
  return p.fin();
});
