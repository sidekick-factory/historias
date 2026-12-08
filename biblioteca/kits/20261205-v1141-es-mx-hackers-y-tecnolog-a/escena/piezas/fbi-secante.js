// Vade de escritorio: cartón secante verde con cantoneras de cuero.
import { Pieza, registrar, util } from '../motor/src/motor.js';
const { tono } = util;

registrar('fbi_secante', {
  mundo: 'actual',
  desc: 'Vade de escritorio (1 × 0,5 m, 1,5 cm de alto) verde con cantoneras de cuero. Va sobre el tablero.',
  op: { ancho: 1, fondo: 0.5, color: '#3f9a6a', cuero: '#6e3a24' },
}, (o) => {
  const p = new Pieza('fbi_secante');
  p.caja({ tam: [o.ancho, 0.01, o.fondo], en: [0, 0.001, 0], color: o.color });
  for (const s of [-1, 1]) p.caja({ tam: [0.14, 0.014, o.fondo + 0.01], en: [s * (o.ancho / 2 - 0.07), 0.001, 0], color: o.cuero, funde: true });
  return p.fin();
});
