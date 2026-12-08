// Tampón de tinta: cajita de lata con la almohadilla roja y la tapa abierta hacia atrás (0,22 × 0,15 m).
//   import '../piezas/taller-tampon.js';   ['taller_tampon', { en: [0.45, 0.78, -0.3] }]
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('taller_tampon', {
  mundo: 'comun',
  desc: 'Tampón de tinta de lata (0,22 × 0,15 m, 3 cm de alto) con la almohadilla entintada y la tapa abierta hacia el fondo.',
  op: { color: '#2f4f9e', tinta: '#a3162a' },
}, (o) => {
  const p = new Pieza('taller_tampon');
  p.caja({ tam: [0.22, 0.028, 0.15], color: o.color });
  p.caja({ tam: [0.19, 0.004, 0.12], en: [0, 0.028, 0], color: o.tinta, funde: true });
  const t = p.parte('tapa', { en: [0, 0.03, -0.075], gira: [-108, 0, 0] });
  t.caja({ tam: [0.22, 0.012, 0.15], en: [0, 0, 0.075], color: o.color });
  t.cartel({ texto: 'ENCRE', tam: [0.14, 0.05], en: [0, 0.0125, 0.075], gira: [-90, 0, 0], fondo: '#f2c230', colorTexto: '#2a1a14', funde: true });
  return p.fin();
});
